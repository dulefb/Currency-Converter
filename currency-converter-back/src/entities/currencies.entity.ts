import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['code'])
export class Currencies{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({ type:'varchar', length:3 })
    code:string;

    @Column({ type:'varchar', length:255 })
    name:string;

    @CreateDateColumn()
    created_at:Date;
}