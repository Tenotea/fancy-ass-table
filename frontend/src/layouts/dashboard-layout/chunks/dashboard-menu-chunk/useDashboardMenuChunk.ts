import { useTab } from "../../../../utils/hooks/useTab";

export function useDashboardMenuChunk() {
  const menu = useTab([
    { id: "overview", name: "Overview", icon: "mage:dashboard-2-fill" },
    { id: "sales", name: "Sales", icon: "ic:round-view-day" },
    { id: "inbox", name: "Transactions", icon: "mage:inbox-star-fill" },
    { id: "employees", name: "Employees", icon: "mage:users-fill" },
    {
      id: "conversations",
      name: "Conversations",
      icon: "mage:message-conversation-fill",
    },
    { id: "settings", name: "Settings", icon: "mage:settings-fill" },
  ]);

  return { menu };
}
