import { formatarStatusAnimal } from "@/lib/formatters";
import type { StatusAnimal } from "@/data/animal";

const cores: Record<StatusAnimal, string> = {
  DISPONIVEL: "bg-green-100 text-green-800",
  EM_PROCESSO: "bg-yellow-100 text-yellow-900",
  ADOTADO: "bg-blue-100 text-blue-900",
};

export default function BadgeStatusAnimal({ status }: { status: StatusAnimal }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${cores[status]}`}>
      {formatarStatusAnimal(status)}
    </span>
  );
}