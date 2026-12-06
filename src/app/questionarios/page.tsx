"use client";

import { Suspense } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { filtrosQuestionarioParaApi } from "@/data/questionario";
import type { FiltrosQuestionario } from "@/data/questionario";
import { useAdotantes } from "@/hooks/useAdotantes";
import { useEnvio } from "@/hooks/useEnvio";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { useQuestionarios } from "@/hooks/useQuestionarios";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns, type LinhaQuestionario } from "./config/columns";
import { filtros } from "./config/filtros";

function QuestionariosLista() {
    const url = useFiltrosUrl<FiltrosQuestionario>(["adotanteId", "pontuacaoMinima"]);
    const { data, isLoading, error, refetch, excluir } = useQuestionarios(
        filtrosQuestionarioParaApi({ page: url.pagina, limit: url.limite, ...url.filtros })
    );
    const { data: adotantes } = useAdotantes({ limit: 100 });
    const { usuario } = useAuth();
    const exclusao = useEnvio();

    const nomes = new Map(adotantes?.itens.map((a) => [a.id, a.nome]));
    const linhas: LinhaQuestionario[] = (data?.itens ?? []).map((questionario) => ({
        ...questionario,
        adotanteNome: nomes.get(questionario.adotanteId) ?? questionario.adotanteId,
    }));

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Questionários</h1>
                <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
            </div>

            <section className="rounded-[20px] bg-white p-6 shadow-md">
                <FilterBar
                    filtros={filtros}
                    valores={url.filtros}
                    onAplicar={url.aplicarFiltros}
                    onLimpar={url.limparFiltros}
                />
            </section>

            {exclusao.erro && (
                <p
                    role="alert"
                    className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]"
                >
                    {exclusao.erro}
                </p>
            )}

            <DataTable
                columns={columns}
                data={linhas}
                carregando={isLoading}
                erro={error ? mensagemDeErro(error) : null}
                onTentarDeNovo={() => refetch()}
                paginacao={
                    data && {
                        pagina: data.pagina,
                        totalPaginas: data.totalPaginas,
                        total: data.total,
                        onMudarPagina: url.mudarPagina,
                    }
                }
                viewAction={(questionario) => (
                    <Button asChild variant="outline">
                        <Link href={`/questionarios/${questionario.id}`}>Ver</Link>
                    </Button>
                )}
                deleteAction={
                    usuario?.perfil === "ADMIN"
                        ? (questionario) => (
                            <ConfirmDialog
                                title={`Excluir o questionário de ${questionario.adotanteNome}?`}
                                triggerText="Excluir"
                                onConfirmar={async () => {
                                    await exclusao.enviar(() => excluir(questionario.id));
                                }}
                            />
                        )
                        : undefined
                }
            />
        </div>
    );
}

export default function QuestionariosPage() {
    return (
        <Suspense>
            <QuestionariosLista />
        </Suspense>
    );
}