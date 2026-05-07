import { MonthlyMortgagePayments } from './monthly-mortgage-payments.type';

export interface MortgagePaymentSchedule {
  [year: string]: MonthlyMortgagePayments;
}
