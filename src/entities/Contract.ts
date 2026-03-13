import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from "typeorm";
import { Freelancer } from "./Freelancer";
import { Store } from "./Store";
import { WorkRequest } from "./WorkRequest";

export enum ContractStatus {
    ACTIVE = "ACTIVE",
    TERMINATED = "TERMINATED"
}

@Entity("contracts")
export class Contract {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Freelancer)
    freelancer!: Freelancer; // The employee currently or previously working

    @ManyToOne(() => Store)
    store!: Store; // The workplace

    @Column({
        type: "enum",
        enum: ContractStatus,
        default: ContractStatus.ACTIVE
    })
    status!: ContractStatus;

    // Optional: Reference to the request that originated this contract for traceability
    @OneToOne(() => WorkRequest)
    @JoinColumn()
    work_request!: WorkRequest;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}