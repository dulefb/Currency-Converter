import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ExchangeRates{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({ type:'varchar', length:3})
    base:string;

    @Column({ type:'varchar', length:3})
    target:string;

    @Column({ type:'decimal', precision:3})
    rate:number;

    @CreateDateColumn()
    created_at:Date;
}