import { Check, Column, CreateDateColumn, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Conversions } from "./conversions.entity";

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

    @OneToMany(() => Conversions, (conversion) => conversion.user)
    @JoinColumn()
    conversions: Conversions[];

    @CreateDateColumn()
    created_at:Date;
}