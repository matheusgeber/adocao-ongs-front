import { limparFiltros } from "@/lib/filtros";
import { formatarCategoriaPergunta } from "@/lib/formatters";
import { RespostaPaginada, toPagina } from "./paginacao";

export type CategoriaPergunta = "ESPACO" | "ROTINA" | "EXPERIENCIA";

export type PerguntaApi = {
    id: string;
    texto: string;
    categoria: CategoriaPergunta;
    peso: number;
    ativa: boolean;
};

export type Pergunta = {
    id: string;
    texto: string;
    categoria: CategoriaPergunta;
    categoriaLabel: string;
    peso: number;
    ativa: boolean;
    status: string;
};

export type FiltrosPergunta = {
    page?: number;
    limit?: number;
    categoria?: CategoriaPergunta | "";
    ativa?: "true" | "false" | "";
};

export type ValoresPergunta = {
    texto: string;
    categoria: CategoriaPergunta;
    peso: string;
    ativa: string;
};

export const opcoesCategoriaPergunta = (
    ["ESPACO", "ROTINA", "EXPERIENCIA"] as CategoriaPergunta[]
).map((valor) => ({ valor, rotulo: formatarCategoriaPergunta(valor) }));

export const opcoesAtivaPergunta = [
    { valor: "", rotulo: "Todas" },
    { valor: "true", rotulo: "Ativas" },
    { valor: "false", rotulo: "Inativas" },
];

export function toPergunta(pergunta: PerguntaApi): Pergunta {
    return {
        id: pergunta.id,
        texto: pergunta.texto,
        categoria: pergunta.categoria,
        categoriaLabel: formatarCategoriaPergunta(pergunta.categoria),
        peso: pergunta.peso,
        ativa: pergunta.ativa,
        status: pergunta.ativa ? "Ativa" : "Inativa",
    };
}

export function toPaginaPerguntas(resposta: RespostaPaginada<PerguntaApi>) {
    return toPagina(resposta, toPergunta);
}

export function perguntaParaApi(valores: ValoresPergunta) {
    return {
        texto: valores.texto.trim(),
        categoria: valores.categoria,
        peso: Number(valores.peso),
        ativa: valores.ativa === "true",
    };
}

export function filtrosPerguntaParaApi(filtros: FiltrosPergunta) {
    return limparFiltros(filtros);
}