import styles from "./Tokenomics.module.css";

export default function Tokenomics() {
  return (
    <section id="tokenomics" className={styles.tokenomics}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Tokenomics</h2>
        <p className={styles.sectionSubtitle}>
          Transparent and sustainable token distribution designed for long-term
          growth
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Token Name</span>
            </div>
            <div className={styles.cardValue}>Trillionaire</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Ticker </span>
            </div>
            <div className={styles.cardValue}>$ELON</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Total Supply</span>
            </div>
            <div className={styles.cardValue}>1 Trillion</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Liquidity Pool</span>
            </div>
            <div className={styles.cardValue}>Burned</div>
            <div className={styles.cardBadge}>Locked</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Buy Tax</span>
            </div>
            <div className={styles.cardValue}>0%</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>Sell Tax</span>
            </div>
            <div className={styles.cardValue}>0%</div>
          </div>
        </div>
      </div>
    </section>
  );
}
