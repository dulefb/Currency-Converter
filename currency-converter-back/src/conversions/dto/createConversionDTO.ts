import { IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, Length } from "class-validator";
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
    amount:number;

    //converted ce da se racuna u servisu...
    @IsOptional()
    // @IsNumber()
    converted:number;

    @IsOptional()
    rate_used:number;
}