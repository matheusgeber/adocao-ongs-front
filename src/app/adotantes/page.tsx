"use client";

import { Suspense } from "react";
import DataTable from "@/components/DataTable";
import FilterBar, { type FiltroConfig } from "@/components/FilterBar";
import { filtrosAdotanteParaApi, opcoesBloqueadoAdotante } from "@/data/adotante";
import type { FiltrosAdotante } from "@/data/adotante";
import { useAdotantes } from "@/hooks/useAdotantes";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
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

    const { data, isLoading, error, refetch } = useAdotantes(
        filtrosAdotanteParaApi({ page: pagina, limit: limite, ...filtros })
    );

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
            />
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