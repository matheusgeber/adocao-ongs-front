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
    };
}

export function toPaginaQuestionarios(resposta: RespostaPaginada<QuestionarioApi>) {
    return toPagina(resposta, toQuestionario);
}

export function filtrosQuestionarioParaApi(filtros: FiltrosQuestionario) {
    return limparFiltros(filtros);
}