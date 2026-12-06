import { exec } from "node:child_process";

export function checkPostgres() {
  exec(
    "docker exec cartzero_database pg_isready --host localhost",
    (error, stdout, stderr) => {
      if (stdout.search("accepting connections") === -1) {
        process.stdout.write(".");
        checkPostgres();
        return;
      }
      process.stdout.write("\n🟢 Postgres está aceitando conexões!\n\n");
    },
  );
}

process.stdout.write("\n\n🔴 Aguardando postgres aceitar conexões...\n");

checkPostgres();
