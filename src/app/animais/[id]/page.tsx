import DetalheAnimal from "@/components/DetalheAnimal";

type Props = { params: Promise<{ id: string }> };

export default async function AnimalPage({ params }: Props) {
  const { id } = await params;

  return <DetalheAnimal id={id} />;
}