"use client";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src="/logo.webp" alt="Trillionaire" className={styles.logoImage} />
          <span className={styles.logoText}>TRILLIONAIRE</span>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <button onClick={() => scrollToSection("home")} className={styles.navLink}>
            Home
          </button>
          <button onClick={() => scrollToSection("about")} className={styles.navLink}>
            About
          </button>
          <button onClick={() => scrollToSection("tokenomics")} className={styles.navLink}>
            Tokenomics
          </button>
          <button onClick={() => scrollToSection("roadmap")} className={styles.navLink}>
            Roadmap
          </button>
          <button onClick={() => scrollToSection("contact")} className={styles.navLink}>
            Contact
          </button>
        </nav>

        <a
          href="https://dexscreener.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.dexButton}
        >
          Dexscreener
        </a>

        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.open : ""}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <button onClick={() => scrollToSection("home")} className={styles.mobileNavLink}>
          Home
        </button>
        <button onClick={() => scrollToSection("about")} className={styles.mobileNavLink}>
          About
        </button>
        <button onClick={() => scrollToSection("tokenomics")} className={styles.mobileNavLink}>
          Tokenomics
        </button>
        <button onClick={() => scrollToSection("roadmap")} className={styles.mobileNavLink}>
          Roadmap
        </button>
        <button onClick={() => scrollToSection("contact")} className={styles.mobileNavLink}>
          Contact
        </button>
        <a
          href="https://dexscreener.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileDexButton}
        >
          Dexscreener
        </a>
      </div>
    </header>
  );
}
