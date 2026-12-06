"use client";

import Link from "next/link";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import ConfirmDialog from "@/components/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { useOngs } from "@/hooks/useOngs";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { useEnvio } from "@/hooks/useEnvio";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import type { CriarOngPayload } from "@/services/ongs/ongs.service";
import { columns } from "./config/columns";
import { filtros, type FiltrosOngs } from "./config/filtros";
import { camposCriar, soDigitos } from "./config/campos";

export default function OngsPage() {
  const url = useFiltrosUrl<FiltrosOngs>(["nome", "cidade"]);
  const { data, isLoading, error, refetch, criar, excluir } = useOngs({
    page: url.pagina,
    limit: url.limite,
    nome: url.filtros.nome || undefined,
    cidade: url.filtros.cidade || undefined,
  });
  const cadastro = useEnvio();
  const exclusao = useEnvio();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>ONGs</h1>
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
        viewAction={(ong) => (
          <Button
            asChild
            variant="outline"
            className="rounded-full border-2 border-[#2b357d] font-bold text-[#2b357d]"
          >
            <Link href={`/ongs/${ong.id}`}>Visualizar</Link>
          </Button>
        )}
        deleteAction={(ong) =>
          ong.ativa && (
            <ConfirmDialog
              title={`Excluir a ONG ${ong.nome}?`}
              onConfirmar={async () => {
                // 409 quando a ONG tem animal em processo ou acompanhamento pendente
                await exclusao.enviar(() => excluir(ong.id));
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
        <FormModal title="Nova ONG" triggerText="Adicionar">
          {(setOpen) => (
            <FormBuilder
              campos={camposCriar}
              enviando={cadastro.enviando}
              erroApi={cadastro.erro}
              textoBotao="Cadastrar"
              onEnviar={async (valores) => {
                const payload = {
                  ...valores,
                  cnpj: soDigitos(valores.cnpj),
                  telefone: soDigitos(valores.telefone),
                } as CriarOngPayload;
                const ok = await cadastro.enviar(() => criar(payload));
                if (ok) setOpen(false);
              }}
            />
          )}
        </FormModal>
      </DataTable>
    </div>
  );
}
