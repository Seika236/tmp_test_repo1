import { MortgagePayment } from './mortgage-payment.type';

export interface MonthlyMortgagePayments {
  [month: string]: MortgagePayment;
}
