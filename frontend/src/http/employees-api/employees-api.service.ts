import { Api } from "../http.index";
import { ListEmployeesDao } from "./employees-api.types";

class EmployeesApi extends Api {
  constructor() {
    super({
      baseURL: "/employees",
    });
  }

  ListEmployees() {
    return this.SendRequest<ListEmployeesDao>({
      method: "get",
      path: "/list",
    });
  }
}

export const EmployeesService = new EmployeesApi();
