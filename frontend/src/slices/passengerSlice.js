import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const fetchPassengers = createAsyncThunk('passengers/fetch', async ()=>{
  const { data } = await api.get('/passengers')
  return data
})

export const lookupPassenger = createAsyncThunk('passengers/lookup', async (boardingBarcode)=>{
  const { data } = await api.get('/passengers/lookup', { params: { boardingBarcode } })
  return data
})

const slice = createSlice({
  name: 'passengers',
  initialState: { list: [], current: null, loading: false, error: null },
  reducers: { setCurrent: (s,a)=>{ s.current = a.payload } },
  extraReducers: (b)=>{
    b.addCase(fetchPassengers.pending, (s)=>{s.loading=true})
     .addCase(fetchPassengers.fulfilled, (s,a)=>{s.loading=false; s.list=a.payload})
     .addCase(fetchPassengers.rejected, (s,a)=>{s.loading=false; s.error=a.error.message})
     .addCase(lookupPassenger.fulfilled, (s,a)=>{ s.current = a.payload })
  }
})

export const { setCurrent } = slice.actions
export default slice.reducer
