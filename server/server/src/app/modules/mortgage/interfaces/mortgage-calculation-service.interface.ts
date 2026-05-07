import { MortgageProfile } from '../schemas/mortgage-profile';
import { MortgageCalculation } from '../schemas/mortgage-calculation';
import { MortgagePaymentSchedule } from '../types/mortgage-payment-schedule.type';

export interface MortgageCalculationServiceInterface {
  createMortgageCalculation(
    mortgageProfile: MortgageProfile
  ): Promise<MortgageCalculation>;
  calculateSchedule(
    loanAmount: number,
    totalMonths: number,
    monthlyRate: number,
    monthlyPayment: number
  ): MortgagePaymentSchedule;
}
