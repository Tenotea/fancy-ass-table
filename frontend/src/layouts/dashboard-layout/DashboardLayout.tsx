import SideMenuChunk from "./chunks/dashboard-menu-chunk/DashboardMenuChunk";
import { DashboardLayoutProps } from "./DashboardLayout.types";

export default function DashboardLayout(props: DashboardLayoutProps) {
  return (
    <main className="min-h-dvh flex items-stretch w-full">
      <SideMenuChunk />
      <section
        className="border-l-2 border-white rounded-l-3xl min-w-0 grow basis-1 bg-white"
        style={{
          boxShadow: "-0px 0px 25px rgba(0,0,0,0.07)",
        }}
      >
        {props.children}
      </section>
    </main>
  );
}
