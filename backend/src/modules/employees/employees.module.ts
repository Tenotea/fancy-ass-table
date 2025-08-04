import { Router } from "express";
import ListEmployeesController from "./list-employees/list-employees.controller";

const EmployeesModule = Router();
EmployeesModule.use("/list", ListEmployeesController);

export default EmployeesModule;
