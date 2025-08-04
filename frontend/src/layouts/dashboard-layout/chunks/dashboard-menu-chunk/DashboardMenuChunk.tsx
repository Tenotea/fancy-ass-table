import { ImLogo } from "../../../../assets/images";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useDashboardMenuChunk } from "./useDashboardMenuChunk";

export default function DashboardMenuChunk() {
  const h = useDashboardMenuChunk();

  return (
    <aside className="px-4 py-7 bg-transparent sticky top-0 h-full shrink-0">
      <header>
        <img src={ImLogo} className="w-6 mx-auto" />
      </header>

      <nav className="mt-16">
        <ul className="grid gap-4 border-b py-4 border-neutral-200 items-center">
          {h.menu.tabs.map((tab) => (
            <li
              key={tab.id}
              className={`flex size-8 rounded-md cursor-pointer ${
                tab.id === h.menu.activeTab
                  ? "text-white bg-primary-01"
                  : "text-gray-400 hover:bg-primary-01/10 hover:text-primary-01"
              }`}
              onClick={() => h.menu.handleTabChange(tab)}
            >
              <Icon icon={tab.icon!.toString()} className="size-4 m-auto" />
            </li>
          ))}
        </ul>

        <ul className="py-4">
          <li className="flex size-8 text-gray-400 hover:bg-primary-01/10 hover:text-primary-01 rounded-md cursor-pointer">
            <Icon icon={"mage:dots-horizontal"} className="size-4 m-auto" />
          </li>
        </ul>
      </nav>
    </aside>
  );
}
