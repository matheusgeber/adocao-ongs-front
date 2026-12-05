"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/ConfirmDialog";
import DataTable from "@/components/DataTable";
import FilterBar, { type FiltroConfig } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { adotanteParaApi, filtrosAdotanteParaApi, opcoesBloqueadoAdotante, } from "@/data/adotante";
import type { FiltrosAdotante } from "@/data/adotante";
import { useAdotantes } from "@/hooks/useAdotantes";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import AdotanteFormModal from "./components/AdotanteFormModal";
import { columns } from "./config/columns";

const filtrosConfig: FiltroConfig[] = [
    { nome: "nome", rotulo: "Nome", tipo: "texto" },
    {
        nome: "bloqueado",
        rotulo: "Situação",
        tipo: "opcoes",
        opcoes: opcoesBloqueadoAdotante,
    },
];

function AdotantesLista() {
    const { filtros, pagina, limite, aplicarFiltros, limparFiltros, mudarPagina } =
        useFiltrosUrl<FiltrosAdotante>(["nome", "bloqueado"]);

    const { data, isLoading, error, refetch, criar, atualizar, excluir } = useAdotantes(
        filtrosAdotanteParaApi({ page: pagina, limit: limite, ...filtros })
    );
    const { data: usuario } = useUsuarioLogado();
    const [erroAcao, setErroAcao] = useState<string | null>(null);

    const ehAdmin = usuario?.perfil === "ADMIN";

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Adotantes</h1>
                <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
            </div>

            <section className="rounded-[20px] bg-white p-6 shadow-md">
                <FilterBar
                    filtros={filtrosConfig}
                    valores={filtros}
                    onAplicar={aplicarFiltros}
                    onLimpar={limparFiltros}
                />
            </section>

            {erroAcao && (
                <p
                    role="alert"
                    className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]"
                >
                    {erroAcao}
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
                        onMudarPagina: mudarPagina,
                    }
                }
                viewAction={(adotante) => (
                    <Button asChild variant="outline">
                        <Link href={`/adotantes/${adotante.id}`}>Ver</Link>
                    </Button>
                )}
                editAction={
                    ehAdmin
                        ? (adotante) => (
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
                                        adotante.id,
                                        adotanteParaApi({
                                            nome: valores.nome,
                                            cpf: valores.cpf,
                                            telefone: valores.telefone,
                                        })
                                    );
                                }}
                            />
                        )
                        : undefined
                }
                deleteAction={
                    ehAdmin
                        ? (adotante) => (
                            <ConfirmDialog
                                title={`Excluir ${adotante.nome}?`}
                                triggerText="Excluir"
                                onConfirmar={async () => {
                                    setErroAcao(null);
                                    try {
                                        await excluir(adotante.id);
                                    } catch (e) {
                                        setErroAcao(mensagemDeErro(e));
                                    }
                                }}
                            />
                        )
                        : undefined
                }
            >
                {ehAdmin && (
                    <AdotanteFormModal
                        titulo="Novo adotante"
                        textoAbrir="Novo adotante"
                        comUsuarioId
                        onSalvar={async (valores) => {
                            setErroAcao(null);
                            await criar({
                                ...adotanteParaApi({
                                    nome: valores.nome,
                                    cpf: valores.cpf,
                                    telefone: valores.telefone,
                                }),
                                usuarioId: String(valores.usuarioId).trim(),
                            });
                        }}
                    />
                )}
            </DataTable>
        </div>
    );
}

export default function AdotantesPage() {
    return (
        <Suspense>
            <AdotantesLista />
        </Suspense>
    );
}