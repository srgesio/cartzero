import { migrationRunner } from "@cartzero/database/migrationRunner";

export const getMigrations = async (): Promise<Response> => {
  return Response.json(
    (await migrationRunner.getStatus()).filter(
      (migration) => migration.state === "pending",
    ),
    { status: 200 },
  );
};

export const applyMigrations = async (): Promise<Response> => {
  const result = await migrationRunner.run();

  return Response.json(
    {
      applied: result.applied,
      pending: result.status.filter(
        (migration) => migration.state === "pending",
      ),
      status: result.status,
    },
    { status: result.applied.length > 0 ? 201 : 200 },
  );
};
