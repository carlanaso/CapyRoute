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
                lon: action.payload.lon
            })
        }
    }
})

export const selectPlaces = placeSlice.selectSlice
export const { addPlace } = placeSlice.actions
export default placeSlice.reducer