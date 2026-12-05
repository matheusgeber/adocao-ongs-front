"use client";

import Link from "next/link";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import FeedbackState from "@/components/FeedbackState";
import { useAuth } from "@/contexts/AuthContext";
import type { FiltrosAdocao } from "@/data/adocao";
import { useAdocoes } from "@/hooks/useAdocoes";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./config/columns";
import { filtros } from "./config/filtros";

export default function AdocoesPage() {
  const { usuario } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Adoções</h1>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
      </div>

      {/* a API não deixa o ADOTANTE listar adoções (403) */}
      {usuario?.perfil === "ADOTANTE" ? (
        <FeedbackState
          tipo="vazio"
          titulo="Suas adoções"
          mensagem="Acompanhe suas solicitações pela tela de Visitas."
        />
      ) : (
        <ListaAdocoes />
      )}
    </div>
  );
}

function ListaAdocoes() {
  const url = useFiltrosUrl<FiltrosAdocao>(["status", "animalId", "adotanteId"]);
  const { data, isLoading, error, refetch } = useAdocoes({
    page: url.pagina,
    limit: url.limite,
    ...url.filtros,
  });

  return (
    <>
      <FilterBar
        filtros={filtros}
        valores={url.filtros}
        onAplicar={url.aplicarFiltros}
        onLimpar={url.limparFiltros}
      />

      <DataTable
        columns={columns}
        data={data?.itens ?? []}
        carregando={isLoading}
        erro={error ? mensagemDeErro(error) : null}
        onTentarDeNovo={() => refetch()}
        viewAction={(adocao) => (
          <Button
            asChild
            variant="outline"
            className="rounded-full border-2 border-[#2b357d] font-bold text-[#2b357d]"
          >
            <Link href={`/adocoes/${adocao.id}`}>Visualizar</Link>
          </Button>
        )}
        paginacao={
          data && {
            pagina: data.pagina,
            totalPaginas: data.totalPaginas,
            total: data.total,
            onMudarPagina: url.mudarPagina,
          }
        }
      />
    </>
  );
}
