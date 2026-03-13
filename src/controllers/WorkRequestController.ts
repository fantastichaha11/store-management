import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { WorkRequest, RequestStatus, SenderType } from "../entities/WorkRequest";
import { Contract, ContractStatus } from "../entities/Contract";
import { Freelancer } from "../entities/Freelancer";
import { Store } from "../entities/Store";

export const createWorkRequest = async (req: Request, res: Response) => {
    const { freelancerId, storeId, sender_type } = req.body;

    const contractRepo = AppDataSource.getRepository(Contract);
    const requestRepo = AppDataSource.getRepository(WorkRequest);
    const freelancerRepo = AppDataSource.getRepository(Freelancer);
    const storeRepo = AppDataSource.getRepository(Store);

    // Check freelancer exists
    const freelancer = await freelancerRepo.findOne({
        where: { id: freelancerId }
    });

    if (!freelancer) {
        return res.status(404).json({ message: "Freelancer not found" });
    }

    // Check store exists
    const store = await storeRepo.findOne({
        where: { id: storeId }
    });

    if (!store) {
        return res.status(404).json({ message: "Store not found" });
    }

    // 1. Check active contract
    const activeContract = await contractRepo.findOne({
        where: { freelancer: { id: freelancerId }, status: ContractStatus.ACTIVE }
    });

    if (activeContract) {
        return res.status(400).json({
            message: "The freelancer is currently working under another active contract."
        });
    }

    // 2. Check existing pending request
    const existingPending = await requestRepo.findOne({
        where: {
            freelancer: { id: freelancerId },
            store: { id: storeId },
            status: RequestStatus.PENDING
        }
    });

    if (existingPending) {
        return res.status(400).json({
            message: "There is already a pending request between these parties."
        });
    }

    // 3. Create request
    const workRequest = requestRepo.create({
        freelancer,
        store,
        sender_type,
        status: RequestStatus.PENDING
    });

    await requestRepo.save(workRequest);

    return res.status(201).json({
        message: "The work request has been sent successfully."
    });
};