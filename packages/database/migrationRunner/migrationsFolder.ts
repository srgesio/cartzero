import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDefault = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "migrations",
);

const defaultCandidates = [
  resolve(process.cwd(), "packages/database/migrations"),
  resolve(process.cwd(), "migrations"),
  sourceDefault,
];

export const getMigrationsFolder = (override?: string): string => {
  const configured = override ?? process.env.MIGRATIONS_FOLDER;
  const candidates = configured ? [resolve(configured)] : defaultCandidates;
  const folder = candidates.find((candidate) => existsSync(candidate));

  if (!folder) {
    throw new Error(
      `Pasta de migrations não encontrada. Procurei em: ${candidates.join(", ")}. Defina MIGRATIONS_FOLDER.`,
    );
  }

  return folder;
};
