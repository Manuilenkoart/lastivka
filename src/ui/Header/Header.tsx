import styles from "./styles.module.scss";
import Image from "next/image";

export default function Header() {
  return (
    <header className={styles.header}>
      <Image src="/logo.png" width={150} height={150} alt="Logo" />
    </header>
  );
}
