import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Contract, ContractStatus } from "../entities/Contract";

export const terminateContract = async (req: Request, res: Response) => {
    const id = req.params.id;

    if (Array.isArray(id)) {
        return res.status(400).json({ message: "Invalid id format" });
    }

    const contractRepo = AppDataSource.getRepository(Contract);

    // 1. Find the ACTIVE contract
    const contract = await contractRepo.findOne({
        where: { id: parseInt(id) },
        relations: ["store", "store.owner"] 
    });

    if (!contract) {
        return res.status(404).json({ message: "Contract does not exist." });
    }

    if (contract.status === ContractStatus.TERMINATED) {
        return res.status(400).json({ message: "This contract has already been terminated." });
    }

    // (Note: In a real application, middleware should verify whether req.user.id
    // is the owner of contract.store.owner)

    // 2. Terminate the contract
    contract.status = ContractStatus.TERMINATED;
    await contractRepo.save(contract);

    return res.json({ message: "Contract terminated successfully. The employee has been released." });
};