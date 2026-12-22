import retry from "async-retry";
import { connection } from "@cartzero/database";
const { db } = connection;
export async function waitForAllServices() {
  await waitForWebServer();

  async function waitForWebServer() {
    return retry(fetchStatusPage, {
      retries: 100,
      maxTimeout: 5000,
    });

    async function fetchStatusPage() {
      const response = await fetch("http://localhost:3001/api/v1/status");
      if (response.status !== 200) {
        throw Error();
      }
    }
  }
}

export async function clearDatabase() {
  await db.execute(`
    drop schema public cascade;
    create schema public;
    drop schema if exists drizzle cascade;
    create schema drizzle;
    `);
}

export default {
  waitForAllServices,
  clearDatabase,
};
