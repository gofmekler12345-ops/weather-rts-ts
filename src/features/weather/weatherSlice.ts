import {createSlice} from "@reduxjs/toolkit";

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
    reducers: {
        setWeather: (_state, action) => action.payload
    }
})

export const {setWeather} = weatherSlice.actions;
export default weatherSlice.reducer;