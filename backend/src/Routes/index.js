import express from "express";
import StudentRoutes from "./StudentRoutes.js";

const routes = express.Router();

routes.use("/students", StudentRoutes);

export default routes;
