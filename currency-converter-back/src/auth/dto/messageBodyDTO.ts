import { HttpStatus } from "@nestjs/common";
import { HttpStatusCode } from "axios";

export class MessageBody{
    message:string;
    status:boolean;
    statusCode:HttpStatus;
    token?:string;

    constructor(message:string,status:boolean,statusCode:HttpStatus,token?:string){
        this.message = message;
        this.status = status;
        this.statusCode = statusCode;
        this.token = token;
    }
    
}