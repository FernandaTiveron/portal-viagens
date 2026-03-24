import Layout from "../components/Layout";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <Layout>
      <h2>Bem-vindo ao Portal de Viagens</h2>
      <p>Explore destinos incríveis ao redor do mundo com dicas, imagens e informações completas.</p>
      <Link href="/destinos" className={styles.botao}>Ver Destinos</Link>
    </Layout>
  );
}