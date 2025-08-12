import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Conversions{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(() => User,user => user.id)
    @JoinColumn()
    user:string;

    @Column({ type:'varchar', length:3 })
    from_currency:string;

    @Column({ type:'varchar', length:3 })
    to_currency:string;

    @Column({ type:'decimal', precision:3})
    amount:number;

    @Column({ type:'decimal', precision:3})
    converted:number;

    @Column({ type:'decimal' ,precision:3})
    rate_used:number;

    @CreateDateColumn()
    converted_at:Date;
}