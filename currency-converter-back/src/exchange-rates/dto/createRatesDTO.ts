import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateRatesDTO{

    @IsNotEmpty()
    @IsString()
    @Length(3,3)
    base:string;

    @IsNotEmpty()
    @IsString()
    @Length(3,3)
    target:string;

    @IsNotEmpty()
    rate:number;
}