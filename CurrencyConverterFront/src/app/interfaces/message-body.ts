export interface MessageBody{
    message:string,
    status:boolean,
    statusCode:string,
    body?:any | undefined,
    token?:string | undefined
}