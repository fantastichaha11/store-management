import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Store } from "../entities/Store";
import { Owner } from "../entities/Owner";

export const create = async (req: Request, res: Response) => {
    try {
        const { 
            name, ownerId, phone, email, 
            ...profileData
        } = req.body;

        const storeRepo = AppDataSource.getRepository(Store);
        const ownerRepo = AppDataSource.getRepository(Owner);

        // 1. Check if the Owner exists
        const owner = await ownerRepo.findOneBy({ id: ownerId });
        if (!owner) {
            return res.status(404).json({ message: "Owner does not exist" });
        }

        // 2. Initialize Store object
        const newStore = storeRepo.create({
            name,
            phone,
            email,
            owner, // Assign relationship
            ...profileData
        });

        // 3. Save to database
        const savedStore = await storeRepo.save(newStore);

        return res.status(201).json({
            message: "Store created successfully",
            data: savedStore
        });

    } catch (error: any) {
        return res.status(500).json({ 
            message: "Error while creating store", 
            error: error.message 
        });
    }
}