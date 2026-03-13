import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "./User";
import { Store } from "./Store";

@Entity("owners")
export class Owner {

    @PrimaryColumn()
    id!: number;

    @OneToOne(() => User, user => user.owner)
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

    @Column({ unique: true })
    unique_owner_code!: string;

    @OneToMany(() => Store, store => store.owner)
    stores!: Store[];
}