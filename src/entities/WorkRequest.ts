import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Freelancer } from "./Freelancer";
import { Store } from "./Store";

export enum RequestStatus {
    PENDING = "PENDING",
    ACCEPTED = "ACCEPTED",
    REJECTED = "REJECTED"
}

export enum SenderType {
    OWNER = "OWNER",
    FREELANCER = "FREELANCER"
}

@Entity("work_requests")
export class WorkRequest {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Freelancer)
    freelancer!: Freelancer; // The freelancer involved in the request

    @ManyToOne(() => Store)
    store!: Store; // The store targeted by the request

    @Column({
        type: "enum",
        enum: SenderType
    })
    sender_type!: SenderType; // Distinguishes if it's an application (Freelancer) or an invitation (Owner)

    @Column({
        type: "enum",
        enum: RequestStatus,
        default: RequestStatus.PENDING
    })
    status!: RequestStatus;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}