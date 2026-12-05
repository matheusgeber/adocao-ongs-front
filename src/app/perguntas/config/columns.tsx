import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Pergunta } from "@/data/pergunta";

export const columns: Coluna<Pergunta>[] = [
    { key: "texto", header: "Pergunta" },
    { key: "categoriaLabel", header: "Categoria" },
    { key: "peso", header: "Peso" },
    {
        key: "status",
        header: "Situação",
        render: (pergunta) => <StatusBadge status={pergunta.status} />,
    },
];