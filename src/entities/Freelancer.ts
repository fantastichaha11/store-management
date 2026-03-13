import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "./User";
import { Contract } from "./Contract";

@Entity("freelancers")
export class Freelancer {

    @PrimaryColumn()
    id!: number;

    @OneToOne(() => User, user => user.freelancer)
    @JoinColumn({ name: "id" })
    user!: User;

    @Column()
    full_name!: string;

    @Column({ type: "date" })
    dob!: Date;

    @Column()
    gender!: string;

    @Column({ nullable: true })
    avatar_url!: string;

    @Column()
    house_number!: string;

    @Column()
    street!: string;

    @Column()
    ward!: string;

    @Column()
    district!: string;

    @Column()
    province!: string;

    @OneToMany(() => Contract, contract => contract.freelancer)
    contracts!: Contract[];
}