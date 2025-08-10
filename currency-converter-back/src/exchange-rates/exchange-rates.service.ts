import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Cron, CronExpression } from "@nestjs/schedule";
import { first, firstValueFrom } from 'rxjs';
import { config } from 'src/app.config';

@Injectable()
export class ExchangeRatesService {

    private latestRates:any = null;
    private currencies:any = null;
    private readonly logger = new Logger(ExchangeRatesService.name);

    constructor(private httpService: HttpService){
        this.updateCurrencies();
        this.updateRates();
    }

    @Cron(CronExpression.EVERY_12_HOURS)
    async updateCurrencies(){
        try{
            const response = await firstValueFrom(this.httpService.get(config.currencyApi+"v1/currencies"));
            this.currencies = response.data;
        }
        catch(err){
            this.logger.error(err);
        }
    }

    @Cron(CronExpression.EVERY_12_HOURS)
    async updateRates(){
        try{
            const response = await firstValueFrom(this.httpService.get(config.currencyApi+"v1/latest"));
            this.latestRates = response.data;
        }
        catch(err){
            this.logger.log(err);
        }
    }

    getCachedRates(){
        return this.latestRates;
    }

    getCachedCurrencies(){
        return this.currencies;
    }

    async convertRates(from:string, to:string, amount:number){
        try{
            const conversionString = `${config.currencyApi}v1/latest?amount=${amount}&from=${from}&to=${to}`;
            const response = await firstValueFrom(this.httpService.get(conversionString));
            return response.data;
        }
        catch(err){
            this.logger.error(err);
        }
    }

    async specificDateCurrency(date:string){
        try{
            //Format slanja datuma je 'yyyy-mm-dd'!
            const response = await firstValueFrom(this.httpService.get(`${config.currencyApi}v1/${date}`));
            return response.data;
        }
        catch(err){
            this.logger.error(err);
        }
    }
}
