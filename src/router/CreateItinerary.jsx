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

export default function CreateItinerary() {
    return (
        <>
            <div>
                Create Itinerary
            </div>
        </>
    )
}