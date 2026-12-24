export function UpdatedAt({ updatedAt }: { updatedAt?: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      Última atualização:{" "}
      {updatedAt
        ? new Date(updatedAt).toLocaleString("pt-BR")
        : "Carregando..."}
    </p>
  );
}
