"use client";

import useSWR from "swr";
import { DatabaseStatus } from "./database-status";
import { UpdatedAt } from "./updated-at";

type DatabaseStatusData = {
  version: string;
  maxConnections: number;
  openedConnections: number;
};

export type StatusResponse = {
  updatedAt: string;
  dependencies: {
    database: DatabaseStatusData;
  };
};

const fetcher = async (url: string): Promise<StatusResponse> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Failed to fetch status");
  }
  return response.json();
};

export function StatusViewer({
  initialStatus,
}: {
  initialStatus: StatusResponse;
}) {
  const { data, isLoading } = useSWR<StatusResponse>(
    "/admin/api/v1/status",
    fetcher,
    {
      fallbackData: initialStatus,
      refreshInterval: 1000,
    },
  );

  if (isLoading) return <div>Carregando...</div>;

  if (!data) return null;

  return (
    <div className="flex flex-col gap-4">
      <UpdatedAt updatedAt={data.updatedAt} />
      <div className="grid gap-4">
        <DatabaseStatus database={data.dependencies.database} />
      </div>
    </div>
  );
}
