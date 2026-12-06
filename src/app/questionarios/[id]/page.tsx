"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataTable from "@/components/DataTable";
import DetailCard from "@/components/DetailCard";
import FeedbackState from "@/components/FeedbackState";
import FormBuilder from "@/components/FormsBuilder";
import FormModal from "@/components/FormModal";
import StatusBadge from "@/components/StatusBadge";
import { useAuth } from "@/contexts/AuthContext";
import { revisaoParaApi, type ValoresRevisao } from "@/data/questionario";
import { useAdotante } from "@/hooks/useAdotantes";
import { useEnvio } from "@/hooks/useEnvio";
import { usePerguntas } from "@/hooks/usePerguntas";
import { useQuestionario } from "@/hooks/useQuestionarios";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { camposRevisao } from "../config/campos";
import { colunasRespostas, type LinhaResposta } from "../config/colunasRespostas";

export default function QuestionarioDetalhePage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { usuario } = useAuth();
    const { data: questionario, isLoading, error, refetch, revisar, excluir } =
        useQuestionario(id);
    const { data: adotante } = useAdotante(questionario?.adotanteId ?? "");
    const { data: perguntas } = usePerguntas({ limit: 100 });
    const revisao = useEnvio();
    const exclusao = useEnvio();

    if (isLoading) return <FeedbackState tipo="carregando" />;

    if (error || !questionario) {
        return (
            <div className="flex flex-col items-start gap-4">
                <FeedbackState
                    tipo="erro"
                    mensagem={error ? mensagemDeErro(error) : "Questionário não encontrado."}
                    onTentarDeNovo={() => refetch()}
                />
                <Link href="/questionarios" className="font-bold text-[#2b357d] underline">
                    Voltar para a lista
                </Link>
            </div>
        );
    }

    const perguntasPorId = new Map(perguntas?.itens.map((p) => [p.id, p]));
    const respostas: LinhaResposta[] = questionario.respostas.map((resposta) => {
        const pergunta = perguntasPorId.get(resposta.perguntaId);
        return {
            id: resposta.id,
            pergunta: pergunta?.texto ?? "Pergunta removida",
            categoria: pergunta?.categoriaLabel ?? "-",
            valor: resposta.valor,
        };
    });

    return (
        <div className="flex flex-col gap-6">
            <Link href="/questionarios" className="text-sm font-bold text-[#2b357d] underline">
                ← Voltar para a lista
            </Link>

            {exclusao.erro && (
                <p
                    role="alert"
                    className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]"
                >
                    {exclusao.erro}
                </p>
            )}

            <DetailCard
                titulo={adotante ? `Questionário de ${adotante.nome}` : "Questionário"}
                status={<StatusBadge status={questionario.status} />}
                campos={[
                    { rotulo: "Data", valor: questionario.dataFormatada },
                    { rotulo: "Nota", valor: `${questionario.pontuacao} de 100` },
                    { rotulo: "Respostas", valor: questionario.respostas.length },
                    { rotulo: "Observação da ONG", valor: questionario.observacaoOng || "-" },
                ]}
                acoes={
                    <>
                        {usuario?.perfil === "ONG" && (
                            <FormModal title="Revisar questionário" triggerText="Revisar">
                                {(setOpen) => (
                                    <FormBuilder
                                        campos={camposRevisao}
                                        valoresIniciais={{
                                            pontuacao: String(questionario.pontuacao),
                                            observacaoOng: questionario.observacaoOng ?? "",
                                        }}
                                        enviando={revisao.enviando}
                                        erroApi={revisao.erro}
                                        textoBotao="Salvar revisão"
                                        onEnviar={async (valores) => {
                                            const ok = await revisao.enviar(() =>
                                                revisar(revisaoParaApi(valores as ValoresRevisao))
                                            );
                                            if (ok) setOpen(false);
                                        }}
                                    />
                                )}
                            </FormModal>
                        )}

                        {usuario?.perfil === "ADMIN" && (
                            <ConfirmDialog
                                title="Excluir este questionário?"
                                triggerText="Excluir"
                                onConfirmar={async () => {
                                    const ok = await exclusao.enviar(excluir);
                                    if (ok) router.push("/questionarios");
                                }}
                            />
                        )}
                    </>
                }
            />

            <section className="flex flex-col gap-4">
                <h2 className={`${lilita.className} text-2xl text-[#2b357d]`}>Respostas</h2>
                <DataTable columns={colunasRespostas} data={respostas} />
            </section>
        </div>
    );
}