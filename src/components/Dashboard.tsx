import Link from "next/link";
import { lilita } from "@/lib/fontes";

export type CardResumo = {
  rotulo: string;
  total?: number;
  link: string;
};

type DashboardProps = {
  titulo: string;
  mensagem: string;
  acao?: React.ReactNode;
  cards: CardResumo[];
  tituloLista: string;
  // a lista de baixo (tabela, vazio ou erro) vem pronta da tela
  children: React.ReactNode;
};

export default function Dashboard({ titulo, mensagem, acao, cards, tituloLista, children }: DashboardProps) {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white p-6 shadow-md">
        <div>
          <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>{titulo}</h1>
          <p className="mt-1 text-[#2b357d]">{mensagem}</p>
        </div>
        {acao}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.rotulo} className="flex flex-col gap-2 rounded-[20px] bg-[#2b357d] p-5 text-white shadow-md">
            <span className={`${lilita.className} text-4xl`}>{card.total ?? "-"}</span>
            <span className="font-bold">{card.rotulo}</span>
            <Link href={card.link} className="mt-auto text-sm font-bold text-[#f5e50f] hover:underline">
              Ver lista
            </Link>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={`${lilita.className} text-2xl text-[#2b357d]`}>{tituloLista}</h2>
        {children}
      </section>
    </div>
  );
}
