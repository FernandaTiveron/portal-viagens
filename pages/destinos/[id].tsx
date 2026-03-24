import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { destinos, Destino } from "../../data/destinos";

export default function DestinoDetalhes() {
  const router = useRouter();
  const { id } = router.query;
  const destino: Destino | undefined = destinos.find(d => d.id === Number(id));

  if (!destino) return <Layout><p>Destino não encontrado.</p></Layout>;

  return (
    <Layout>
      <h2>{destino.nome}</h2>
      <img src={destino.imagem} alt={destino.nome} style={{ width:"100%", maxHeight:"400px", objectFit:"cover", marginBottom:"20px" }} />
      <p>{destino.descricao}</p>
    </Layout>
  );
}