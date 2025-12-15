import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Cron, CronExpression } from "@nestjs/schedule";
import { first, firstValueFrom } from 'rxjs';
import { config } from 'src/app.config';
import { CurrenciesService } from 'src/currencies/currencies.service';
import { CreateCurrencyDTO } from 'src/currencies/dto/createCurrencyDTO';
import { Repository } from 'typeorm';
import { ExchangeRates } from 'src/entities/exchangerates.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateRatesDTO } from './dto/createRatesDTO';
import { Currencies } from 'src/entities/currencies.entity';

@Injectable()
export class ExchangeRatesService {

    private latestRates:ExchangeRates[] = null;
    private currencies:Currencies[] = null;
    private readonly logger = new Logger(ExchangeRatesService.name);

    constructor(private httpService: HttpService,
        private currService: CurrenciesService,
        @InjectRepository(ExchangeRates) private readonly repo:Repository<ExchangeRates>){

        this.updateCurrencies();
        this.updateRates();
    }

    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async updateCurrencies(){
        try{
            const response = await firstValueFrom(this.httpService.get(config.currencyApi+"v1/currencies"));
            //transformacija iz objekat dobijenih valuta i njihovih kodova u niz objekata
            const arrayOfCurrencies:CreateCurrencyDTO[] = await Object.entries(response.data).map((value)=>({
                code:value[0],
                name:<string>value[1],
            }));
            this.currService.updateCurrencies(arrayOfCurrencies)
            this.currencies = (await this.currService.getAll()).body;
        }
        catch(err){
            this.logger.error(err);
        }
    }

    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async updateRates(){
        try{
            const response = await firstValueFrom(this.httpService.get(config.currencyApi+"v1/latest"));
            const arrayOfRatesWithEuroBase:CreateRatesDTO[] = await Object.entries(response.data.rates).map((value)=>({
                base:<string>response.data.base,
                target:value[0],
                rate:parseFloat((<number>value[1]).toFixed(3)),
            }));
            await this.repo.save(arrayOfRatesWithEuroBase);
            this.latestRates = await this.getRatesFromToday();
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

    async getRatesWithBaseCurrency(currencyCode:string): Promise<CreateRatesDTO[]>{
        try{
            const response = await firstValueFrom(this.httpService.get(`${config.currencyApi}v1/latest?base=${currencyCode}`));
            const arrayOfRatesWithDifferentBase:CreateRatesDTO[] = await Object.entries(response.data.rates).map((value)=>({
                base:<string>response.data.base,
                target:value[0],
                rate:parseFloat((<number>value[1]).toFixed(3)),
            }));
            return arrayOfRatesWithDifferentBase;
        }
        catch(err){
            this.logger.log(err);
        }
    }

    async getRatesFromToday(){
        try{
            const response = await this.repo
                                    .createQueryBuilder('exchange_rates')
                                    .where("DATE(exchange_rates.created_at)= :date",{date:new Date().toISOString().split("T")[0]})
                                    .take(30)
                                    .getMany();
            return response;
        }
        catch(err){
            this.logger.log(err);
        }
    }
}
