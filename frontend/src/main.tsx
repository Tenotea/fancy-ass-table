import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./assets/styles/index.css";
import EmployeesTemplate from "./templates/employees-template/EmployeesTemplate";
import { socket, SocketEvents } from "./utils/config/socket.config";
import toast, { Toaster } from "react-hot-toast";

export function Main() {
  function onConnect() {
    if (socket.recovered) {
      toast.success("Live feed restored");
    } else {
      toast.success("Live feed enabled");
    }
  }

  function onDisconnect() {
    toast.error("Live feed disabled");
  }

  useEffect(() => {
    socket.on(SocketEvents.Connect, onConnect);
    socket.on(SocketEvents.Disconnect, onDisconnect);

    return () => {
      socket.off(SocketEvents.Connect, onConnect);
      socket.off(SocketEvents.Disconnect, onDisconnect);
    };
  }, []);

  return (
    <StrictMode>
      <EmployeesTemplate />
      <Toaster />
    </StrictMode>
  );
}

createRoot(document.getElementById("root")!).render(<Main />);
