import { limparFiltros } from "@/lib/filtros";
import { formatarData } from "@/lib/formatters";
import { RespostaPaginada, toPagina } from "./paginacao";

export type RespostaQuestionarioApi = {
    id: string;
    valor: number;
    questionarioId: string;
    perguntaId: string;
};

export type QuestionarioApi = {
    id: string;
    pontuacao: number;
    dataResposta: string;
    revisado: boolean;
    observacaoOng: string | null;
    adotanteId: string;
    respostas: RespostaQuestionarioApi[];
};

export type Questionario = {
    id: string;
    pontuacao: number;
    dataResposta: string;
    dataFormatada: string;
    revisado: boolean;
    observacaoOng: string | null;
    adotanteId: string;
    respostas: RespostaQuestionarioApi[];
    status: string;
};

export type FiltrosQuestionario = {
    page?: number;
    limit?: number;
    adotanteId?: string;
    pontuacaoMinima?: string;
};

export type RespostaEnviada = {
    perguntaId: string;
    valor: number;
};

export function toQuestionario(questionario: QuestionarioApi): Questionario {
    return {
        id: questionario.id,
        pontuacao: questionario.pontuacao,
        dataResposta: questionario.dataResposta,
        dataFormatada: formatarData(questionario.dataResposta),
        revisado: questionario.revisado,
        observacaoOng: questionario.observacaoOng,
        adotanteId: questionario.adotanteId,
        respostas: questionario.respostas ?? [],
        status: questionario.revisado ? "Revisado" : "Pendente",
    };
}

export function toPaginaQuestionarios(resposta: RespostaPaginada<QuestionarioApi>) {
    return toPagina(resposta, toQuestionario);
}

export function filtrosQuestionarioParaApi(filtros: FiltrosQuestionario) {
    return limparFiltros(filtros);
}

export const opcoesPontuacaoMinima = [
    { valor: "", rotulo: "Todas" },
    { valor: "50", rotulo: "50 ou mais" },
    { valor: "70", rotulo: "70 ou mais" },
    { valor: "90", rotulo: "90 ou mais" },
];

export type ValoresRevisao = {
    pontuacao: string;
    observacaoOng: string;
};

export function revisaoParaApi(valores: ValoresRevisao) {
    const observacao = valores.observacaoOng?.trim();
    return {
        pontuacao: Number(valores.pontuacao),
        observacaoOng: observacao ? observacao : undefined,
    };
}