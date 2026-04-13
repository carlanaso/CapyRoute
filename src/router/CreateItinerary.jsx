import {APIProvider, Map} from '@vis.gl/react-google-maps';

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
function SearchBar({ onSearch, place }) {
  return (
    <>
      <div>
        <input type="text" placeholder="Search for places..." />
        <button onClick={onSearch}>Search</button> 
      </div>
    </>
  )
}

/**
 * TODO: Add styling and figure out place div spacings and fill props properly
 * @returns 
 */
function Place({ title, location , extraInfo}) {
  return (
    <>
      <div>
        <div>Place</div>
        <div>Location</div>
        <div>Extra info?</div>
      </div>
    </>
  )
}

//lat and lon can be set dynamically
function MainMap() {
  return (
    <>
      <APIProvider apiKey={"AIzaSyBjQs9rIepM343VVoQc068Jl8krWZkLJVw"}>
        <Map 
             style={{ width: "700px", height: "400px" }}
             defaultZoom={13}
             defaultCenter={ { lat: -33.860664, lng: 151.208138 } }
             onCameraChanged={ (ev) =>
              console.log('camera changed:', ev.detail.center, 'zoom:', ev.detail.zoom)
            }>
        </Map>
      </APIProvider>
    </>
  )
}

export default function CreateItinerary() {
    return (
        <>
            <div>
                Create itinerary
                <MainMap/>
            </div>
        </>
    )
}