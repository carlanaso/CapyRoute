import { NavLink, useNavigate } from "react-router"
import Navbar from "../components/Navbar"
import styles from "./Home.module.css"
import mapImg from "../assets/map-preview.png"

//Info cards
const INFO_CARDS = [
	{
		title: "Discover Nearby Places",
		description: "Find top-rated spots, landmarks, and hidden gems closest to wherever you are."
	},
	{
		title: "Optimized Routes, Instantly",
		description: "We arrange your stops in the most efficient order so you spend less time traveling, more time exploring."
	},
	{
		title: "Save & Revisit Anytime",
		description: "Your itineraries can be saved, and pick up right where you left off, whenever you're ready."
	},
]

/**
 * TODO: Figure out how to add styling and how this button can be more
 * 	specific
 * onclicke should navigate to certain page
 * @param {} param0 
 * @returns 
 */
function Button({ text, onClick }) {
	return (
		<button className={styles.ctaBtn} onClick={onClick}>
			{text}
		</button>
	)
} 

/**
 * TODO: Add styling to represent the info cards on the home page
 *  and fix the styling for text as well, TBD on size
 * @param {*} param0 
 * @returns 
 */
function InfoCard({ title, description }) {
  return (
    <div className={styles.infoCard}>
      <h3 className={styles.infoTitle}>{title}</h3>
      <p className={styles.infoDesc}>{description}</p>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <Navbar />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1 className={styles.headline}>
            Plan smarter,<br />
            <em>Travel better.</em>
          </h1>
          <p className={styles.sub}>
            Add your destinations and we'll find the most exciting
            activities — with route and distances.
          </p>
          <Button
            text="Build My Itinerary →"
            onClick={() => navigate("/create-itinerary")}
          />
        </div>

        <div className={styles.heroRight}>
          <img src={mapImg} alt="Map preview" className={styles.mapImg} />
        </div>
      </section>
      <section className={styles.infoStrip}>
        {INFO_CARDS.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </section>
    </div>
  )
}