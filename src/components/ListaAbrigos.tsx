"use client";

import { useState } from "react";
import Link from "next/link";
import AbrigoFormModal from "@/components/AbrigoFormModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import EstadoDaLista from "@/components/EstadoDaLista";
import Paginacao from "@/components/Paginacao";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAbrigos } from "@/hooks/useAbrigos";
import { excluirAbrigo } from "@/services/abrigos";
import { mensagemDeErro } from "@/lib/erros";

const LIMITE = 6;

export default function ListaAbrigos() {
  const [pagina, setPagina] = useState(1);
  const [cidadeDigitada, setCidadeDigitada] = useState("");
  const [ongDigitada, setOngDigitada] = useState("");
  const [cidade, setCidade] = useState("");
  const [ongId, setOngId] = useState("");
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useAbrigos({
    page: pagina,
    limit: LIMITE,
    cidade,
    ongId,
  });

  const totalPaginas = Math.max(1, Math.ceil((data?.total ?? 0) / LIMITE));

  function filtrar(e: React.FormEvent) {
    e.preventDefault();
    setCidade(cidadeDigitada.trim());
    setOngId(ongDigitada.trim());
    setPagina(1);
  }

  async function excluir(id: string) {
    setErroAcao(null);
    try {
      await excluirAbrigo(id);
      await refetch();
    } catch (erro) {
      setErroAcao(mensagemDeErro(erro));
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={filtrar} className="flex flex-wrap gap-2">
        <Input
          value={cidadeDigitada}
          onChange={(e) => setCidadeDigitada(e.target.value)}
          placeholder="Filtrar por cidade"
          className="w-56 rounded-full border-2 border-[#e5e7f0] px-4"
        />
        <Input
          value={ongDigitada}
          onChange={(e) => setOngDigitada(e.target.value)}
          placeholder="ID da ONG"
          className="w-56 rounded-full border-2 border-[#e5e7f0] px-4"
        />
        <Button type="submit">Filtrar</Button>
      </form>

      {erroAcao && (
        <p role="alert" className="rounded-2xl bg-red-100 p-3 font-bold text-red-800">
          {erroAcao}
        </p>
      )}

      <div className="rounded-3xl bg-white p-4 shadow">
        <EstadoDaLista
          carregando={isLoading}
          erro={isError ? mensagemDeErro(error) : null}
          vazio={!!data && data.abrigos.length === 0}
          mensagemVazio="Nenhum abrigo encontrado. Mude os filtros ou cadastre um abrigo."
          onTentarDeNovo={() => refetch()}
        />

        {data && data.abrigos.length > 0 && (
          <table className="w-full text-left text-sm text-[#2b357d]">
            <thead>
              <tr className="border-b text-xs text-gray-500">
                <th className="py-2">Nome</th>
                <th>Cidade</th>
                <th>Capacidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {data.abrigos.map((abrigo) => (
                <tr key={abrigo.id} className="border-b last:border-0">
                  <td className="py-3 font-bold">{abrigo.nome}</td>
                  <td>{abrigo.cidade}</td>
                  <td>{abrigo.capacidade}</td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/abrigos/${abrigo.id}`}
                        className="rounded-full border-2 border-[#2b357d] px-3 py-1 text-sm font-bold"
                      >
                        Visualizar
                      </Link>
                      <AbrigoFormModal abrigo={abrigo} aoSalvar={() => refetch()} />
                      <ConfirmDialog
                        title={`Deletar abrigo: ${abrigo.nome}`}
                        onConfirmar={() => excluir(abrigo.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-4">
          <AbrigoFormModal aoSalvar={() => refetch()} />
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