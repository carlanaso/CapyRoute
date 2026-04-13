import Navbar from "../components/Navbar"
import styles from "./About.module.css"

const TECH_STACK = [
  "Google Maps API",
  "Figma",
  "Routes API",
  "React JS",
]

const TEAM = [
  { name: "Bruce Yan",   role: "Backend / API" },
  { name: "Carlana So",    role: "Backend / API" },
  { name: "Philen (Sakada) Thavrin",    role: "Frontend / Design" },
  { name: "Tu (Kyle) Nguyen",    role: "Backend / API" },
]

function TechChip({ label }) {
  return <div className={styles.techChip}>{label}</div>
}

function TeamCard({ name, role }) {
  return (
    <div className={styles.teamCard}>
      <div className={styles.avatar}>👤</div>
      <div className={styles.nameBar}>{name}</div>
      <p className={styles.role}>{role}</p>
    </div>
  )
}

export default function About() {
  return (
    <div className={styles.page}>
      <Navbar />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1 className={styles.headline}>
            Built with curiosity,<br />
            <em>shipped with care.</em>
          </h1>
          <p className={styles.sub}>
            CapyRoute is a final project for our Advanced Web Development class.
          </p>
          <p className={styles.sub}>
            We set out to solve the real problem of inefficient travel planning,
            using modern APIs and thoughtful design.
          </p>
        </div>

        <div className={styles.techGrid}>
          {TECH_STACK.map((t) => (
            <TechChip key={t} label={t} />
          ))}
        </div>
      </section>

      {/* Team section */}
      <section className={styles.teamSection}>
        <h2 className={styles.teamTitle}>The Team</h2>
        <div className={styles.teamGrid}>
          {TEAM.map((member, i) => (
            <TeamCard key={i} name={member.name} role={member.role} />
          ))}
        </div>
      </section>
    </div>
  )
}