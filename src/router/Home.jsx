import { NavLink } from "react-router"

import CreateItinerary from "./CreateItinerary"

/**
 * TODO: Figure out how to add styling and how this button can be more
 * 	specific
 * onclicke should navigate to certain page
 * @param {} param0 
 * @returns 
 */
function Button({ text, onClick }) {
	return (
		<>
			<div>
				<button onClick={onClick}>{text}</button>
			</div>
		</>
	)
} 


/**
 * TODO: Add styling to represent the info cards on the home page
 *  and fix the styling for text as well, TBD on size
 * @param {*} param0 
 * @returns 
 */
function InfoCard({ title, description}) {
	return (
		<> 
			<div>
				<h3>{title}</h3> 
				<p>{description}</p>
			</div>
		</>
	)
}

export default function Home() {
	return (
		<>
			<div>Home</div>
			<NavLink to="/create-itinerary">Build my Itinerary</NavLink>
		</>
	)
}