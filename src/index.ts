import express from "express";
import { AppDataSource } from "./data-source";
import router from "./routes";

const app = express();
app.use(express.json());

const PORT = 3000;

// use api routes
app.use("/api", router);

AppDataSource.initialize()
    .then(() => {
        console.log("Database connected!");

        app.listen(PORT, () => {
            console.log(`Server is running at: http://localhost:${PORT}`);
        });
    })
    .catch((error) => console.log("Failed to connect DB: ", error));

app.get("/", (req, res) => {
    res.send("API is running...");
});