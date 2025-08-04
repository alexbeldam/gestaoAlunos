import express from "express";
import StudentController from "../Controllers/StudentController.js";
import StudentValidator from "../Validators/StudentValidator.js";

const StudentRoutes = express.Router();

StudentRoutes.post("/", StudentValidator.create, StudentController.Create);
StudentRoutes.get("/", StudentController.Read);
StudentRoutes.put("/:id", StudentValidator.update, StudentController.Update);
StudentRoutes.delete("/:id", StudentValidator.destroy, StudentController.Delete);

export default StudentRoutes;
