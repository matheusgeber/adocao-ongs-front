"use client";

import ConfirmDialog from "@/components/ConfirmDialog";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import { useAuth } from "@/contexts/AuthContext";
import {
  opcoesTipoAcompanhamento,
  type FiltrosAcompanhamento,
  type TipoAcompanhamento,
  type ValoresAcompanhamento,
} from "@/data/acompanhamento";
import { useAcompanhamentos } from "@/hooks/useAcompanhamentos";
import { useAdocoes } from "@/hooks/useAdocoes";
import { useEnvio } from "@/hooks/useEnvio";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./config/columns";
import { filtros } from "./config/filtros";

export default function AcompanhamentosPage() {
  const { usuario } = useAuth();
  const url = useFiltrosUrl<FiltrosAcompanhamento>(["status", "atrasado"]);
  const { data, isLoading, error, refetch, criar, registrar, excluir } = useAcompanhamentos({
    page: url.pagina,
    limit: url.limite,
    ...url.filtros,
  });
  const registro = useEnvio();
  const exclusao = useEnvio();

  // na API só a ONG e o voluntário registram, e só o ADMIN exclui
  const podeRegistrar = usuario?.perfil === "ONG" || usuario?.perfil === "VOLUNTARIO";
  const podeExcluir = usuario?.perfil === "ADMIN";

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Acompanhamentos</h1>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
      </div>

      <FilterBar
        filtros={filtros}
        valores={url.filtros}
        onAplicar={url.aplicarFiltros}
        onLimpar={url.limparFiltros}
      />

      {exclusao.erro && (
        <p role="alert" className="rounded-2xl bg-[#fde4e1] px-4 py-3 text-sm font-bold text-[#b42318]">
          {exclusao.erro}
        </p>
      )}

      <DataTable
        columns={columns}
        data={data?.itens ?? []}
        carregando={isLoading}
        erro={error ? mensagemDeErro(error) : null}
        onTentarDeNovo={() => refetch()}
        editAction={(item) =>
          podeRegistrar &&
          item.status !== "REALIZADO" && (
            <FormModal title="Registrar acompanhamento" triggerText="Registrar" triggerVariant="outline">
              {(setOpen) => (
                <FormBuilder
                  campos={[
                    {
                      nome: "observacao",
                      rotulo: `Como está ${item.adocao.animal.nome}?`,
                      tipo: "texto",
                      regras: { required: "Conte como está o animal" },
                    },
                  ]}
                  enviando={registro.enviando}
                  erroApi={registro.erro}
                  textoBotao="Registrar"
                  onEnviar={async (valores) => {
                    const ok = await registro.enviar(() => registrar(item.id, valores.observacao));
                    if (ok) setOpen(false);
                  }}
                />
              )}
            </FormModal>
          )
        }
        deleteAction={(item) =>
          podeExcluir && (
            <ConfirmDialog
              title={`Excluir o acompanhamento de ${item.adocao.animal.nome}?`}
              triggerText="Excluir"
              onConfirmar={async () => {
                await exclusao.enviar(() => excluir(item.id));
              }}
            />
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
        {usuario?.perfil === "ONG" && <NovoAcompanhamento onCriar={criar} />}
      </DataTable>
    </div>
  );
}

// separado porque só a ONG pode listar adoções para escolher (o hook só roda para ela)
type NovoProps = {
  onCriar: (valores: ValoresAcompanhamento) => Promise<void>;
};

function NovoAcompanhamento({ onCriar }: NovoProps) {
  const { data } = useAdocoes({ status: "CONCLUIDA", limit: 100 });
  const envio = useEnvio();

  const opcoes = (data?.itens ?? []).map((adocao) => ({
    valor: adocao.id,
    rotulo: `${adocao.animal.nome} - ${adocao.adotante.nome}`,
  }));

  return (
    <FormModal title="Novo acompanhamento" triggerText="Novo acompanhamento">
      {(setOpen) => (
        <FormBuilder
          campos={[
            {
              nome: "adocaoId",
              rotulo: "Adoção concluída",
              tipo: "radio",
              opcoes,
              regras: { required: "Escolha a adoção" },
            },
            {
              nome: "tipo",
              rotulo: "Tipo",
              tipo: "radio",
              opcoes: opcoesTipoAcompanhamento,
              regras: { required: "Escolha o tipo" },
            },
            { nome: "observacao", rotulo: "Observação (opcional)", tipo: "texto" },
          ]}
          enviando={envio.enviando}
          // 409 se a adoção já tem esse tipo de acompanhamento
          erroApi={envio.erro}
          textoBotao="Criar"
          onEnviar={async (valores) => {
            const ok = await envio.enviar(() =>
              onCriar({
                adocaoId: valores.adocaoId,
                tipo: valores.tipo as TipoAcompanhamento,
                observacao: valores.observacao ?? "",
              })
            );
            if (ok) setOpen(false);
          }}
        />
      )}
    </FormModal>
  );
}
