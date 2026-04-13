import { createSlice } from "@reduxjs/toolkit";

let currentId = 1
const itinerarySlice = createSlice({
  name: 'itinerary',
  initialState: [
    {
      id: 1,
      name: 'Tokyo Day Trip',
      createdDate: 'Mar 5, 2026',
      places: [
        { id: 1, name: 'Tokyo Station', lat: 35.6812, lon: 139.7671 },
        { id: 2, name: 'Asakusa', lat: 35.7148, lon: 139.7967 },
        { id: 3, name: 'Ginza', lat: 35.6717, lon: 139.7640 },
      ],
    },
    {
      id: 2,
      name: 'Kyoto Temple Tour',
      createdDate: 'Mar 7, 2026',
      places: [
        { id: 1, name: 'Fushimi Inari', lat: 34.9671, lon: 135.7727 },
        { id: 2, name: 'Kinkaku-ji', lat: 35.0394, lon: 135.7292 },
        { id: 3, name: 'Arashiyama', lat: 35.0094, lon: 135.6727 },
      ],
    },
    {
      id: 3,
      name: 'Osaka Food Walk',
      createdDate: 'Mar 9, 2026',
      places: [
        { id: 1, name: 'Dotonbori', lat: 34.6687, lon: 135.5013 },
        { id: 2, name: 'Kuromon Market', lat: 34.6657, lon: 135.5063 },
        { id: 3, name: 'Shinsekai', lat: 34.6523, lon: 135.5063 },
      ],
    },
  ],
  reducers: {
    addItinerary(state, action) {
      state.push({
        id: currentId++,
        name: action.payload.name,
        places: action.payload.places,
        createdDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      })
    },
    removeItinerary(state, action) {
      return state.filter((itinerary) => itinerary.id !== action.payload.id)
    },
    clearAllItineraries() {
      return [];
    }
  }
})

export const selectItineraries = (state) => state.itineraries;
export const { addItinerary, removeItinerary, clearAllItineraries } = itinerarySlice.actions
export default itinerarySlice.reducer
