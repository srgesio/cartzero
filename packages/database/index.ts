import "dotenv/config";
import { ServiceError } from "@cartzero/lib";
import { drizzle } from "drizzle-orm/node-postgres";
import { pgView, text } from "drizzle-orm/pg-core";

const {
  POSTGRES_HOST,
  POSTGRES_PORT,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
  NODE_ENV,
} = process.env;

const createConnection = () => {
  try {
    return {
      dbActivity: pgView("pg_stat_activity", {
        datname: text("datname"),
      }).existing(),
      db: drizzle({
        connection: {
          host: POSTGRES_HOST,
          port: Number(POSTGRES_PORT),
          user: POSTGRES_USER,
          password: POSTGRES_PASSWORD,
          database: POSTGRES_DB,
          ssl: NODE_ENV === "production",
        },
      }),
    };
  } catch (error) {
    throw new ServiceError({
      cause: error,
      message: "Conexão com banco de dados indisponível no momento.",
    });
  }
};

export const connection = createConnection();
