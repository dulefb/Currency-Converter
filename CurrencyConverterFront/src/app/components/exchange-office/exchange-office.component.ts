import { Component, OnInit } from '@angular/core';
import { SocketService } from '../../services/socket.service';

@Component({
  selector: 'app-exchange-office',
  standalone: true,
  imports: [],
  templateUrl: './exchange-office.component.html',
  styleUrl: './exchange-office.component.css'
})
export class ExchangeOfficeComponent implements OnInit{

  message: any;
  counter = 0;

  constructor(private socketService: SocketService) {}

  ngOnInit() {
    this.socketService.listenForData().subscribe((data) => {
      console.log('Primljeno:', data);
      this.message = data;
    });
  }

}
