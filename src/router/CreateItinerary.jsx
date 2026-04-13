import {APIProvider, Map, Marker, useMapsLibrary, useMap} from '@vis.gl/react-google-maps';
import { use, useEffect, useRef, useState  } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPlace, selectPlaces } from '../redux/placeSlice';


const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function Description({ title, description }) {
  return (
    <>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </>
  )
}

/**
 * TODO: make an onsearch function, will likely need to pass another prop in like the state
 * to update the search result
 * TODO: might need to be a form? 
 * @param {*} param0 
 * @returns 
 */
function SearchBar({ onSearch , place}) {

  const inputRef = useRef(null);
  const places = useMapsLibrary("places");


  useEffect(() => {
    //This is for loading
    if (!places || !inputRef.current) return; 

    const autocomplete = new places.Autocomplete(inputRef.current, {types: ["establishment", "geocode"],});

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      onSearch(place);
      inputRef.current.value = "";
    });
  }, [places, onSearch]);


  return (
    <>
    <div>
      <input ref={inputRef} type="text" placeholder="Search for places..." />
    </div>
    </>
  )
}

/**
 * TODO: Add styling and figure out place div spacings and fill props properly
 * @returns 
 */
function Place({ title, location , extraInfo}) {
  // after the title and location are in, we will make a list or array to all the data
  return (
    <>
      <div>
        <div>{title}</div>
        <div>{location}</div>
        <div>{extraInfo}</div>
      </div>
    </>
  )
}

//lat and lon can be set dynamically
function MainMap( {markerPosition}) {

  const map = useMap();
  useEffect(() => {
    if (!map || markerPosition.length === 0) return;
    map.panTo(markerPosition[markerPosition.length - 1]);

  }, [markerPosition, map]);

  return (
    <>
        <Map 
             style={{ width: "700px", height: "400px" }}
             defaultZoom={13}
             defaultCenter={ { lat: -33.860664, lng: 151.208138 } }
             onCameraChanged={ (ev) =>
              console.log('camera changed:', ev.detail.center, 'zoom:', ev.detail.zoom)
            }>
            {markerPosition.map((position, index) => (
              <Marker key={index} position={position} />
            ))}
        </Map>
    
    </>
  )
}

export default function CreateItinerary() {
  // use of marker
  //const lat
  //const lon(google.maps.LatLng)
  //marker position based on the at and long we have
  const [markerPosition, setmarkerPosition] = useState([]);
  const dispatch = useDispatch()
  const places = useSelector(selectPlaces)

  const handleSearch = (place) => {
    const location = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    }
    setmarkerPosition([...markerPosition, location]);
    dispatch(addPlace({
      name: place.name,
      lat: location.lat,
      lon: location.lon
    }))

  }
  
  return (
        <>
            <APIProvider apiKey={GOOGLE_API_KEY} libraries={["places"]}>
            <div>
                Create itinerary
                <SearchBar onSearch={handleSearch} />
                {places.map((place) => (
                  <Place key={place.id} title={place.name} />
                ))}
                <MainMap markerPosition={markerPosition} />
            </div>
            </APIProvider>
        </>
    )
}