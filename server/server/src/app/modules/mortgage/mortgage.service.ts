import { Inject, Injectable } from '@nestjs/common';
import { MortgageServiceInterface } from './interfaces/mortgage-service.interface';
import { CreateMortgageProfileRequestDto } from './dto/requests/create-mortgage-profile-request.dto';
import { CreateMortgageProfileResponseDto } from './dto/responses/create-mortgage-profile-response.dto';
import { GetMortgageProfileResponseDto } from './dto/responses/get-mortgage-profile-response.dto';
import { Database } from '../../../database/schema';
import {
  MortgageProfile,
  mortgageProfiles,
  NewMortgageProfile
} from './schemas/mortgage-profile';
import { eq } from 'drizzle-orm';
import { MortgageCalculationService } from './mortgage-calculation.service';
import { mortgageCalculations } from './schemas/mortgage-calculation';
import { MortgageMapper } from './mappers/mortgage.mapper';

@Injectable()
export class MortgageService implements MortgageServiceInterface {
  constructor(
    @Inject('DATABASE')
    private readonly db: Database,
    private readonly mortgageCalculationService: MortgageCalculationService
  ) {}

  async createMortgageProfile(
    createMortgageProfileRequestDto: CreateMortgageProfileRequestDto
  ): Promise<CreateMortgageProfileResponseDto> {
    const newProfile: NewMortgageProfile = {
      userId: createMortgageProfileRequestDto.userId,
      propertyPrice: createMortgageProfileRequestDto.propertyPrice.toString(),
      propertyType: createMortgageProfileRequestDto.propertyType,
      downPaymentAmount:
        createMortgageProfileRequestDto.downPaymentAmount.toString(),
      matCapitalAmount:
        createMortgageProfileRequestDto.matCapitalAmount?.toString() ?? null,
      matCapitalIncluded: createMortgageProfileRequestDto.matCapitalIncluded,
      mortgageTermYears: createMortgageProfileRequestDto.mortgageTermYears,
      interestRate: createMortgageProfileRequestDto.interestRate.toString()
    };

    const [result] = await this.db.insert(mortgageProfiles).values(newProfile);
    await this.mortgageCalculationService.createMortgageCalculation({
      ...newProfile,
      id: result.insertId
    } as MortgageProfile);

    return {
      id: result.insertId
    };
  }

  async getMortgageProfile(
    id: number
  ): Promise<GetMortgageProfileResponseDto[]> {
    const [mortgageProfile] = await this.db
      .select()
      .from(mortgageProfiles)
      .where(eq(mortgageProfiles.id, id));

    if (!mortgageProfile) {
      throw new Error('Profile not found');
    }

    const calculations = await this.db
      .select()
      .from(mortgageCalculations)
      .where(eq(mortgageCalculations.mortgageProfileId, mortgageProfile.id));
    return calculations.map(calc => MortgageMapper.toDto(calc));
  }
}
