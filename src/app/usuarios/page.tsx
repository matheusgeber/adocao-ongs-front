"use client";

import { useState } from "react";
import DataTable from "@/components/DataTable";
import { useUsuarios } from "@/hooks/useUsuarios";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./config/columns";

export default function UsuariosPage() {
  const [pagina, setPagina] = useState(1);
  const { data, isLoading, error, refetch } = useUsuarios({ page: pagina, limit: 10 });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Usuários</h1>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
      </div>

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
            onMudarPagina: setPagina,
          }
        }
      />
    </div>
  );
}
