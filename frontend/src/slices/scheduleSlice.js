import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const fetchSchedules = createAsyncThunk('schedules/fetch', async ()=>{
  const { data } = await api.get('/schedules')
  return data
})

const slice = createSlice({
  name: 'schedules',
  initialState: { list: [] },
  reducers: {},
  extraReducers: (b)=>{ b.addCase(fetchSchedules.fulfilled, (s,a)=>{ s.list=a.payload }) }
})

export default slice.reducer
