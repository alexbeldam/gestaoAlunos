import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./Routes/index.js";

dotenv.config();
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(routes);
app.use((req, res) => res.status(404).json({ message: `Rota '${req.baseUrl}' não encontrada` }));

export default app;
