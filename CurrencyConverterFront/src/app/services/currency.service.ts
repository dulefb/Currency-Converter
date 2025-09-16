import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Currencies } from '../interfaces/currencies';
import { MessageBody } from '../interfaces/message-body';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  constructor(private httpClient:HttpClient){

  }

  getAllCurrencies(){
    return this.httpClient.get<MessageBody>(environment.api+'currencies/get-all-currencies');
  }
}
