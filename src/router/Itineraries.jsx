import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import styles from './Itineraries.module.css';
import { selectItineraries } from '../redux/itinerarySlice';

function ItineraryCard({ itinerary }) {
  return (
    <Link to={`/itinerary/${itinerary.id}`} className={styles.card}>
      <div className={styles.cardTop}>
        <h2 className={styles.cardName}>{itinerary.name}</h2>
      </div>
      <p className={styles.cardMeta}>{itinerary.places.length} stops</p>
      <span className={styles.cardDate}>{itinerary.createdDate}</span>
    </Link>
  );
}

export default function Itineraries() {
  const itineraries = useSelector(selectItineraries);

  return (
    <div className={styles.page}>
      <Navbar />

      <section className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Itineraries</h1>
          <p className={styles.sub}>
            {itineraries.length > 0
              ? `${itineraries.length} trip${itineraries.length > 1 ? 's' : ''} saved`
              : 'Your saved trips will appear here.'}
          </p>
        </div>
          <Link to='/create-itinerary' className={styles.createBtn}>
            + Create Itinerary
          </Link>

        {itineraries.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>🗺️</span>
            <h3 className={styles.emptyTitle}>No itineraries yet</h3>
            <p className={styles.emptyDesc}>
              Build your first trip and it'll be saved here for later.
            </p>
          </div>
        ) : (
          <div className={styles.grid}>
            {itineraries.map(itinerary => (
              <ItineraryCard key={itinerary.id} itinerary={itinerary} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
