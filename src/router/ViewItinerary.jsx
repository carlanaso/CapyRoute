import { Map, Marker, useMapsLibrary, useMap } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import styles from './ViewItinerary.module.css';
import { selectItineraries } from '../redux/itinerarySlice';
import { useParams } from 'react-router';
import Navbar from '../components/Navbar';


const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

/**
 * @function postRoute
 * @description Calls the directions/route api end point to compute the
 *  route of our markerpoints, otherwise places.
 * @param {*} places 
 * @returns A route object
 */
async function postRoute(places) {
  const response = await fetch(
    'https://routes.googleapis.com/directions/v2:computeRoutes',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GOOGLE_API_KEY,
        'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline,routes.legs',
      },
      body: JSON.stringify({
        origin: {
          location: {
            latLng: {
              latitude: places[0].lat,
              longitude: places[0].lon,
            },
          },
        },
        destination: {
          location: {
            latLng: {
              latitude: places[places.length - 1].lat,
              longitude: places[places.length - 1].lon,
            },
          },
        },
        intermediates: places.slice(1, -1).map(place => ({
          location: {
            latLng: {
              latitude: place.lat,
              longitude: place.lon,
            },
          },
        })),
        travelMode: 'DRIVE',
      }),
    }
  );

  const data = await response.json();
  return data.routes[0];
}

/**
 * @function PolyMap
 * @description Creates a map with a blue route navigating to all places
 *  in the itinerary. The function consumes a markerPositions and polyLine
 *  prop which represent an array of lat/lons and the encoded polyline
 *  string returned by the post request for route information.
 * @param {*} param0 
 * @returns A map with the desired route
 */
function PolyMap({ markerPositions, polyLine }) {
  // get the map instance and load the required Google Maps libraries
  const map = useMap();
  const mapsLib = useMapsLibrary('maps'); // needed to draw the polyline
  const geometryLib = useMapsLibrary('geometry'); // the polyline is encoded, so this will decode the string

  // Pan the camera to the markers
  useEffect(() => {
    if (!map || !mapsLib || markerPositions.length === 0) return;
    // Creates an empty bound box
    const bounds = new google.maps.LatLngBounds();
    // For each bound, extend the box
    markerPositions.forEach(p => bounds.extend({ lat: p.lat, lng: p.lon }));
    // Fit the map
    map.fitBounds(bounds);
  }, [markerPositions, map]);

  // Draw the route polyline on the map when the encoded string is available
  useEffect(() => {
    if (!map || !mapsLib || !geometryLib || !polyLine) return;

    // Decode the encoded polyline string
    const path = geometryLib.encoding.decodePath(polyLine);

    // Draw the routes as a blue line to connect all ponits
    const polyline = new mapsLib.Polyline({
      path,
      map,
      strokeColor: '#4A6CF7',
      strokeWeight: 5,
    });

    // Cleanup: remove the polyline if route changes or component refreshes
    return () => polyline.setMap(null);
  }, [map, mapsLib, geometryLib, polyLine]);

  return (
    <Map
      style={{ width: '100%', height: '100%' }}
      defaultZoom={13}
      defaultCenter={{ lat: markerPositions[0]?.lat ?? 0, lng: markerPositions[0]?.lon ?? 0 }}
    >
      {/* Add a marker to each place in itinerary */}
      {markerPositions.map((position, index) => (
        <Marker key={index} position={{ lat: position.lat, lng: position.lon }} />
      ))}
    </Map>
  );
}

/**
 * @function PlaceItem
 * @description Given the places on the itinerary, this component will
 *  render the place info for each place.
 * @param {*} param0 
 * @returns Place data for itinerary
 */
function PlaceItem({ place, index, leg }) {
  // Get the distance in miles and time in mins to get places
  const distanceMiles = leg ? (leg.distanceMeters / 1609.34).toFixed(1) : null;
  const durationMin = leg ? Math.round(parseInt(leg.duration.replace('s', '')) / 60) : null;

  return (
    <div className={styles.placeItem}>
      <span className={styles.placeName}>{index + 1}.&nbsp;&nbsp;{place.name}</span>
      <span className={styles.placeSubtitle}>{place.subtitle ?? ''}</span>
      {leg && (
        <div className={styles.leg}>
          {distanceMiles} mi - {durationMin} min drive
        </div>
      )}
    </div>
  );
}

/**
 * @function ItineraryDetails
 * @description Component will return the details of the itinerary, esentially a 
 *  list of PlaceItem components to represent the itinerary. 
 * @param {*} param0 
 * @returns 
 */
function ItineraryDetails({ places, route, itineraryName }) {
  const totalMiles = route ? (route.distanceMeters / 1609.34).toFixed(1) : null;
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className={styles.details}>
      <h2 className={styles.title}>{itineraryName}</h2>
      <p className={styles.meta}>
        {places.length} Stops - {totalMiles ? `${totalMiles} mi total` : ''} - Created {today}
      </p>
      <div className={styles.placeList}>
        {places.map((place, index) => (
          <PlaceItem
            key={place.id}
            place={place}
            index={index}
            leg={route?.legs?.[index]}
          />
        ))}
      </div>
    </div>
  );
}

export default function ViewItinerary() {
  const { id } = useParams();
  console.log(id)
  const itineraries = useSelector(selectItineraries);
  const [route, setRoute] = useState(null);

  const itinerary = itineraries.find(i => i.id === Number(id));
  const places = itinerary?.places ?? [];

  useEffect(() => {
    if (places.length < 2) return;

    async function fetchRoute() {
      const result = await postRoute(places);
      setRoute(result);
    }
    fetchRoute();
  }, [places]);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        <ItineraryDetails places={places} route={route} itineraryName={itinerary?.name} />
        <div className={styles.mapPanel}>
          <PolyMap markerPositions={places} polyLine={route?.polyline?.encodedPolyline} />
        </div>
      </div>
    </div>
  );
}
