import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User, UserRole } from "../entities/User";
import { Owner } from "../entities/Owner";
import { Freelancer } from "../entities/Freelancer";
import * as bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

export const register = async (req: Request, res: Response) => {
    const { email, phone, password, role, full_name, dob, gender, ...profileData } = req.body;

    // Use QueryRunner to execute a database transaction
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        // 1. Check if the user already exists
        const repo = queryRunner.manager.getRepository(User);
        const existingUser = await repo.findOne({ where: [{ email }, { phone }] });
        if (existingUser) {
            return res.status(400).json({ message: "Email or phone number already exists" });
        }

        // 2. Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Save user information
        const user = repo.create({
            email,
            phone,
            password_hash: hashedPassword,
            role,
            is_verified: false // Waiting for email verification
        });

        const savedUser = await queryRunner.manager.save(user);

        // 4. Save the corresponding profile
        if (role === UserRole.OWNER) {
            const ownerRepo = queryRunner.manager.getRepository(Owner);

            const owner = ownerRepo.create({
                id: savedUser.id, // PK + FK referencing users.id
                full_name,
                dob: new Date(dob),
                gender,
                avatar_url: profileData.avatar_url,
                unique_owner_code: uuidv4().split("-")[0].toUpperCase() // Automatically generated unique identifier
            });

            await queryRunner.manager.save(owner);

        } else {
            const freelancerRepo = queryRunner.manager.getRepository(Freelancer);

            const freelancer = freelancerRepo.create({
                id: savedUser.id, // PK + FK referencing users.id
                full_name,
                dob: new Date(dob),
                gender,
                ...profileData // Detailed address information
            });

            await queryRunner.manager.save(freelancer);
        }

        await queryRunner.commitTransaction();

        return res.status(201).json({
            message: "Registration successful. Please check your email to verify your account."
        });

    } catch (error: any) {

        await queryRunner.rollbackTransaction();

        return res.status(500).json({
            message: "System error",
            error: error.message
        });

    } finally {
        await queryRunner.release();
    }
};