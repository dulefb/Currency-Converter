import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

   private socket?: Socket;

  constructor() {
    try{
      this.socket = io('http://localhost:8080',{
        transports:['websocket'],
      });
    }
    catch(err){
      console.error(err);
    }
  }

  listenForData(): Observable<any> {
    return new Observable((observer) => {
      if(this.socket){
        this.socket.on('data-listen', (data) => {
          observer.next(data);
        });
      }
    });
  }
}
