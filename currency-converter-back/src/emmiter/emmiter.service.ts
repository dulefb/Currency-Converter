import { Injectable } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ExchangeRatesService } from 'src/exchange-rates/exchange-rates.service';
import { RatesGateway } from 'src/rates/rates.gateway';

@Injectable()
export class EmmiterService {

    private readonly logger = new Logger(EmmiterService.name);

    constructor(private ratesGateway:RatesGateway, private exchangeRates:ExchangeRatesService){

    }

    @Cron(CronExpression.EVERY_MINUTE)
    handleData(){
        const data = this.exchangeRates.getCachedRates();
        this.ratesGateway.emitData(data);
        // this.logger.log(data);
    }
}
