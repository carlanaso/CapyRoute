import { configureStore } from "@reduxjs/toolkit";
import placeReducer from './placeSlice'
import itinerariesReducer from './itinerarySlice'

const store = configureStore({
  reducer: {
    place: placeReducer,
    itineraries: itinerariesReducer,
  }
})

export default store