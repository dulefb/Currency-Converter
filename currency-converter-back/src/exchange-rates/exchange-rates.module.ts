import { Module } from '@nestjs/common';
import { ExchangeRatesController } from './exchange-rates.controller';
import { ExchangeRatesService } from './exchange-rates.service';
import { HttpModule } from '@nestjs/axios';
import { CurrenciesService } from 'src/currencies/currencies.service';
import { CurrenciesModule } from 'src/currencies/currencies.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExchangeRates } from 'src/entities/exchangerates.entity';

@Module({
  imports: [HttpModule,CurrenciesModule,TypeOrmModule.forFeature([ExchangeRates])],
  controllers: [ExchangeRatesController],
  providers: [ExchangeRatesService],
  exports: [ExchangeRatesService]
})
export class ExchangeRatesModule {}
