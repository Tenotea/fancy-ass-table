import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import express, { json, urlencoded } from "express";
import EmployeesModule from "./modules/employees/employees.module";
import { ListEmployeesService } from "./modules/employees/list-employees/list-employees.service";
const app = express();
app.use(cors({ origin: "*" }));
app.use(urlencoded({ extended: false }));
app.use(json());
app.use("/employees", EmployeesModule);

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
  connectionStateRecovery: {
    maxDisconnectionDuration: 2 * 60 * 1000,
    skipMiddlewares: true,
  },
});

io.on("connection", function (socket) {
  console.log(socket.id + " Joined the group");
  let emitCount = 1;

  const eventInterval = setInterval(() => {
    if (emitCount > 3) {
      clearInterval(eventInterval);
      console.log(`Emission ended for ${socket.id}`);
      return;
    }
    console.log(`Emission ${emitCount} for ${socket.id}`);
    socket.emit("employee.created", ListEmployeesService.createMockEmployee());
    emitCount = emitCount + 1;
  }, 10000);

  socket.on("disconnect", () => {
    console.log(socket.id + " left the group");
    clearInterval(eventInterval);
  });
});

httpServer.listen(3440, () => {
  console.log("Server is running on port 3440");
});
