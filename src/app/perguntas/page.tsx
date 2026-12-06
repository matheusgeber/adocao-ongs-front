"use client";

import { Suspense } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import { filtrosPerguntaParaApi, perguntaParaApi } from "@/data/pergunta";
import type { FiltrosPergunta, ValoresPergunta } from "@/data/pergunta";
import { useEnvio } from "@/hooks/useEnvio";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { usePerguntas } from "@/hooks/usePerguntas";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import PerguntaFormModal from "./components/PerguntaFormModal";
import { columns } from "./config/columns";
import { filtros } from "./config/filtros";

function PerguntasLista() {
    const url = useFiltrosUrl<FiltrosPergunta>(["categoria", "ativa"]);
    const { data, isLoading, error, refetch, criar, atualizar, excluir } = usePerguntas(
        filtrosPerguntaParaApi({ page: url.pagina, limit: url.limite, ...url.filtros })
    );
    const exclusao = useEnvio();

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Perguntas</h1>
                <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
                <p className="mt-3 text-sm text-muted-foreground">
                    Perguntas que já têm respostas não são apagadas: ao excluir, ficam inativas.
                </p>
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
                data={data?.itens ?? []}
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
                editAction={(pergunta) => (
                    <PerguntaFormModal
                        titulo="Editar pergunta"
                        textoAbrir="Editar"
                        triggerVariant="outline"
                        valoresIniciais={{
                            texto: pergunta.texto,
                            categoria: pergunta.categoria,
                            peso: String(pergunta.peso),
                            ativa: String(pergunta.ativa),
                        }}
                        onSalvar={async (valores) => {
                            exclusao.limparErro();
                            await atualizar(pergunta.id, perguntaParaApi(valores as ValoresPergunta));
                        }}
                    />
                )}
                deleteAction={(pergunta) => (
                    <ConfirmDialog
                        title="Excluir esta pergunta?"
                        triggerText="Excluir"
                        onConfirmar={async () => {
                            await exclusao.enviar(() => excluir(pergunta.id));
                        }}
                    />
                )}
            >
                <PerguntaFormModal
                    titulo="Nova pergunta"
                    textoAbrir="Nova pergunta"
                    valoresIniciais={{ texto: "", categoria: "", peso: "", ativa: "true" }}
                    onSalvar={async (valores) => {
                        exclusao.limparErro();
                        await criar(perguntaParaApi(valores as ValoresPergunta));
                    }}
                />
            </DataTable>
        </div>
    );
}

export default function PerguntasPage() {
    return (
        <Suspense>
            <PerguntasLista />
        </Suspense>
    );
}