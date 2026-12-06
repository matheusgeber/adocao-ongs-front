"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import AdotanteFormModal from "@/app/adotantes/components/AdotanteFormModal";
import FeedbackState from "@/components/FeedbackState";
import QuestionarioWizard from "@/components/QuestionarioWizard";
import { useAuth } from "@/contexts/AuthContext";
import { adotanteParaApi } from "@/data/adotante";
import type { Questionario } from "@/data/questionario";
import { useMeuAdotante } from "@/hooks/useAdotantes";
import { usePerguntasAtivas } from "@/hooks/usePerguntas";
import { useEnviarQuestionario } from "@/hooks/useQuestionarios";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";

function Titulo() {
    return (
        <div>
            <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Questionário de adoção</h1>
            <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
        </div>
    );
}

export default function ResponderQuestionarioPage() {
    const { usuario } = useAuth();
    const meuAdotante = useMeuAdotante();
    const perguntas = usePerguntasAtivas();
    const { enviar } = useEnviarQuestionario();
    const [resultado, setResultado] = useState<Questionario | null>(null);

    if (meuAdotante.isLoading || perguntas.isLoading) {
        return <FeedbackState tipo="carregando" />;
    }

    const semCadastro =
        isAxiosError(meuAdotante.error) && meuAdotante.error.response?.status === 404;

    if (semCadastro && usuario) {
        return (
            <div className="flex flex-col gap-6">
                <Titulo />
                <section className="flex flex-col items-start gap-4 rounded-[20px] bg-white p-8 shadow-md">
                    <p className="font-bold text-[#2b357d]">
                        Antes de responder, complete seu cadastro de adotante.
                    </p>
                    <AdotanteFormModal
                        titulo="Meu cadastro de adotante"
                        textoAbrir="Completar cadastro"
                        onSalvar={async (valores) => {
                            await meuAdotante.cadastrar({
                                ...adotanteParaApi({
                                    nome: valores.nome,
                                    cpf: valores.cpf,
                                    telefone: valores.telefone,
                                }),
                                usuarioId: usuario.id,
                            });
                        }}
                    />
                </section>
            </div>
        );
    }

    const erro = meuAdotante.error ?? perguntas.error;
    if (erro || !meuAdotante.data) {
        return (
            <FeedbackState
                tipo="erro"
                mensagem={erro ? mensagemDeErro(erro) : undefined}
                onTentarDeNovo={() => {
                    meuAdotante.refetch();
                    perguntas.refetch();
                }}
            />
        );
    }

    if (!perguntas.data?.length) {
        return (
            <FeedbackState
                tipo="vazio"
                titulo="Nenhuma pergunta disponível"
                mensagem="Ainda não há perguntas ativas. Tente de novo mais tarde."
            />
        );
    }

    if (resultado) {
        return (
            <div className="flex flex-col gap-6">
                <Titulo />
                <section className="flex flex-col gap-2 rounded-[20px] bg-white p-8 shadow-md">
                    <p className="font-bold text-[#2b357d]">Respostas enviadas!</p>
                    <p className={`${lilita.className} text-5xl text-[#2b357d]`}>
                        {resultado.pontuacao} <span className="text-2xl">de 100</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Essa é a sua nota. A ONG ainda pode revisá-la, e um novo questionário só pode
                        ser enviado daqui a 30 dias.
                    </p>
                </section>
            </div>
        );
    }

    const adotanteId = meuAdotante.data.id;

    return (
        <div className="flex flex-col gap-6">
            <Titulo />
            <QuestionarioWizard
                perguntas={perguntas.data}
                onEnviar={async (respostas) => {
                    setResultado(await enviar({ adotanteId, respostas }));
                }}
            />
        </div>
    );
}