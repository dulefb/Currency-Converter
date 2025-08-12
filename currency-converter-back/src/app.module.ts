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
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { configService } from './TypeormConfig/config.service';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [ExchangeRatesModule,
    HttpModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal:true
    }),
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
  ],
  controllers: [AppController, ExchangeRatesController, UserController],
  providers: [AppService, ExchangeRatesService, EmmiterService, RatesGateway, UserService],
})
export class AppModule {}
