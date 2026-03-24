import Link from "next/link";
import styles from "../styles/CardDestino.module.css";
import { Destino } from "../data/destinos";

interface CardDestinoProps { destino: Destino }

export default function CardDestino({ destino }: CardDestinoProps) {
  return (
    <div className={styles.card}>
      <img src={destino.imagem} alt={destino.nome} className={styles.imagem} />
      <h3>{destino.nome}</h3>
      <p>{destino.descricao.substring(0, 50)}...</p>
      <Link href={`/destinos/${destino.id}`} className={styles.botao}>Ver detalhes</Link>
    </div>
  );
}