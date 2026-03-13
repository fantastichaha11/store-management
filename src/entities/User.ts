import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Unique, OneToOne } from "typeorm";
import { Freelancer } from "./Freelancer";
import { Owner } from "./Owner";

export enum UserRole {
    OWNER = "OWNER",
    FREELANCER = "FREELANCER"
}

@Entity("users")
@Unique(["email"])
@Unique(["phone"])
export class User {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    email!: string;

    @Column()
    phone!: string;

    @Column({ select: false })
    password_hash!: string;

    @Column({ default: false })
    is_verified!: boolean;

    @Column({
        type: "enum",
        enum: UserRole,
        default: UserRole.FREELANCER
    })
    role!: UserRole;

    @CreateDateColumn()
    created_at!: Date;

    // relation to freelancer profile
    @OneToOne(() => Freelancer, freelancer => freelancer.user)
    freelancer!: Freelancer;

    // relation to owner profile
    @OneToOne(() => Owner, owner => owner.user)
    owner!: Owner;
}