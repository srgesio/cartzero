import {
  applyMigrations,
  getMigrations,
  createHandler,
} from "@cartzero/server";

export const GET = createHandler(async () => {
  const result = await getMigrations();
  return Response.json(result, { status: 200 });
});

export const POST = createHandler(async () => {
  const result = await applyMigrations();

  const migratedCount = result.applied.length;

  return Response.json(result, { status: migratedCount > 0 ? 201 : 200 });
});
