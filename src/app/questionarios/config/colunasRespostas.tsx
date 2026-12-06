import type { Coluna } from "@/components/DataTable";

export type LinhaResposta = {
    id: string;
    pergunta: string;
    categoria: string;
    valor: number;
};

export const colunasRespostas: Coluna<LinhaResposta>[] = [
    { key: "pergunta", header: "Pergunta" },
    { key: "categoria", header: "Categoria" },
    {
        key: "valor",
        header: "Resposta",
        render: (resposta) => `${resposta.valor} de 5`,
    },
];