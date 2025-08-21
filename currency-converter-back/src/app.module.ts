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
import { TypeOrmModule } from '@nestjs/typeorm';
import { configService } from './TypeormConfig/config.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ConversionsController } from './conversions/conversions.controller';
import { ConversionsService } from './conversions/conversions.service';
import { ConversionsModule } from './conversions/conversions.module';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { UserModule } from './user/user.module';
import { User } from './entities/user.entity';
import { Currencies } from './entities/currencies.entity';
import { Conversions } from './entities/conversions.entity';
import { ExchangeRates } from './entities/exchangerates.entity';
import { CurrenciesController } from './currencies/currencies.controller';
import { CurrenciesModule } from './currencies/currencies.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ExchangeRatesModule,
    HttpModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal:true
    }),
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
    UserModule,
    ConversionsModule,
    TypeOrmModule.forFeature([User,Currencies,Conversions,ExchangeRates]),
    CurrenciesModule,
    AuthModule
  ],
  controllers: [AppController, ExchangeRatesController, UserController, ConversionsController, CurrenciesController],
  providers: [AppService, ExchangeRatesService, EmmiterService, RatesGateway, UserService, ConversionsService],
})
export class AppModule {}
