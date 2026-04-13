import { createSlice } from "@reduxjs/toolkit";

let currentId = 1
const placeSlice = createSlice({
    name: "place",
    initialState: [],
    reducers: {
        addPlace(state, action) {
            state.push({
                id: currentId++,
                name: action.payload.name,
                lat: action.payload.lat,
                lng: action.payload.lng
                
            })
        },
        removePlace(state, action) {
            return state.filter(place => place.id !== action.payload)
        },
        clearPlaces() {
            return []
        }        
    }
})

export const selectPlaces = (state) => state.place
export const { addPlace, removePlace, clearPlaces } = placeSlice.actions

export default placeSlice.reducer