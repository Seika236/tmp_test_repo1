import {
  boolean,
  decimal,
  int,
  mysqlEnum,
  mysqlTable,
  varchar
} from 'drizzle-orm/mysql-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { users } from '../../user/schemas/users';
import { PropertyType } from '../types/property.type';

export const mortgageProfiles = mysqlTable('MortgageProfiles', {
  id: int().primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 })
    .references(() => users.tgId)
    .notNull(),
  propertyPrice: decimal('propertyPrice', { precision: 15, scale: 2 }),
  propertyType: mysqlEnum('propertyType', PropertyType),
  downPaymentAmount: decimal('downPaymentAmount', {
    precision: 15,
    scale: 2
  }).notNull(),
  matCapitalAmount: decimal('matCapitalAmount', { precision: 15, scale: 2 }),
  matCapitalIncluded: boolean('matCapitalIncluded').notNull().default(false),
  mortgageTermYears: int('mortgageTermYears').notNull(),
  interestRate: decimal('interestRate', { precision: 4, scale: 2 })
});

export type MortgageProfile = InferSelectModel<typeof mortgageProfiles>;
export type NewMortgageProfile = InferInsertModel<typeof mortgageProfiles>;
