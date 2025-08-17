import { IsNotEmpty, IsNumber, IsObject, IsString, Length } from "class-validator";
import { User } from "src/entities/user.entity";

export class CreateConversionDTO{

    @IsNotEmpty()
    user:User;

    @IsNotEmpty()
    @IsString()
    @Length(3,3)
    from_currency:string;

    @IsNotEmpty()
    @IsString()
    @Length(3,3)
    to_currency:string;

    @IsNotEmpty()
    @IsNumber()
    amount:number;

    @IsNotEmpty()
    @IsNumber()
    converted:number;

    @IsNotEmpty()
    @IsNumber()
    rate_used:number;
}