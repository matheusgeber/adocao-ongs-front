"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AnimalFormModal from "@/components/AnimalFormModal";
import BadgeStatusAnimal from "@/components/BadgeStatusAnimal";
import ConfirmDialog from "@/components/ConfirmDialog";
import EstadoDaLista from "@/components/EstadoDaLista";
import RegistroSaudeFormModal from "@/components/RegistroSaudeFormModal";
import TransferirAnimalModal from "@/components/TransferirAnimalModal";
import { useAnimal } from "@/hooks/useAnimais";
import { useRegistrosSaude } from "@/hooks/useRegistrosSaude";
import { excluirAnimal } from "@/services/animais";
import { mensagemDeErro } from "@/lib/erros";
import { formatarData, formatarEspecie, formatarPorte, formatarTipoRegistro } from "@/lib/formatters";

export default function DetalheAnimal({ id }: { id: string }) {
  const router = useRouter();
  const [erroAcao, setErroAcao] = useState<string | null>(null);

  const animalQuery = useAnimal(id);
  const registrosQuery = useRegistrosSaude({ animalId: id, limit: 50 });
  const animal = animalQuery.data;

  async function excluir() {
    setErroAcao(null);
    try {
      await excluirAnimal(id);
      router.push("/animais");
    } catch (erro) {
      setErroAcao(mensagemDeErro(erro));
    }
  }

  if (!animal) {
    return (
      <EstadoDaLista
        carregando={animalQuery.isLoading}
        erro={animalQuery.isError ? mensagemDeErro(animalQuery.error) : null}
        vazio={false}
        mensagemVazio=""
        onTentarDeNovo={() => animalQuery.refetch()}
      />
    );
  }

  const informacoes = [
    { rotulo: "Espécie", valor: formatarEspecie(animal.especie) },
    { rotulo: "Porte", valor: formatarPorte(animal.porte) },
    { rotulo: "Idade", valor: `${animal.idadeMeses} meses` },
    { rotulo: "Castrado", valor: animal.castrado ? "Sim" : "Não" },
    { rotulo: "Abrigo", valor: animal.abrigo?.nome ?? "Sem abrigo" },
  ];

  const registros = registrosQuery.data?.registros ?? [];

  return (
    <div className="flex flex-col gap-4">
      <Link href="/animais" className="font-bold text-[#2b357d] underline">
        Voltar para a lista
      </Link>

      {erroAcao && (
        <p role="alert" className="rounded-2xl bg-red-100 p-3 font-bold text-red-800">
          {erroAcao}
        </p>
      )}

      <div className="rounded-3xl bg-white p-6 shadow">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-['Lilita_One'] text-4xl text-[#2b357d]">{animal.nome}</h1>
              <BadgeStatusAnimal status={animal.status} />
            </div>
            <div className="mt-1 h-1 w-10 rounded-full bg-[#f5e50f]" />
          </div>

          <div className="flex flex-wrap gap-2">
            <AnimalFormModal animal={animal} aoSalvar={() => animalQuery.refetch()} />
            <TransferirAnimalModal animal={animal} aoSalvar={() => animalQuery.refetch()} />
            <ConfirmDialog title={`Deletar animal: ${animal.nome}`} onConfirmar={excluir} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
          {informacoes.map((info) => (
            <div key={info.rotulo} className="rounded-2xl bg-[#2b357d] p-4 text-white">
              <p className="text-xs">{info.rotulo}</p>
              <p className="font-['Lilita_One'] text-xl text-[#f5e50f]">{info.valor}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-['Lilita_One'] text-2xl text-[#2b357d]">Registros de saúde</h2>
        <div className="mb-3 mt-1 h-1 w-8 rounded-full bg-[#f5e50f]" />

        <div className="rounded-3xl bg-white p-4 shadow">
          <EstadoDaLista
            carregando={registrosQuery.isLoading}
            erro={registrosQuery.isError ? mensagemDeErro(registrosQuery.error) : null}
            vazio={!!registrosQuery.data && registros.length === 0}
            mensagemVazio="Este animal ainda não tem registros de saúde."
            onTentarDeNovo={() => registrosQuery.refetch()}
          />

          {registros.length > 0 && (
            <table className="w-full text-left text-sm text-[#2b357d]">
              <thead>
                <tr className="border-b text-xs text-gray-500">
                  <th className="py-2">Data</th>
                  <th>Tipo</th>
                  <th>Descrição</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((registro) => (
                  <tr key={registro.id} className="border-b last:border-0">
                    <td className="py-3">{formatarData(registro.data)}</td>
                    <td className="font-bold">{formatarTipoRegistro(registro.tipo)}</td>
                    <td>{registro.descricao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="mt-4">
            <RegistroSaudeFormModal animalId={id} aoSalvar={() => registrosQuery.refetch()} />
          </div>
        </div>
      </div>
    </div>
  );
}