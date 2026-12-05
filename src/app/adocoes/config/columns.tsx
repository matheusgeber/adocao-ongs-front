import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Adocao } from "@/data/adocao";
import { formatarData } from "@/lib/formatters";

export const columns: Coluna<Adocao>[] = [
  { key: "animal", header: "Animal", render: (adocao) => adocao.animal.nome },
  { key: "adotante", header: "Adotante", render: (adocao) => adocao.adotante.nome },
  {
    key: "dataSolicitacao",
    header: "Solicitada em",
    render: (adocao) => formatarData(adocao.dataSolicitacao),
  },
  { key: "status", header: "Status", render: (adocao) => <StatusBadge status={adocao.status} /> },
];
