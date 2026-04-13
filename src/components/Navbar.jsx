import { NavLink } from "react-router-dom"
import logo from "../assets/logo.png"
import styles from "./Navbar.module.css"

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.logo}>
        <img src={logo} alt="CapyRoute logo" className={styles.logoImg} />
        <span className={styles.logoText}>CapyRoute</span>
      </NavLink>

      <div className={styles.links}>
        {[
          { to: "/",           label: "Home",           end: true },
          { to: "/itineraries",label: "My Itineraries", end: false },
          { to: "/about",      label: "About",          end: false },
        ].map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}