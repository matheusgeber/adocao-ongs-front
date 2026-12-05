"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ConfirmDialog";
import DetailCard from "@/components/DetailCard";
import FeedbackState from "@/components/FeedbackState";
import StatusBadge from "@/components/StatusBadge";
import { adotanteParaApi } from "@/data/adotante";
import { useAdotante } from "@/hooks/useAdotantes";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";
import { mensagemDeErro } from "@/lib/erros";
import AdotanteFormModal from "../components/AdotanteFormModal";

export default function AdotanteDetalhePage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { data: adotante, isLoading, error, refetch, atualizar, desbloquear, excluir } =
        useAdotante(id);
    const { data: usuario } = useUsuarioLogado();
    const [erroAcao, setErroAcao] = useState<string | null>(null);

    if (isLoading) return <FeedbackState tipo="carregando" />;
    if (error || !adotante) {
        return (
            <div className="flex flex-col items-start gap-4">
                <FeedbackState
                    tipo="erro"
                    mensagem={error ? mensagemDeErro(error) : "Adotante não encontrado."}
                    onTentarDeNovo={() => refetch()}
                />
                <Link href="/adotantes" className="font-bold text-[#2b357d] underline">
                    Voltar para a lista
                </Link>
            </div>
        );
    }

    const ehAdmin = usuario?.perfil === "ADMIN";
    const podeGerenciar = ehAdmin || usuario?.perfil === "ADOTANTE";

    return (
        <div className="flex flex-col gap-6">
            <Link href="/adotantes" className="text-sm font-bold text-[#2b357d] underline">
                ← Voltar para a lista
            </Link>

            {erroAcao && (
                <p
                    role="alert"
                    className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]"
                >
                    {erroAcao}
                </p>
            )}

            <DetailCard
                titulo={adotante.nome}
                status={<StatusBadge status={adotante.status} />}
                campos={[
                    { rotulo: "CPF", valor: adotante.cpfFormatado },
                    { rotulo: "Telefone", valor: adotante.telefoneFormatado },
                    { rotulo: "Nota do questionário", valor: adotante.pontuacaoQuestionario },
                    { rotulo: "Situação", valor: adotante.bloqueado ? "Bloqueado" : "Liberado" },
                ]}
                acoes={
                    <>
                        {podeGerenciar && (
                            <AdotanteFormModal
                                titulo="Editar adotante"
                                textoAbrir="Editar"
                                triggerVariant="outline"
                                valoresIniciais={{
                                    nome: adotante.nome,
                                    cpf: adotante.cpf,
                                    telefone: adotante.telefone,
                                }}
                                onSalvar={async (valores) => {
                                    setErroAcao(null);
                                    await atualizar(
                                        adotanteParaApi({
                                            nome: valores.nome,
                                            cpf: valores.cpf,
                                            telefone: valores.telefone,
                                        })
                                    );
                                }}
                            />
                        )}

                        {ehAdmin && adotante.bloqueado && (
                            <ConfirmDialog
                                title={`Desbloquear ${adotante.nome}?`}
                                triggerText="Desbloquear"
                                variante="default"
                                textoConfirmar="Confirmar desbloqueio"
                                textoEnviando="Desbloqueando..."
                                onConfirmar={async () => {
                                    setErroAcao(null);
                                    try {
                                        await desbloquear();
                                    } catch (e) {
                                        setErroAcao(mensagemDeErro(e));
                                    }
                                }}
                            />
                        )}

                        {podeGerenciar && (
                            <ConfirmDialog
                                title={`Excluir ${adotante.nome}?`}
                                triggerText="Excluir"
                                onConfirmar={async () => {
                                    setErroAcao(null);
                                    try {
                                        await excluir();
                                        router.push("/adotantes");
                                    } catch (e) {
                                        setErroAcao(mensagemDeErro(e));
                                    }
                                }}
                            />
                        )}
                    </>
                }
            />
        </div>
    );
}