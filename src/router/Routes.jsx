import { NavLink, Outlet } from "react-router"

export default function Root() {
  return (
    <main>
      <Outlet />
    </main>
  )
}