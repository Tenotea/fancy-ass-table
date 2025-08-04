import { io } from "socket.io-client";
import { Environment } from "./environment.config";

export const SocketEvents = {
  Connect: "connect",
  Disconnect: "disconnect",
  EmployeeCreated: "employee.created",
};

export const socket = io(Environment.ApiBaseurl);
