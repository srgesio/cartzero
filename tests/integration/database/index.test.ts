import { expect, test, describe } from "vitest";
import { connection } from "@cartzero/database";

const { db } = connection;

describe("Database", () => {
  describe("Anonymous user", () => {
    test("Connecting to database", async () => {
      const result = await db.execute<{ sum: number[] }>("SELECT 1+1 as sum;");
      expect(result).toBeDefined();
      expect(result.rows).toHaveLength(1);
      expect(result.rows[0].sum).toBe(2);
    });
  });
});
