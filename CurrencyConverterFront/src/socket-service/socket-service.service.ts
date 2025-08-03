import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketServiceService {

  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:3000/exchange-rates/data_listen');
  }

  
  listenForData(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('data_event', (data) => {
        observer.next(data);
      });
    });
  }
}
