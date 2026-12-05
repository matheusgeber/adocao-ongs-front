"use client";

import { useState } from "react";
import Link from "next/link";
import AnimalFormModal from "@/components/AnimalFormModal";
import BadgeStatusAnimal from "@/components/BadgeStatusAnimal";
import ConfirmDialog from "@/components/ConfirmDialog";
import EstadoDaLista from "@/components/EstadoDaLista";
import FiltroPilulas from "@/components/FiltroPilulas";
import Paginacao from "@/components/Paginacao";
import { useAnimais } from "@/hooks/useAnimais";
import { excluirAnimal } from "@/services/animais";
import { mensagemDeErro } from "@/lib/erros";
import { formatarEspecie, formatarPorte } from "@/lib/formatters";
import { opcoesEspecie, opcoesPorte, opcoesStatus, type Porte, type StatusAnimal } from "@/data/animal";

const LIMITE = 6;

const filtroEspecie = [{ valor: "", rotulo: "Todas" }, ...opcoesEspecie];
const filtroPorte = [{ valor: "", rotulo: "Todos" }, ...opcoesPorte];
const filtroStatus = [{ valor: "", rotulo: "Todos" }, ...opcoesStatus];

export default function ListaAnimais() {
  const [pagina, setPagina] = useState(1);
  const [especie, setEspecie] = useState("");
  const [porte, setPorte] = useState("");
  const [status, setStatus] = useState("");
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useAnimais({
    page: pagina,
    limit: LIMITE,
    especie,
    porte: porte as Porte | "",
    status: status as StatusAnimal | "",
  });

  const totalPaginas = Math.max(1, Math.ceil((data?.total ?? 0) / LIMITE));

  function mudarFiltro(setar: (valor: string) => void, valor: string) {
    setar(valor);
    setPagina(1);
  }

  async function excluir(id: string) {
    setErroAcao(null);
    try {
      await excluirAnimal(id);
      await refetch();
    } catch (erro) {
      setErroAcao(mensagemDeErro(erro));
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <FiltroPilulas opcoes={filtroEspecie} valorAtual={especie} onMudar={(v) => mudarFiltro(setEspecie, v)} />
        <FiltroPilulas opcoes={filtroPorte} valorAtual={porte} onMudar={(v) => mudarFiltro(setPorte, v)} />
        <FiltroPilulas opcoes={filtroStatus} valorAtual={status} onMudar={(v) => mudarFiltro(setStatus, v)} />
      </div>

      {erroAcao && (
        <p role="alert" className="rounded-2xl bg-red-100 p-3 font-bold text-red-800">
          {erroAcao}
        </p>
      )}

      <div className="rounded-3xl bg-white p-4 shadow">
        <EstadoDaLista
          carregando={isLoading}
          erro={isError ? mensagemDeErro(error) : null}
          vazio={!!data && data.animais.length === 0}
          mensagemVazio="Nenhum animal encontrado. Mude os filtros ou cadastre um animal."
          onTentarDeNovo={() => refetch()}
        />

        {data && data.animais.length > 0 && (
          <table className="w-full text-left text-sm text-[#2b357d]">
            <thead>
              <tr className="border-b text-xs text-gray-500">
                <th className="py-2">Nome</th>
                <th>Espécie</th>
                <th>Porte</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {data.animais.map((animal) => (
                <tr key={animal.id} className="border-b last:border-0">
                  <td className="py-3 font-bold">{animal.nome}</td>
                  <td>{formatarEspecie(animal.especie)}</td>
                  <td>{formatarPorte(animal.porte)}</td>
                  <td>
                    <BadgeStatusAnimal status={animal.status} />
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/animais/${animal.id}`}
                        className="rounded-full border-2 border-[#2b357d] px-3 py-1 text-sm font-bold"
                      >
                        Visualizar
                      </Link>
                      <AnimalFormModal animal={animal} aoSalvar={() => refetch()} />
                      <ConfirmDialog
                        title={`Deletar animal: ${animal.nome}`}
                        onConfirmar={() => excluir(animal.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-4">
          <AnimalFormModal aoSalvar={() => refetch()} />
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