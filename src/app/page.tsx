import { Price } from "@/ui/Price";
import styles from "./page.module.css";
import { Footer } from "@/ui/Footer";
import { Header } from "@/ui/Header";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <Price />
      </main>

      <Footer />
    </div>
  );
}
