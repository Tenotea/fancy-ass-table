import { useEffect, useState } from "react";
import type { ListItem } from "../types/index.types";

export function useTab(
  tabs: ListItem[],
  options?: {
    defaultEmpty?: boolean;
    onTabChange?: (payload: ListItem) => void;
  }
) {
  const [activeTab, setActiveTab] = useState<string>("");

  function handleTabChange(payload: ListItem) {
    setActiveTab(payload.id);
    options?.onTabChange?.(payload);
  }

  useEffect(() => {
    if (!options?.defaultEmpty) {
      setActiveTab(tabs[0]?.id);
    }
  }, [tabs.length]);

  return {
    tabs,
    activeTab,
    activeTabItem: tabs.find((t) => activeTab === t.id),
    handleTabChange,
  };
}
