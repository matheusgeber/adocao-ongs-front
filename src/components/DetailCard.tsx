import { lilita } from "@/lib/fontes";

type Campo = {
  rotulo: string;
  valor: React.ReactNode;
};

type Props = {
  titulo: string;
  campos: Campo[];
  status?: React.ReactNode;
  acoes?: React.ReactNode;
};

export default function DetailCard({ titulo, campos, status, acoes }: Props) {
  return (
    <section className="rounded-[20px] bg-white p-8 shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>
              {titulo}
            </h1>
            {status}
          </div>
          <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
        </div>

        {acoes && <div className="flex gap-2">{acoes}</div>}
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {campos.map((campo) => (
          <div key={campo.rotulo} className="rounded-2xl bg-[#2b357d] px-4 py-3">
            <dt className="text-xs font-semibold text-[#c9cef5]">
              {campo.rotulo}
            </dt>
            <dd className={`${lilita.className} text-xl text-[#f5e50f]`}>
              {campo.valor}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
