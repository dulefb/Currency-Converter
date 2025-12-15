import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'
import { SocketService } from '../../services/socket.service';
import { Observable, Subscribable, Subscription } from 'rxjs';
import { MatInput } from "@angular/material/input";
import { FormControl, NgSelectOption, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { Currencies } from '../../interfaces/currencies';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AppState } from '../../app.state';
import { Store } from '@ngrx/store';
import { selectAllCurrencies } from '../../store/selectors/currency.selector';
import * as CurrencyActions from "../../store/actions/currency.action";
import * as RatesActions from "../../store/actions/rates.action";
import { ExchangeRates } from '../../interfaces/exchange-rates';
import { selectAllRates, selectBaseCurrencyRates, selectRatesState } from '../../store/selectors/rates.selector';
import { RatesDto } from '../../interfaces/rates.dto';

@Component({
    selector: 'app-exchange-office',
    templateUrl: './exchange-office.component.html',
    styleUrl: './exchange-office.component.css',
    imports: [
    MatFormFieldModule,
    MatSelectModule,
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
]
})
export class ExchangeOfficeComponent implements OnInit, OnDestroy{

  message: any;
  fromAmount=0;
  exchangedAmount=0;
  values:Currencies[]=[];
  rates:ExchangeRates[]=[];
  baseCurrencyRates:RatesDto[]=[];

  selectedFromBase: string='';
  selectedTo: string = '';

  fromFormControl = new FormControl('Enter amount',[]);
  toFormControl = new FormControl('Exchanged amount',[]);

  constructor(private socketService: SocketService,private store:Store<AppState>) {

  }

  ngOnInit() {
    this.store.select(selectAllCurrencies).subscribe(next=>{
      this.values=next;
    });
    this.store.select(selectAllRates).subscribe(next=>{
      this.rates=next;
    });
    this.store.select(selectBaseCurrencyRates).subscribe(next=>{
      this.baseCurrencyRates=next;
    })
    this.socketService.listenForDataRates().subscribe(next=>{
      this.store.dispatch(RatesActions.loadRatesSuccess({array:next.cachedRates}))
    })
  }
  
  ngOnDestroy(): void {
    
  }

  connectSocket(){
    // this.socketService.connectSocket();
  }

  disconnectSocket(){
    // this.socketService.disconnectSocket();
  }

  onClickShowRates(){
    // console.log('rates:',this.rates);
    // console.log('currencies',this.values);
    console.log('baseRates',this.baseCurrencyRates);
  }
  
  onSelectGetRatesWithBaseCurrency(){
    this.store.dispatch(RatesActions.loadRatesWithBase({code:this.selectedFromBase}));
    this.onFromAmountInput();
  }

  onFromAmountInput(){
    // if(!this.selectedFromBase || this.selectedFromBase.length<3){
    //   alert('You have to select a base currency.');
    //   return;
    // }
    // if(!this.selectedTo || this.selectedTo.length<3){
    //   alert('You have to select a targer currency.');
    //   return;
    // }

    let rate = this.baseCurrencyRates.find(value=>value.base===this.selectedFromBase && value.target===this.selectedTo)?.rate
    if(rate)
      this.exchangedAmount = this.fromAmount * rate;
    else
      this.exchangedAmount = 0;
  }

}
