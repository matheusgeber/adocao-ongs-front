import DetalheAbrigo from "@/components/DetalheAbrigo";

type Props = { params: Promise<{ id: string }> };

export default async function AbrigoPage({ params }: Props) {
  const { id } = await params;

  return <DetalheAbrigo id={id} />;
}