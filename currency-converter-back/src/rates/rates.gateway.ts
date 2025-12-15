import { Cron, CronExpression, Interval } from '@nestjs/schedule';
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { randomInt } from 'crypto';
import { Server, Socket } from 'socket.io';
import { ExchangeRatesService } from 'src/exchange-rates/exchange-rates.service';

@WebSocketGateway(8080,{
  cors:{
    origin: '*',
    methods: ['GET' , 'POST', 'OPTIONS', 'DELETE', 'PUT'],
    credentials: true,
  }
})
export class RatesGateway implements OnGatewayConnection,OnGatewayDisconnect{
  @WebSocketServer()
  private server: Server;

  private connectedClients:Socket[]=[];

  constructor(private exchangeRatesService: ExchangeRatesService){

  }

  handleDisconnect(client: Socket) {
    this.connectedClients = this.connectedClients.filter(value=>value.id!==client.id);
  }

  handleConnection(client: Socket) {
    this.connectedClients.push(client);
  }

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }

  // @Cron(CronExpression.EVERY_MINUTE)
  @Cron(CronExpression.EVERY_10_SECONDS)
  @SubscribeMessage('data-listen-rates')
  emitDataRates(clientId:Socket,data:any){
    this.server.emit('data-listen-rates',{
      cachedRates: this.exchangeRatesService.getCachedRates()
    });
  }

  // @Cron(CronExpression.EVERY_MINUTE)
  @Cron(CronExpression.EVERY_10_SECONDS)
  @SubscribeMessage('data-listen-currencies')
  emitDataCurrencies(clientId:Socket,data:any){
    this.server.emit('data-listen-currencies',{
      cachedCurrencies: this.exchangeRatesService.getCachedCurrencies()
    });
  }

  @Cron(CronExpression.EVERY_10_SECONDS)
  @SubscribeMessage('push-message')
  pushNotification(clientId:Socket,data:any){
    // dodati neki event na koji ce da se salje ova notifikacija
    this.connectedClients.forEach(value=>{
      this.server.to(value.id).emit('pushNo1','Ovo je push notifikacija');
    });

    //push notifikacija koja nasumicno salje povezanim klijentima iz niza obavestenje...
    //
    // if(this.connectedClients.find((value,index)=>index===1)){
    //   this.server.to(this.connectedClients[Math.round(Math.random()*10)%2].id).emit('pushNo1','Ovo je push notifikacija');
    // }

    //Cron koji izvrsava funkciju na svakih 10 sekundi je samo primer kako bi se koristile push notifikacije za nasumicne koristnike
    //U prod verziji bi to bio neki event namenjen nekom koiristniku do kog treba da dospe obavestenje.
  }
}
