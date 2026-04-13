import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './router/Home'
import Root from './router/Routes'
import Itineraries from './router/Itineraries'
import About from './router/About'
import CreateItinerary from './router/CreateItinerary'
import ViewItinerary from './router/ViewItinerary'
import { APIProvider } from '@vis.gl/react-google-maps'

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { 
        index: true, 
        Component: Home,
      },
      {
        path: 'create-itinerary',
        Component: CreateItinerary
      },
      {
        path: 'itineraries',
        Component: Itineraries,
      },
      {
        path: 'itinerary/:id',
        Component: ViewItinerary,
      },
      {
        path: "about",
        Component: About
      },
    ]
  }
])

export default function App() {
  return (
    <APIProvider apiKey={GOOGLE_API_KEY}>
      <RouterProvider router={router} />
    </APIProvider>
  )
}
