import { ServiceError } from "@cartzero/lib";
import { migrationRunner } from "@cartzero/database/migrationRunner";

export const getMigrations = async () => {
  try {
    return (await migrationRunner.getStatus()).filter(
      (migration) => migration.state === "pending",
    );
  } catch (error) {
    throw new ServiceError({
      cause: error,
    });
  }
};

export const applyMigrations = async () => {
  try {
    const result = await migrationRunner.run();

    return {
      applied: result.applied,
      pending: result.status.filter(
        (migration) => migration.state === "pending",
      ),
    };
  } catch (error) {
    throw new ServiceError({
      cause: error,
    });
  }
};

const migrations = {
  getMigrations,
  applyMigrations,
};

export default migrations;
