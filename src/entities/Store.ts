import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Owner } from "./Owner";
import { Contract } from "./Contract";

@Entity("stores")
export class Store {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column({ nullable: true })
    logo_url!: string;

    @Column()
    phone!: string;

    @Column()
    email!: string;

    // Detailed address information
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

    @ManyToOne(() => Owner, (owner) => owner.stores)
    owner!: Owner; // Each store belongs to one owner

    @OneToMany(() => Contract, (contract) => contract.store)
    contracts!: Contract[]; // Employees working or applying here
}