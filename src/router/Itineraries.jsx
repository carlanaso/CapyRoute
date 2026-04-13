import Navbar from "../components/Navbar"
import styles from "./Itineraries.module.css"

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

async function postRoute(places) {
    
    const response = await fetch(
        "https://routes.googleapis.com/directions/v2:computeRoutes",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": GOOGLE_API_KEY,
                "X-Goog-FieldMask": "routes.duration,routes.distanceMeters,routes.polyline"
            },
            body: JSON.stringify({
                origin: {
                    location: {
                        latLng: {
                            latitude: places[0].lat,
                            longitude: places[0].lon
                        }
                    }
                },
                destination: {
                    location: {
                        latLng: {
                            latitude: places[places.length - 1].lat,
                            longitude: places[places.length - 1].lng
                        }
                    }
                },
                intermediates: places.slice(1, -1).map(place => ({
                    location: {
                        latLng: {
                            latitude: place.lat,
                            longitude: place.lon
                        }
                    }
                })),
                travelMode: "DRIVE"
            })
        }
    )

    const data = await response.json()
    return data.routes[0]
}

export default function Itineraries() {
  return (
    <div className={styles.page}>
      <Navbar />

      <section className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Itineraries</h1>
          <p className={styles.sub}>Your saved trips will appear here.</p>
        </div>

        {/* Empty state — shown when no itineraries saved yet */}
        <div className={styles.emptyState}>
          <h3 className={styles.emptyTitle}>No itineraries yet</h3>
          <p className={styles.emptyDesc}>
            Build your first trip and it'll be saved here for later.
          </p>
        </div>
      </section>
    </div>
  )
}