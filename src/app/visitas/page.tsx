"use client";

import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import { useAuth } from "@/contexts/AuthContext";
import type { FiltrosVisita, ValoresVisita } from "@/data/visita";
import { useAdocoes } from "@/hooks/useAdocoes";
import { useEnvio } from "@/hooks/useEnvio";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { useVisitas } from "@/hooks/useVisitas";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./config/columns";
import { filtros } from "./config/filtros";

export default function VisitasPage() {
  const { usuario } = useAuth();
  const url = useFiltrosUrl<FiltrosVisita>(["status", "data"]);
  const { data, isLoading, error, refetch, agendar, realizar } = useVisitas({
    page: url.pagina,
    limit: url.limite,
    ...url.filtros,
  });
  const realizacao = useEnvio();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Visitas</h1>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
      </div>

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
        // só o voluntário registra como foi a visita, e só se ainda estiver agendada
        editAction={(visita) =>
          usuario?.perfil === "VOLUNTARIO" &&
          visita.status === "AGENDADA" && (
            <FormModal title="Realizar visita" triggerText="Realizar" triggerVariant="outline">
              {(setOpen) => (
                <FormBuilder
                  campos={[
                    {
                      nome: "observacao",
                      rotulo: "Como foi a visita?",
                      tipo: "texto",
                      regras: { required: "Conte como foi a visita" },
                    },
                  ]}
                  enviando={realizacao.enviando}
                  erroApi={realizacao.erro}
                  textoBotao="Registrar"
                  onEnviar={async (valores) => {
                    const ok = await realizacao.enviar(() =>
                      realizar(visita.id, valores.observacao)
                    );
                    if (ok) setOpen(false);
                  }}
                />
              )}
            </FormModal>
          )
        }
        paginacao={
          data && {
            pagina: data.pagina,
            totalPaginas: data.totalPaginas,
            total: data.total,
            onMudarPagina: url.mudarPagina,
          }
        }
      >
        {usuario?.perfil === "ONG" && <AgendarVisita onAgendar={agendar} />}
      </DataTable>
    </div>
  );
}

// separado porque só a ONG pode listar adoções para escolher (o hook só roda para ela)
type AgendarProps = {
  onAgendar: (valores: ValoresVisita) => Promise<void>;
};

function AgendarVisita({ onAgendar }: AgendarProps) {
  const { data } = useAdocoes({ status: "EM_ANALISE", limit: 100 });
  const envio = useEnvio();

  const opcoes = (data?.itens ?? []).map((adocao) => ({
    valor: adocao.id,
    rotulo: `${adocao.animal.nome} - ${adocao.adotante.nome}`,
  }));

  return (
    <FormModal title="Agendar visita" triggerText="Agendar visita">
      {(setOpen) => (
        <FormBuilder
          campos={[
            {
              nome: "adocaoId",
              rotulo: "Adoção em análise",
              tipo: "radio",
              opcoes,
              regras: { required: "Escolha a adoção" },
            },
            {
              nome: "voluntarioId",
              rotulo: "ID do voluntário",
              tipo: "texto",
              // a API não deixa a ONG listar usuários, então o ID é digitado
              placeholder: "ID do voluntário da sua ONG",
              regras: { required: "Informe o voluntário" },
            },
            {
              nome: "dataAgendada",
              rotulo: "Data e hora",
              tipo: "dataHora",
              regras: { required: "Escolha a data" },
            },
          ]}
          enviando={envio.enviando}
          erroApi={envio.erro}
          textoBotao="Agendar"
          onEnviar={async (valores) => {
            const ok = await envio.enviar(() =>
              onAgendar({
                adocaoId: valores.adocaoId,
                voluntarioId: valores.voluntarioId,
                dataAgendada: valores.dataAgendada,
              })
            );
            if (ok) setOpen(false);
          }}
        />
      )}
    </FormModal>
  );
}
