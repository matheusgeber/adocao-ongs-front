import type { Coluna } from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import type { Adotante } from "@/data/adotante";

export const columns: Coluna<Adotante>[] = [
    { key: "nome", header: "Nome" },
    { key: "cpfFormatado", header: "CPF" },
    { key: "telefoneFormatado", header: "Telefone" },
    { key: "pontuacaoQuestionario", header: "Nota do questionário" },
    {
        key: "status",
        header: "Situação",
        render: (adotante) => <StatusBadge status={adotante.status} />,
    },
];