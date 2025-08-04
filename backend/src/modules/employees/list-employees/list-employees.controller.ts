import { Router } from "express";
import { ListEmployeesService } from "./list-employees.service";

const ListEmployeesController = Router();

ListEmployeesController.get("/", (_req, res) => {
  const employees = ListEmployeesService.getEmployeeRecords();
  res.json({
    message: "Successfully retrieved company employees",
    data: { employees },
  });
});

export default ListEmployeesController;
