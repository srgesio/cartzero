type DatabaseStatusData = {
  version?: string;
  maxConnections?: number;
  openedConnections?: number;
};

export function DatabaseStatus({
  database,
}: {
  database?: DatabaseStatusData;
}) {
  return (
    <section className="bg-background p-4">
      <h2 className="text-lg font-semibold">Banco de dados</h2>
      <dl className="mt-3 grid gap-2 text-sm">
        <div className="flex items-center gap-2">
          <dt className="text-muted-foreground">Versão:</dt>
          <dd className="font-medium">
            {database?.version ?? "Carregando..."}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="text-muted-foreground">Conexões abertas:</dt>
          <dd className="font-medium">
            {database?.openedConnections ?? "Carregando..."}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="text-muted-foreground">Conexões máximas:</dt>
          <dd className="font-medium">
            {database?.maxConnections ?? "Carregando..."}
          </dd>
        </div>
      </dl>
    </section>
  );
}
