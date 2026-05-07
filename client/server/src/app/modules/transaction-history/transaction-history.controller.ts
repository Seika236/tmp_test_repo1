import { Controller, Get, Query } from '@nestjs/common';
import { TransactionHistoryService } from './transaction-history.service';
import { TransactionHistory } from './entities/transaction-history.entity';

@Controller('transaction-history')
export class TransactionHistoryController {
  constructor(private readonly service: TransactionHistoryService) { }

  @Get()
  findAll(
    @Query('limit') limit?: string,
  ): Promise<TransactionHistory[]> {
    const limitNumber = limit ? parseInt(limit, 10) : undefined;

    return this.service.findAll(limitNumber);
  }
} 