import {APIProvider, Map, Marker, useMapsLibrary, useMap} from '@vis.gl/react-google-maps';
import { use, useEffect, useRef , useState  } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { addPlace, selectPlaces, removePlace, clearPlaces } from '../redux/placeSlice';
import { addItinerary } from '../redux/itinerarySlice';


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
function Place({ title, location , extraInfo, id, onRemove}) {
  // after the title and location are in, we will make a list or array to all the data
  return (
    <>
      <div>
        <div>{title}</div>
        <div>{location}</div>
        <div>{extraInfo}</div>
        <button onClick={() => onRemove(id)}>X</button>
      </div>
    </>
  )
}

//lat and lng can be set dynamically
function MainMap( {markerPosition, handleMap, handleRemove}) {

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
             onClick={handleMap}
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

// we will need a name prompt for after the user click the button
function NamingPrompt({ onSubmit , onCancel}) {
  const [name, setName] = useState("");
  return (
    <>
      <div>
        <input type="text" placeholder="Itinerary Name" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={() => onSubmit(name)}>Create Itinerary</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </>
  )
}


export default function CreateItinerary() {
  // use of marker
  //const lat
  //const lon(google.maps.LatLng)
  //marker position based on the at and long we have

  const dispatch = useDispatch()
  const places = useSelector(selectPlaces)
  const markerPosition = places.map(place => ({ lat: place.lat, lng: place.lng }))
  const [naming, setNaming] = useState(false);  //thisb is for the prompt
  const navigate = useNavigate();


  const handleSearch = (place) => {
    const location = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    }
    dispatch(addPlace({
      name: place.name,
      lat: location.lat,
      lng: location.lng
    }))

  };


  //erase the geocoder because the reverse geocode is not doing place name
  //we will take nerbysearch (need to zoom in more to get more accurate)
  const handleMap = (ev) => {
    const location = {
      lat: ev.detail.latLng.lat,
      lng: ev.detail.latLng.lng,
    };

    const service = new google.maps.places.PlacesService(
      document.createElement('div') 
    );

    service.nearbySearch(
      {
        location,
        rankBy: google.maps.places.RankBy.DISTANCE, //this will rank the location based on the distances
        type: 'establishment',
      },
      (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results[0]) {
          dispatch(addPlace({
            name: results[0].name,  //get the actual name
            lat: location.lat,
            lng: location.lng,
          }));
        } else {
          fallbackGeocode(location);
        }
      }
    );
  };

  //this is for handling the remove button for locations
  const handleRemove = (id) => {
      dispatch(removePlace(id))
    };
  
    //this is for creating the itinerary
  const handleCreateButton = () => {
    if (places.length < 2) return;
    //this is the anming prompt
    setNaming(true);  
  };

  const handleCreateItinerary  = (name) => {
    const newId = Date.now();

    const mappedPlaces = places.map(p => ({
      id: p.id,
      name: p.name,
      lat: p.lat,
      lon: p.lng, 
    }));

    dispatch(addItinerary({ id: newId, name, places: mappedPlaces }));
    dispatch(clearPlaces());
    setNaming(false);
    //direct to the page with the route
    navigate(`/itinerary/${newId}`); 
  };

  return (
    <>
      <APIProvider apiKey={GOOGLE_API_KEY} libraries={["places"]}>
        <div>
                Create itinerary
                <SearchBar onSearch={handleSearch} />
                {places.map((place) => (
                  <Place key={place.id} title={place.name} location={place.location} id={place.id} onRemove={handleRemove} />
                ))}
                <MainMap markerPosition={markerPosition} handleMap={handleMap} handleRemove={handleRemove} />
                {naming ? 
                <NamingPrompt onSubmit={handleCreateItinerary } onCancel={() => setNaming(false)}/>
                  : <button onClick={handleCreateButton}> Create Now! </button>
              }
            </div>
            </APIProvider>
        </>
    )
}
