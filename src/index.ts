// src/index.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import lookupRouter from "./routes/lookup";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", lookupRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});