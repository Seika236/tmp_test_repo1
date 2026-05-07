import { GetMortgageProfileResponseDto } from '../dto/responses/get-mortgage-profile-response.dto';
import { MortgageCalculation } from '../schemas/mortgage-calculation';

export class MortgageMapper {
  static toDto(entity: MortgageCalculation): GetMortgageProfileResponseDto {
    return {
      monthlyPayment: entity.monthlyPayment,
      totalPayment: entity.totalPayment,
      totalOverpaymentAmount: entity.totalOverpaymentAmount,
      possibleTaxDeduction: entity.possibleTaxDeduction,
      savingsDueMotherCapital: entity.savingsDueMotherCapital,
      recommendedIncome: entity.recommendedIncome,
      mortgagePaymentSchedule: entity.paymentSchedule
    };
  }
}
