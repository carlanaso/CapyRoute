import { NavLink, Outlet } from "react-router";

export default function Root(props) {
    return (
        <>
            <nav>
                <ul>
                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/itineraries">My Itineraries</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                </ul>
                <main>
                    {props.children || <Outlet />}
                </main>
            </nav>
        </>
    )
}