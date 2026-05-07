import { CreateMortgageProfileRequestDto } from '../dto/requests/create-mortgage-profile-request.dto';
import { CreateMortgageProfileResponseDto } from '../dto/responses/create-mortgage-profile-response.dto';
import { GetMortgageProfileResponseDto } from '../dto/responses/get-mortgage-profile-response.dto';

export interface MortgageServiceInterface {
  createMortgageProfile(
    createMortgageProfileRequestDto: CreateMortgageProfileRequestDto
  ): Promise<CreateMortgageProfileResponseDto>;
  getMortgageProfile(id: number): Promise<GetMortgageProfileResponseDto[]>;
}
