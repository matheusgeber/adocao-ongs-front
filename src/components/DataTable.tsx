"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import FeedbackState from "@/components/FeedbackState";
import SearchInput from "@/components/SearchInput";
import Paginacao from "@/components/Paginacao";

export type Coluna<T> = {
  key: string;
  header: string;
  // quando o valor precisa de formatação (badge, data...), a coluna passa o render
  render?: (item: T) => React.ReactNode;
};

type Props<T> = {
  columns: Coluna<T>[];
  data: T[];
  children?: React.ReactNode;
  viewAction?: (item: T) => React.ReactNode;
  editAction?: (item: T) => React.ReactNode;
  deleteAction?: (item: T) => React.ReactNode;
  busca?: {
    valor: string;
    onBuscar: (texto: string) => void;
    placeholder?: string;
  };
  paginacao?: {
    pagina: number;
    totalPaginas: number;
    total: number;
    onMudarPagina: (pagina: number) => void;
  };
  carregando?: boolean;
  erro?: string | null;
  onTentarDeNovo?: () => void;
};

export default function DataTable<T extends { id: string }>({
  columns,
  data,
  children,
  viewAction,
  editAction,
  deleteAction,
  busca,
  paginacao,
  carregando,
  erro,
  onTentarDeNovo,
}: Props<T>) {
  const hasActions = viewAction || editAction || deleteAction;

  function conteudo() {
    if (carregando) return <FeedbackState tipo="carregando" />;
    if (erro) return <FeedbackState tipo="erro" mensagem={erro} onTentarDeNovo={onTentarDeNovo} />;
    if (data.length === 0) return <FeedbackState tipo="vazio" />;

    return (
      <Table>
        <TableHeader>
          <TableRow className="bg-[#2b357d] hover:bg-[#2b357d]">
            {columns.map((column) => (
              <TableHead key={column.key} className="p-4 font-bold text-white">
                {column.header}
              </TableHead>
            ))}
            {hasActions && <TableHead className="p-4 font-bold text-white">Ações</TableHead>}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id}>
              {columns.map((column) => (
                <TableCell key={column.key} className="p-4 text-[#2b357d]">
                  {column.render
                    ? column.render(item)
                    : String(item[column.key as keyof T] ?? "-")}
                </TableCell>
              ))}

              {hasActions && (
                <TableCell className="p-4">
                  <div className="flex gap-2">
                    {viewAction && viewAction(item)}
                    {editAction && editAction(item)}
                    {deleteAction && deleteAction(item)}
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  return (
    <section className="rounded-[20px] bg-white p-6 shadow-md">
      {(busca || children) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {busca && (
            <div className="w-full max-w-sm">
              <SearchInput
                valor={busca.valor}
                onBuscar={busca.onBuscar}
                placeholder={busca.placeholder}
              />
            </div>
          )}
          {children && <div className="flex gap-2">{children}</div>}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl">{conteudo()}</div>

      {paginacao && !carregando && !erro && data.length > 0 && (
        <Paginacao {...paginacao} />
      )}
    </section>
  );
}
