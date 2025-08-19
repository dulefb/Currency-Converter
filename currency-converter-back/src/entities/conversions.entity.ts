import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Conversions{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(() => User,user => user.conversions)
    @JoinColumn()
    user:User;

    @Column({ type:'varchar', length:3 })
    from_currency:string;

    @Column({ type:'varchar', length:3 })
    to_currency:string;

    @Column({ type:'decimal'})
    amount:number;

    @Column({ type:'decimal'})
    converted:number;

    @Column({ type:'decimal'})
    rate_used:number;

    @CreateDateColumn()
    converted_at:Date;
}