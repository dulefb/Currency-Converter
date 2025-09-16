import { ApplicationRef, Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Currencies } from '../interfaces/currencies';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

   private socket?: Socket;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    try{
      if(isPlatformBrowser(platformId)){
        this.socket = io('http://localhost:8080',{
          transports:['websocket'],
          timeout:10000,
          reconnectionAttempts:5,
          retries:5
        });
      }
    }
    catch(err){
      console.error(err);
    }
  }

  listenForDataRates(): Observable<any> {
    return new Observable((observer) => {
      if(this.socket){
        this.socket.on('data-listen-rates', (data) => {
          observer.next(data);
        });
      }
    });
  }

  listenForDataCurrencies(): Observable<Currencies[]> {
    return new Observable((observer) => {
      if(this.socket){
        this.socket.on('data-listen-currencies', (data) => {
          observer.next(data);
        });
      }
    });
  }

  connectSocket(){
    try{
      this.socket?.connect();
    }
    catch(err){
      console.error(err);
    }
  }

  disconnectSocket(){
    try{
      this.socket?.disconnect();
    }
    catch(err){
      console.error(err);
    }
  }

  socketIsActive(){
    return this.socket?.active;
  }
}
