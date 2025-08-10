import { Controller, Get, Param } from '@nestjs/common';
import { ExchangeRatesService } from './exchange-rates.service';

@Controller('exchange-rates')
export class ExchangeRatesController {

    constructor(private exchangeRatesService: ExchangeRatesService){
        
    }

    @Get()
    getHelloWorld(){
        return "Hello World!";
    }

    @Get('currencies')
    getCurrencies(){
        return this.exchangeRatesService.getCachedCurrencies();
    }

    @Get('rates')
    getRates(){
        return this.exchangeRatesService.getCachedRates();
    }

    @Get('convert/:from/:to/:amount')
    convertCurrency(@Param('from') from:string, @Param('to') to:string, @Param('amount') amount:number){
        return this.exchangeRatesService.convertRates(from,to,amount);
    }

    @Get('specific-date/:date')
    getCurrencyFromSpecificDate(@Param('date') date:string){
        //Format slanja datuma je 'yyyy-mm-dd'!
        return this.exchangeRatesService.specificDateCurrency(date);
    }
}
