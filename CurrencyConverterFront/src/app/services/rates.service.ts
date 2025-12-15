import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { MessageBody } from '../interfaces/message-body';
import { RatesDto } from '../interfaces/rates.dto';

@Injectable({
  providedIn: 'root'
})
export class RatesService {

  constructor(private httpClient:HttpClient){

  }

  getRatesWithBase(base:string){
    return this.httpClient.get<RatesDto[]>(environment.api+'exchange-rates/base-currency/'+base);
  }
}
