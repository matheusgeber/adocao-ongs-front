import type { Coluna } from "@/components/DataTable";
import type { Ong } from "@/data/ong";

export const columns: Coluna<Ong>[] = [
  { key: "nome", header: "Nome" },
  { key: "cnpjFormatado", header: "CNPJ" },
  { key: "telefoneFormatado", header: "Telefone" },
  { key: "cidade", header: "Cidade" },
  {
    key: "ativa",
    header: "Status",
    render: (ong) => (ong.ativa ? "Ativa" : "Desativada"),
  },
];
