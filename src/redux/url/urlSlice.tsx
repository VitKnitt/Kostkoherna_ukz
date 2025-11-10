'use client';
import { createSlice } from '@reduxjs/toolkit';

//  const initialState = 'https://omnibe.onrender.com/'
//const initialState = "https://omnitest-0gy0.onrender.com/";
const initialState = 'http://localhost:8080/';

type urlType = {
  url: string;
};

const urlSlice = createSlice({
  name: 'urlSlice',
  initialState,
  reducers: {},
});

export const selectUrl = (state: urlType): string => state.url;

export default urlSlice.reducer;
