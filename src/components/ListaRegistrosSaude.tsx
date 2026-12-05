"use client";

import { useState } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/ConfirmDialog";
import EstadoDaLista from "@/components/EstadoDaLista";
import FiltroPilulas from "@/components/FiltroPilulas";
import Paginacao from "@/components/Paginacao";
import RegistroSaudeFormModal from "@/components/RegistroSaudeFormModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRegistrosSaude } from "@/hooks/useRegistrosSaude";
import { excluirRegistroSaude } from "@/services/registros-saude";
import { mensagemDeErro } from "@/lib/erros";
import { formatarData, formatarTipoRegistro } from "@/lib/formatters";
import { opcoesTipoRegistro, type TipoRegistro } from "@/data/registro-saude";

const LIMITE = 6;

const filtroTipo = [{ valor: "", rotulo: "Todos" }, ...opcoesTipoRegistro];

export default function ListaRegistrosSaude() {
  const [pagina, setPagina] = useState(1);
  const [tipo, setTipo] = useState("");
  const [animalDigitado, setAnimalDigitado] = useState("");
  const [animalId, setAnimalId] = useState("");
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useRegistrosSaude({
    page: pagina,
    limit: LIMITE,
    tipo: tipo as TipoRegistro | "",
    animalId,
  });

  const totalPaginas = Math.max(1, Math.ceil((data?.total ?? 0) / LIMITE));

  function filtrarPorAnimal(e: React.FormEvent) {
    e.preventDefault();
    setAnimalId(animalDigitado.trim());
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
      <FiltroPilulas
        opcoes={filtroTipo}
        valorAtual={tipo}
        onMudar={(valor) => {
          setTipo(valor);
          setPagina(1);
        }}
      />

      <form onSubmit={filtrarPorAnimal} className="flex flex-wrap gap-2">
        <Input
          value={animalDigitado}
          onChange={(e) => setAnimalDigitado(e.target.value)}
          placeholder="ID do animal"
          className="w-72 rounded-full border-2 border-[#e5e7f0] px-4"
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
          vazio={!!data && data.registros.length === 0}
          mensagemVazio="Nenhum registro de saúde encontrado."
          onTentarDeNovo={() => refetch()}
        />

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
                  <td className="font-bold">{formatarTipoRegistro(registro.tipo)}</td>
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