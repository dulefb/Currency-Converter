import { Check, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['email'])
export class User{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({ type:'varchar', length:255 })
    name:string;

    @Column({ type:'varchar', length:255 })
    lastname:string;

    @Column({ type:'varchar', length:255 })
    email:string;

    @Column({ type:'varchar', length:255 })
    @Check('Length(password)>=8')
    password:string;

    @CreateDateColumn()
    created_at:Date;
}