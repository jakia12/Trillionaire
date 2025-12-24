import styles from "./Roadmap.module.css";

export default function Roadmap() {
  const milestones = [
    {
      phase: "Phase 1",
      title: "Launch",
      marketCap: "$3.74M",
      percentage: "0.0005%",
      description: "Token launch and initial community building",
    },
    {
      phase: "Phase 2",
      title: "Growth",
      marketCap: "$7.49M",
      percentage: "0.001%",
      description: "Marketing campaigns and strategic partnerships",
    },
    {
      phase: "Phase 3",
      title: "Expansion",
      marketCap: "$29.96M",
      percentage: "0.004%",
      description: "Major exchange listings and ecosystem development",
    },
    {
      phase: "Phase 4",
      title: "Acceleration",
      marketCap: "$74.9M",
      percentage: "0.010%",
      description: "Global recognition and mass adoption",
    },
    {
      phase: "Phase 5",
      title: "Dominance",
      marketCap: "$149.8M",
      percentage: "0.020%",
      description: "Industry leadership and sustained growth",
    },
    {
      phase: "Phase 6",
      title: "Supremacy",
      marketCap: "$225M",
      percentage: "0.030%",
      description:
        "Ecosystem maturity, institutional adoption, and long-term dominance",
    },
  ];

  return (
    <section id="roadmap" className={styles.roadmap}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Road to 1% of Elons networth</h2>
        <p className={styles.sectionSubtitle}>
          These figures below represent what % of Elons net worth would be in
          market cap
        </p>

        <div className={styles.timeline}>
          {milestones.map((milestone, index) => (
            <div key={index} className={styles.milestoneCard}>
              <div className={styles.milestoneHeader}>
                <span className={styles.phase}>{milestone.phase}</span>
                <span className={styles.percentage}>
                  {milestone.percentage}
                </span>
              </div>
              {/* <h3 className={styles.milestoneTitle}>{milestone.title}</h3> */}
              <div className={styles.marketCap}>{milestone.marketCap}</div>
              {/* <p className={styles.description}>{milestone.description}</p> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
