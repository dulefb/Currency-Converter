import { HttpStatus } from "@nestjs/common";
import { HttpStatusCode } from "axios";

export class MessageBody{
    message:string;
    status:boolean;
    statusCode:HttpStatus;
    body?:any;
    token?:string;

    constructor(message:string,status:boolean,statusCode:HttpStatus,body?:any){
        this.message = message;
        this.status = status;
        this.statusCode = statusCode;
        this.body = body;
    }
    
}