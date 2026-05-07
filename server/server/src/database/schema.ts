import { users } from '../app/modules/user/schemas/users';
import { MySql2Database } from 'drizzle-orm/mysql2';
import { mortgageProfiles } from '../app/modules/mortgage/schemas/mortgage-profile';
import { mortgageCalculations } from '../app/modules/mortgage/schemas/mortgage-calculation';

export const databaseSchema = {
  users,
  mortgageProfiles,
  mortgageCalculations
} as const;

export type Database = MySql2Database<typeof databaseSchema>;
