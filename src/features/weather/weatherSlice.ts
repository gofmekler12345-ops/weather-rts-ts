import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherActions.ts";

export interface WeatherInfo {
    country: string;
    city: string;
    temp: number;
    pressure: number;
    sunset: number;
}

const initialState = {} as WeatherInfo;

const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.fulfilled, (_state, action) => action.payload)
    }
})


export default weatherSlice.reducer;