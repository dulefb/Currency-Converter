import { Component, OnInit } from '@angular/core';
import { SocketServiceService } from '../socket-service/socket-service.service';

@Component({
  selector: 'app-exchange-office',
  standalone: true,
  imports: [],
  templateUrl: './exchange-office.component.html',
  styleUrl: './exchange-office.component.css'
})
export class ExchangeOfficeComponent implements OnInit{

  message: any;

  constructor(private socketService: SocketServiceService) {}

  ngOnInit() {
    this.socketService.listenForData().subscribe((data) => {
      console.log('Primljeno:', data);
      this.message = data;
    });
  }

}
