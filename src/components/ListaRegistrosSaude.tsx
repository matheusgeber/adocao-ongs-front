"use client";

import { useState } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/ConfirmDialog";
import FilterBar, { type FiltroConfig } from "@/components/FilterBar";
import Paginacao from "@/components/Paginacao";
import RegistroSaudeFormModal from "@/components/RegistroSaudeFormModal";
import StatusBadge from "@/components/StatusBadge";
import { useRegistrosSaude } from "@/hooks/useRegistrosSaude";
import { excluirRegistroSaude } from "@/services/registros-saude/registros-saude";
import { mensagemDeErro } from "@/lib/erros";
import { formatarData } from "@/lib/formatters";
import { opcoesTipoRegistro, type TipoRegistro } from "@/data/registro-saude";

const LIMITE = 6;

const filtrosConfig: FiltroConfig[] = [
  { nome: "tipo", rotulo: "Tipo", tipo: "opcoes", opcoes: [{ valor: "", rotulo: "Todos" }, ...opcoesTipoRegistro] },
  { nome: "animalId", rotulo: "ID do animal", tipo: "texto" },
];

export default function ListaRegistrosSaude() {
  const [pagina, setPagina] = useState(1);
  const [filtros, setFiltros] = useState<Record<string, string>>({});
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useRegistrosSaude({
    page: pagina,
    limit: LIMITE,
    tipo: (filtros.tipo ?? "") as TipoRegistro | "",
    animalId: filtros.animalId?.trim() ?? "",
  });

  const totalPaginas = Math.max(1, Math.ceil((data?.total ?? 0) / LIMITE));

  function aplicarFiltros(valores: Record<string, string>) {
    setFiltros(valores);
    setPagina(1);
  }

  function limparFiltros() {
    setFiltros({});
    setPagina(1);
  }

  async function excluir(id: string) {
    setErroAcao(null);
    try {
      await excluirRegistroSaude(id);
      await refetch();
    } catch (erro) {
      setErroAcao(mensagemDeErro(erro));
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <FilterBar
        filtros={filtrosConfig}
        valores={filtros}
        onAplicar={aplicarFiltros}
        onLimpar={limparFiltros}
      />

      {erroAcao && (
        <p role="alert" className="rounded-2xl bg-red-100 p-3 font-bold text-red-800">
          {erroAcao}
        </p>
      )}

      <div className="rounded-3xl bg-white p-4 shadow">
        {isLoading && (
          <p className="py-6 text-center font-bold text-[#2b357d]">Carregando...</p>
        )}

        {isError && (
          <p role="alert" className="py-6 text-center font-bold text-red-800">
            {mensagemDeErro(error)}
          </p>
        )}

        {!isLoading && !isError && data && data.registros.length === 0 && (
          <p className="py-6 text-center text-[#2b357d]">Nenhum registro de saúde encontrado.</p>
        )}

        {data && data.registros.length > 0 && (
          <table className="w-full text-left text-sm text-[#2b357d]">
            <thead>
              <tr className="border-b text-xs text-gray-500">
                <th className="py-2">Data</th>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Animal</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {data.registros.map((registro) => (
                <tr key={registro.id} className="border-b last:border-0">
                  <td className="py-3">{formatarData(registro.data)}</td>
                  <td>
                    <StatusBadge status={registro.tipo} />
                  </td>
                  <td>{registro.descricao}</td>
                  <td>
                    <Link href={`/animais/${registro.animalId}`} className="font-bold underline">
                      Ver animal
                    </Link>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <RegistroSaudeFormModal registro={registro} aoSalvar={() => refetch()} />
                      <ConfirmDialog
                        title="Deletar registro de saúde"
                        onConfirmar={() => excluir(registro.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-4">
          <RegistroSaudeFormModal aoSalvar={() => refetch()} />
        </div>
      </div>

      <Paginacao
        pagina={pagina}
        totalPaginas={totalPaginas}
        total={data?.total ?? 0}
        onMudarPagina={setPagina}
      />
    </div>
  );
}