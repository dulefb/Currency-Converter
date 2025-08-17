import { Module } from '@nestjs/common';
import { ExchangeRatesController } from './exchange-rates.controller';
import { ExchangeRatesService } from './exchange-rates.service';
import { HttpModule } from '@nestjs/axios';
import { CurrenciesService } from 'src/currencies/currencies.service';
import { CurrenciesModule } from 'src/currencies/currencies.module';

@Module({
  imports: [HttpModule,CurrenciesModule],
  controllers: [ExchangeRatesController],
  providers: [ExchangeRatesService],
  exports: [ExchangeRatesService]
})
export class ExchangeRatesModule {}
