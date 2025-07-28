import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExchangeRatesController } from './exchange-rates/exchange-rates.controller';
import { ExchangeRatesService } from './exchange-rates/exchange-rates.service';
import { ExchangeRatesModule } from './exchange-rates/exchange-rates.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [ExchangeRatesModule, HttpModule],
  controllers: [AppController, ExchangeRatesController],
  providers: [AppService, ExchangeRatesService],
})
export class AppModule {}
