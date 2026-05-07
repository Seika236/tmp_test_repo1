import { PropertyType } from '../../types/property.type';

export class CreateMortgageProfileRequestDto {
  userId: string;
  propertyPrice: number;
  propertyType: PropertyType;
  downPaymentAmount: number;
  matCapitalAmount: number | null;
  matCapitalIncluded: boolean;
  mortgageTermYears: number;
  interestRate: number;
}
