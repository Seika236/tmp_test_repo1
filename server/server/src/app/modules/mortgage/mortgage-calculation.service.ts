import { Inject, Injectable } from '@nestjs/common';
import { Database } from '../../../database/schema';
import { MortgageProfile } from './schemas/mortgage-profile';
import { MortgageCalculationServiceInterface } from './interfaces/mortgage-calculation-service.interface';
import {
  MortgageCalculation,
  mortgageCalculations,
  NewMortgageCalculation
} from './schemas/mortgage-calculation';
import { MortgagePaymentSchedule } from './types/mortgage-payment-schedule.type';

@Injectable()
export class MortgageCalculationService implements MortgageCalculationServiceInterface {
  constructor(
    @Inject('DATABASE')
    private readonly db: Database
  ) {}

  async createMortgageCalculation(
    mortgageProfile: MortgageProfile
  ): Promise<MortgageCalculation> {
    const price = Number(mortgageProfile.propertyPrice);
    const downPayment = Number(mortgageProfile.downPaymentAmount);
    const matCapital = mortgageProfile.matCapitalIncluded
      ? Number(mortgageProfile.matCapitalAmount)
      : 0;
    const years = mortgageProfile.mortgageTermYears;
    const annualRate = Number(mortgageProfile.interestRate);

    const loanAmount = price - downPayment - matCapital;
    const totalMonths = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let monthlyPayment = 0;
    const rateFactor = Math.pow(1 + monthlyRate, totalMonths);
    monthlyPayment =
      (loanAmount * (monthlyRate * rateFactor)) / (rateFactor - 1);

    const totalPayment = monthlyPayment * totalMonths;
    const totalOverpayment = totalPayment - loanAmount;

    const propertyDeduction = Math.min(price, 2000000) * 0.13;
    const interestDeduction = Math.min(totalOverpayment, 3000000) * 0.13;
    const totalDeduction = propertyDeduction + interestDeduction;

    const recommendedIncome = monthlyPayment / 0.4;

    const schedule = this.calculateSchedule(
      loanAmount,
      totalMonths,
      monthlyRate,
      monthlyPayment
    );

    const calculation: NewMortgageCalculation = {
      userId: mortgageProfile.userId,
      mortgageProfileId: mortgageProfile.id,
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalOverpaymentAmount: totalOverpayment.toFixed(2),
      possibleTaxDeduction: totalDeduction.toFixed(2),
      savingsDueMotherCapital: matCapital.toFixed(2),
      recommendedIncome: recommendedIncome.toFixed(2),
      paymentSchedule: JSON.stringify(schedule)
    };

    const [result] = await this.db
      .insert(mortgageCalculations)
      .values(calculation);

    return {
      id: result.insertId,
      mortgageProfileId: calculation.mortgageProfileId ?? null,
      ...calculation
    };
  }

  calculateSchedule(
    loanAmount: number,
    totalMonths: number,
    monthlyRate: number,
    monthlyPayment: number
  ): MortgagePaymentSchedule {
    const schedule: MortgagePaymentSchedule = {};
    let remainingDebt = loanAmount;
    const startDate = new Date();

    for (let i = 0; i < totalMonths; i++) {
      const interestForMonth = remainingDebt * monthlyRate;
      const principalForMonth = monthlyPayment - interestForMonth;
      remainingDebt -= principalForMonth;

      const currentDate = new Date(
        startDate.getFullYear(),
        startDate.getMonth() + i
      );
      const yearKey = currentDate.getFullYear().toString();
      const monthKey = (currentDate.getMonth() + 1).toString().padStart(2, '0');

      if (!schedule[yearKey]) {
        schedule[yearKey] = {};
      }

      schedule[yearKey][monthKey] = {
        totalPayment: Number(monthlyPayment.toFixed(2)),
        repaymentOfMortgageBody: Number(principalForMonth.toFixed(2)),
        repaymentOfMortgageInterest: Number(interestForMonth.toFixed(2)),
        mortgageBalance: Number(Math.max(0, remainingDebt).toFixed(2))
      };
    }

    return schedule;
  }
}
