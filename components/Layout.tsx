import Link from "next/link";
import styles from "../styles/Layout.module.css";

interface LayoutProps { children: React.ReactNode }

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Portal de Viagens</h1>
        <nav>
          <Link href="/">Home</Link> | <Link href="/destinos">Destinos</Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className={styles.footer}>
        &copy; 2026 Portal de Viagens | Feito com ❤️ por você
      </footer>
    </div>
  );
}