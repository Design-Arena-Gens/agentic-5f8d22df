"use client";

import styles from "./page.module.css";

const stats = [
  {
    label: "Facture d'électricité",
    before: "15 000 DZD / mois",
    after: "9 000 DZD / mois",
    highlight: "-40 %"
  },
  {
    label: "Bruit extérieur",
    before: "70 % gênant",
    after: "10 % perceptible",
    highlight: "Isolation 90 %"
  },
  {
    label: "Poussière",
    before: "Quotidienne",
    after: "Protection totale",
    highlight: "0 infiltration"
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroBadge}>Transformation Habitat</div>
        <h1 className={styles.title}>
          Fenêtre aluminium moderne&nbsp;: un changement visible dès le premier
          jour.
        </h1>
        <p className={styles.subtitle}>
          Remplacez une vieille fenêtre par une solution aluminium haut de gamme
          et profitez d&apos;une ambiance lumineuse, silencieuse et économe.
        </p>
      </section>

      <section className={styles.comparison}>
        <article className={styles.card}>
          <header className={styles.cardHeader}>
            <span className={styles.stateBadge}>Avant</span>
            <h2>Fenêtre vieillissante</h2>
          </header>
          <ul className={styles.list}>
            <li>Facture électricité 15 000 DZD / mois</li>
            <li>70 % de nuisances sonores provenant de l&apos;extérieur</li>
            <li>Poussière quotidienne et entretien constant</li>
            <li>Ambiance terne qui assombrit l&apos;intérieur</li>
          </ul>
        </article>
        <article className={`${styles.card} ${styles.cardAfter}`}>
          <header className={styles.cardHeader}>
            <span className={`${styles.stateBadge} ${styles.stateBadgeAfter}`}>
              Après
            </span>
            <h2>Fenêtre aluminium moderne</h2>
          </header>
          <ul className={styles.list}>
            <li>Jusqu&apos;à 40 % d&apos;économies d&apos;énergie</li>
            <li>Isolation acoustique premium (90 % de nuisances supprimées)</li>
            <li>Protection totale contre la poussière et l&apos;humidité</li>
            <li>Intérieur lumineux, propre et valorisé</li>
          </ul>
        </article>
      </section>

      <section className={styles.infographic}>
        <div className={styles.infographicHeader}>
          <h3>Impact immédiat sur votre confort</h3>
          <p>
            Un changement d&apos;apparence, mais surtout des performances
            mesurables au quotidien.
          </p>
        </div>
        <div className={styles.infographicGrid}>
          {stats.map(({ label, before, after, highlight }) => (
            <div key={label} className={styles.infographicCard}>
              <div className={styles.infographicLabel}>{label}</div>
              <div className={styles.infographicValues}>
                <div>
                  <span className={styles.infographicCaption}>Avant</span>
                  <strong>{before}</strong>
                </div>
                <div>
                  <span className={styles.infographicCaption}>Après</span>
                  <strong>{after}</strong>
                </div>
              </div>
              <div className={styles.infographicFooter}>{highlight}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.testimonialSection}>
        <blockquote className={styles.testimonial}>
          « Investir dans la qualité m&apos;a permis d&apos;économiser des milliers de
          dinars par an. »
        </blockquote>
        <div className={styles.signature}>
          — Propriétaire résidentiel, Alger
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h3>Prêt à moderniser vos ouvertures&nbsp;?</h3>
          <p>
            Offrez à votre intérieur le confort thermique, acoustique et
            esthétique qu&apos;il mérite.
          </p>
          <a className={styles.ctaButton} href="#contact">
            Demander une estimation
          </a>
        </div>
      </section>
    </main>
  );
}
