import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Acompanhamento } from "@/data/acompanhamento";
import { formatarData, formatarTipoAcompanhamento } from "@/lib/formatters";

export const columns: Coluna<Acompanhamento>[] = [
  { key: "animal", header: "Animal", render: (item) => item.adocao.animal.nome },
  { key: "adotante", header: "Adotante", render: (item) => item.adocao.adotante.nome },
  { key: "tipo", header: "Tipo", render: (item) => formatarTipoAcompanhamento(item.tipo) },
  { key: "dataPrevista", header: "Previsto para", render: (item) => formatarData(item.dataPrevista) },
  { key: "dataRealizada", header: "Feito em", render: (item) => formatarData(item.dataRealizada) },
  { key: "status", header: "Status", render: (item) => <StatusBadge status={item.status} /> },
  { key: "observacao", header: "Observação", render: (item) => item.observacao ?? "-" },
];
