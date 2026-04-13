import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './router/Home'
import Root from './router/Routes'
import Itineraries from './router/Itineraries'
import About from './router/About'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {index: true, Component: Home},
      {
        path: "itineraries",
        Component: Itineraries,
      },
      {
        path: "about",
        Component: About
      }
    ]
  }
])

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
