import { IsNotEmpty, IsOptional, IsSemVer, IsString, Length } from "class-validator";

export class GetRatesDTO{
    
    @IsNotEmpty()
    id:number;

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

    @IsOptional()
    created_at:Date;
}