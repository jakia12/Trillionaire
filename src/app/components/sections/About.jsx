import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>About Trillionaire</h2>
        <p className={styles.sectionSubtitle}>
          Building the future of decentralized finance with innovation and
          vision
        </p>

        <div className={styles.content}>
          <div className={styles.mainContent}>
            <p className={styles.paragraph}>
              <strong>Trillionaire ($TRILLION)</strong> represents a new era in
              cryptocurrency, inspired by the world's most innovative
              entrepreneur. Our mission is to create a robust, community-driven
              ecosystem that empowers investors and believers in the future of
              decentralized finance.
            </p>
            <p className={styles.paragraph}>
              From revolutionizing space exploration to transforming social
              media with X (formerly Twitter), the vision behind Trillionaire
              embodies the same spirit of innovation and disruption. We're
              building more than just a token—we're creating a movement.
            </p>
            <p className={styles.paragraph}>
              Join thousands of holders who believe in the potential of
              cryptocurrency to reshape the financial landscape. With
              transparent tokenomics, a dedicated team, and a clear roadmap,
              Trillionaire is positioned for long-term success.
            </p>
          </div>

          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureNumber}>01</div>
              <h3 className={styles.featureTitle}> Fair Launch</h3>
              <p className={styles.featureText}>
                Stealth launch with 100% supply sent to uniswap
              </p>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureNumber}>02</div>
              <h3 className={styles.featureTitle}>Community Driven</h3>
              <p className={styles.featureText}>
                Built by the community, for the community. Every holder has a
                voice in our ecosystem.
              </p>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureNumber}>03</div>
              <h3 className={styles.featureTitle}> Believe</h3>
              <p className={styles.featureText}>
                Every billion dollar meme started with 1 thing, belief.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
