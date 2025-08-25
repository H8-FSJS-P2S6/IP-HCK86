import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const getWeather = createAsyncThunk('external/weather', async (city)=>{
  const { data } = await api.get('/external/weather', { params: { city } })
  return data
})

export const getSightseeing = createAsyncThunk('external/sightseeing', async (city)=>{
  const { data } = await api.get('/external/sightseeing', { params: { city } })
  return data
})

export const getDining = createAsyncThunk('external/dining', async (city)=>{
  const { data } = await api.get('/external/dining', { params: { city } })
  return data
})

const slice = createSlice({
  name: 'external',
  initialState: { weather:null, sightseeing:[], dining:[], loading:false, error:null },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(getWeather.fulfilled, (s,a)=>{ s.weather=a.payload })
     .addCase(getSightseeing.fulfilled, (s,a)=>{ s.sightseeing=a.payload })
     .addCase(getDining.fulfilled, (s,a)=>{ s.dining=a.payload })
  }
})
export default slice.reducer
