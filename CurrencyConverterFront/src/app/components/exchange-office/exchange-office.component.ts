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
  values:Currencies[]=[
    {
      id:1,
      code:'AAA',
      name:'AaaaAAaaa aaaaa',
      created_at:new Date(Date.now())
    },
    {
      id:2,
      code:'BBB',
      name:'BbbbBbb bb',
      created_at:new Date(Date.now())
    }
  ];
  fromAmount=0;
  exchangedAmount=0;
  selectedFromBase: Currencies={
    id: 0,
    code: '',
    name: '',
    created_at: new Date(Date.now())
  };
  selectedTo: Currencies={
    id: 0,
    code: '',
    name: '',
    created_at: new Date(Date.now())
  };

  fromFormControl = new FormControl('Enter amount',[]);
  toFormControl = new FormControl('Exchanged amount',[]);

  constructor(private socketService: SocketService) {

  }

  ngOnInit() {
    
  }
  
  ngOnDestroy(): void {
    
  }

  connectSocket(){
    // this.socketService.connectSocket();
  }

  disconnectSocket(){
    // this.socketService.disconnectSocket();
  }

}
