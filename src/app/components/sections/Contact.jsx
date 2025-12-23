import styles from "./Contact.module.css";

export default function Contact() {
  const socialLinks = [
    { name: "Telegram", url: "https://t.me/trillionaire", icon: "📱" },
    { name: "X (Twitter)", url: "https://twitter.com/trillionaire", icon: "𝕏" },
    { name: "Dexscreener", url: "https://dexscreener.com", icon: "📊" },
    { name: "Dextools", url: "https://dextools.io", icon: "🛠️" },
    { name: "Swap", url: "#", icon: "🔄" },
  ];

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Join Our Community</h2>
        <p className={styles.sectionSubtitle}>
          Connect with us across multiple platforms and stay updated on the latest developments
        </p>

        <div className={styles.grid}>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkCard}
            >
              <div className={styles.linkIcon}>{link.icon}</div>
              <div className={styles.linkName}>{link.name}</div>
              <div className={styles.linkArrow}>→</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
