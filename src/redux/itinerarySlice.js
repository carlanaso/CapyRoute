import { createSlice } from "@reduxjs/toolkit";

let currentId = 1
const itinerarySlice = createSlice({
  name: 'itinerary',
  initialState: [],
  reducers: {
    addItinerary(state, action) {
      state.push({
        id: action.payload.id, 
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
