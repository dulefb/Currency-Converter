import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExchangeRatesController } from './exchange-rates/exchange-rates.controller';
import { ExchangeRatesService } from './exchange-rates/exchange-rates.service';
import { ExchangeRatesModule } from './exchange-rates/exchange-rates.module';
import { HttpModule } from '@nestjs/axios';
import { ScheduleModule } from '@nestjs/schedule';
import { EmmiterService } from './emmiter/emmiter.service';
import { RatesGateway } from './rates/rates.gateway';

@Module({
  imports: [ExchangeRatesModule, HttpModule, ScheduleModule.forRoot()],
  controllers: [AppController, ExchangeRatesController],
  providers: [AppService, ExchangeRatesService, EmmiterService, RatesGateway],
})
export class AppModule {}
