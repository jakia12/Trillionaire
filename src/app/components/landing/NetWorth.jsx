"use client";
import { useEffect, useState } from "react";
import styles from "./NetWorth.module.css";

export default function NetWorth() {
  const [billionaire, setBillionaire] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/billionaire");
        const data = await res.json();
        setBillionaire(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Helper to format "759600" into "$757.4B"
  const formatMoney = (value) => {
    if (!value) return "N/A";
    const billions = value / 1000;
    return `$${billions.toFixed(1)}B`;
  };

  if (loading) {
    return (
      <section id="home" className={styles.hero}>
        <div className={styles.loadingState}>
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  if (!billionaire) {
    return (
      <section id="home" className={styles.hero}>
        <div className={styles.errorState}>
          <p>Failed to load data.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroContainer}>
        {/* Headline */}
        <h1 className={styles.headline}>
          Elon Musk is closer to becoming the first trillionaire in history as
          he marks a significant milestone
        </h1>

        {/* Profile Card */}
        <div className={styles.profileCard}>
          {/* Left Side - Profile Info */}
          <div className={styles.leftSection}>
            <div className={styles.profileBadge}>
              <span className={styles.badgeIcon}>F</span>
              <span className={styles.badgeText}>PROFILE</span>
            </div>

            <h1 className={styles.name}>{billionaire.name}</h1>
            <p className={styles.title}>CEO, Tesla</p>

            <div className={styles.netWorthSection}>
              <div className={styles.netWorthLabel}>Real Time Net Worth</div>
              <div className={styles.netWorthValue}>
                {formatMoney(billionaire.worth)}
              </div>
              <div className={styles.netWorthChange}>
                <span className={styles.changeIcon}>▲</span>
                <span className={styles.changeAmount}>$0.4B (1.12%)</span>
                <span className={styles.changeDate}>
                  as of {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className={styles.infoRows}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Source</span>
                <span className={styles.infoValue}>{billionaire.source}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Country</span>
                <span className={styles.infoValue}>{billionaire.country}</span>
              </div>
            </div>
          </div>

          {/* Right Side - Photo */}
          <div className={styles.rightSection}>
            <img
              src="/logo.webp"
              alt={billionaire.name}
              className={styles.profilePhoto}
            />
          </div>
        </div>

        {/* Bottom Image */}
        <div className={styles.bottomImage}>
          <img
            src="/who.jpg"
            alt="Additional content"
            className={styles.bottomImagePhoto}
          />
        </div>
      </div>
    </section>
  );
}
