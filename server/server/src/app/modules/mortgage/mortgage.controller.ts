import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post
} from '@nestjs/common';
import { MortgageService } from './mortgage.service';
import { CreateMortgageProfileRequestDto } from './dto/requests/create-mortgage-profile-request.dto';

@Controller('/mortgage-profiles')
export class MortgageController {
  constructor(private readonly mortgageService: MortgageService) {}

  @Post()
  createMortgageProfile(
    @Body() createMortgageProfileRequestDto: CreateMortgageProfileRequestDto
  ) {
    return this.mortgageService.createMortgageProfile(
      createMortgageProfileRequestDto
    );
  }

  @Get('/:id')
  getMortgageProfiles(@Param('id', ParseIntPipe) id: number) {
    return this.mortgageService.getMortgageProfile(id);
  }
}
