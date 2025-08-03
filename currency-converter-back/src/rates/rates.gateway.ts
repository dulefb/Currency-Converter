import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway(8080,{
  cors:{
    origin: '*',
    methods: ['GET' , 'POST'],
    credentials: true
  }
})
export class RatesGateway {
  @WebSocketServer()
  private server: Server;

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }

  @SubscribeMessage('data_listen')
  emitData(data:any){
    this.server.emit('data-listen',data);
  }
}
