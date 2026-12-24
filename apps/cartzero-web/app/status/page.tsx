import { StatusViewer } from "../components/status-viewer";

const baseUrl = process.env.CARTZERO_ADMIN_URL;
export const instant = false;

export default async function StatusPage() {
  let statusResponse;

  try {
    const response = await fetch(`${baseUrl}/api/v1/status`, {
      cache: "no-store",
    });
    if (response.ok) {
      statusResponse = await response.json();
    }
  } catch {
    // A página renderiza com estado de carregamento por campo.
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background font-sans p-0 md:p-8">
      <main className="flex flex-1 w-full max-w-7xl flex-col bg-card p-4">
        <h1 className="text-2xl font-extrabold font-secondary">
          Status do Sistema
        </h1>
        <div className="h-full flex flex-col gap-4">
          <StatusViewer initialStatus={statusResponse} />
        </div>
      </main>
    </div>
  );
}
