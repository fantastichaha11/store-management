import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "admin",
    password: "admin",
    database: "store_db",
    synchronize: true,
    logging: false,
    entities: ["src/entities/*.ts"],
    migrations: [],
    subscribers: [],
});