import {
  applyMigrations,
  getMigrations,
  createHandler,
} from "@cartzero/server";

export const GET = createHandler(getMigrations);
export const POST = createHandler(applyMigrations);
