import { DashboardHeaderChunkProps } from "./DashboardHeaderChunk.types";

export default function DashboardHeaderChunk(props: DashboardHeaderChunkProps) {
  return (
    <header className="px-6 py-6">
      {props.title && (
        <h1 className="text-3xl font-normal text-primary-00 mb-8">
          {props.title}
        </h1>
      )}

      {props.children}
    </header>
  );
}
