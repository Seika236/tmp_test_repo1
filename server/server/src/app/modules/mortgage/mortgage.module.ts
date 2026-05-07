import { Module } from '@nestjs/common';
import { MortgageController } from './mortgage.controller';
import { MortgageService } from './mortgage.service';
import { MortgageCalculationService } from './mortgage-calculation.service';

@Module({
  controllers: [MortgageController],
  providers: [MortgageService, MortgageCalculationService]
})
export class MortgageModule {}
