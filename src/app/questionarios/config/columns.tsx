import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Questionario } from "@/data/questionario";

export type LinhaQuestionario = Questionario & { adotanteNome: string };

export const columns: Coluna<LinhaQuestionario>[] = [
    { key: "dataFormatada", header: "Data" },
    { key: "adotanteNome", header: "Adotante" },
    { key: "pontuacao", header: "Nota" },
    {
        key: "respostas",
        header: "Respostas",
        render: (questionario) => questionario.respostas.length,
    },
    {
        key: "status",
        header: "Situação",
        render: (questionario) => <StatusBadge status={questionario.status} />,
    },
];