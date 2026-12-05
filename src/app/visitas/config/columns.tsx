import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Visita } from "@/data/visita";

function dataEHora(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

export const columns: Coluna<Visita>[] = [
  { key: "animal", header: "Animal", render: (visita) => visita.adocao.animal.nome },
  { key: "adotante", header: "Adotante", render: (visita) => visita.adocao.adotante.nome },
  { key: "dataAgendada", header: "Data", render: (visita) => dataEHora(visita.dataAgendada) },
  { key: "voluntario", header: "Voluntário", render: (visita) => visita.voluntario.email },
  { key: "status", header: "Status", render: (visita) => <StatusBadge status={visita.status} /> },
  { key: "observacao", header: "Observação", render: (visita) => visita.observacao ?? "-" },
];
