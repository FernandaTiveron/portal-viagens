import Layout from "../components/Layout";
import CardDestino from "../components/CardDestino";
import { destinos } from "../data/destinos";
import styles from "../styles/Destinos.module.css";

export default function Destinos() {
  return (
    <Layout>
      <h2>Destinos Turísticos</h2>
      <div className={styles.grid}>
        {destinos.map(destino => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </Layout>
  );
}