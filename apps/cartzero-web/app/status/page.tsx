import { Suspense } from "react";
import { StatusViewer } from "../components/status-viewer";

const baseUrl = process.env.CARTZERO_ADMIN_URL;
export const instant = false;

export default async function StatusPage() {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  const statusResponse = await response.json();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background font-sans p-0 md:p-8">
      <main className="flex flex-1 w-full max-w-7xl flex-col bg-card p-4">
        <h1 className="text-2xl font-extrabold font-secondary">
          Status do Sistema
        </h1>
        <div className="h-full flex flex-col gap-4">
          <Suspense fallback={<div>Carregando...</div>}>
            <StatusViewer initialStatus={statusResponse} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
