import { Component, OnInit } from '@angular/core';
import { SocketService } from '../../services/socket.service';
import { Observable, Subscribable, Subscription } from 'rxjs';

@Component({
  selector: 'app-exchange-office',
  standalone: true,
  imports: [],
  templateUrl: './exchange-office.component.html',
  styleUrl: './exchange-office.component.css'
})
export class ExchangeOfficeComponent implements OnInit{

  message: any;

  constructor(private socketService: SocketService) {

  }

  ngOnInit() {
    this.socketService.listenForData().subscribe((data) => {
      console.log('Primljeno:', data);
      this.message = data;
    });

    this.socketService.listenForPushNo().subscribe((data)=>{
      console.log(data);
    })
  }

  connectSocket(){
    this.socketService.connectSocket();
  }

  disconnectSocket(){
    this.socketService.disconnectSocket();
  }

}
