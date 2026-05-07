import {
  decimal,
  int,
  mysqlTable,
  varchar,
  text
} from 'drizzle-orm/mysql-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { users } from '../../user/schemas/users';
import { mortgageProfiles } from './mortgage-profile';

export const mortgageCalculations = mysqlTable('MortgageCalculations', {
  id: int().primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 })
    .references(() => users.tgId)
    .notNull(),
  mortgageProfileId: int('mortgageProfileId').references(
    () => mortgageProfiles.id
  ),
  monthlyPayment: decimal('monthlyPayment', {
    precision: 15,
    scale: 2
  }).notNull(),
  totalPayment: decimal('totalPayment', {
    precision: 15,
    scale: 2
  }).notNull(),
  totalOverpaymentAmount: decimal('totalOverpaymentAmount', {
    precision: 15,
    scale: 2
  }).notNull(),
  possibleTaxDeduction: decimal('possibleTaxDeduction', {
    precision: 15,
    scale: 2
  }).notNull(),
  savingsDueMotherCapital: decimal('savingsDueMotherCapital', {
    precision: 15,
    scale: 2
  }).notNull(),
  recommendedIncome: decimal('recommendedIncome', {
    precision: 4,
    scale: 2
  }).notNull(),
  paymentSchedule: text('paymentSchedule').notNull()
});

export type MortgageCalculation = InferSelectModel<typeof mortgageCalculations>;
export type NewMortgageCalculation = InferInsertModel<
  typeof mortgageCalculations
>;
