import styles from "./styles.module.scss";
import Image from "next/image";

export default function Price() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Price</h2>
      <p className={styles.description}>
        In this section you can explore our competitive pricing options,
        ensuring that you find a cleaning package that not only meets your needs
        but also fits your budget. We believe in transparency, so you`ll know
        exactly what you`re paying for and the exceptional value you receive
      </p>

      <div className={styles.buttonGroup}>
        <button>By subscription
          <span className={styles.buttonGroupDiscount}>-10%</span>
        </button>
        <p>One-time cleaning</p>
      </div>

      <div className={styles.card}>
        <div className={styles.cardArea}>
          <Image
            priority
            src="./chevronLeft.svg"
            alt="icon"
            width={16}
            height={16}
          />
            <p>1000 ft²</p>
        </div>

        <div className={styles.cardSquareWrapper}>
          <div className={styles.cardSquareContainer}>
            <Image
              priority
              src="./arrow.svg"
              alt="icon"
              width={16}
              height={16}
            />
          </div>
        </div>

        <div>
          <div className={styles.cardPrice}>
            <p>~ $650</p>
            <p>$1200</p>
          </div>

          <div className={styles.cardDuration}>
            <Image
              priority
              src="./clock.svg"
              alt="icon"
              width={24}
              height={24}
            />
            <p>~ 2 hours</p>
          </div>
        </div>
      </div>
    </section>
  );
}
