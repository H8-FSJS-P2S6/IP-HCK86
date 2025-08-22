import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api/axios'

export const login = createAsyncThunk('auth/login', async (payload) => {
  const { data } = await api.post('/auth/login', payload)
  return data
})

export const googleLogin = createAsyncThunk('auth/google', async (credential) => {
  const { data } = await api.post('/auth/google', { credential })
  return data
})

const slice = createSlice({
  name: 'auth',
  initialState: { token: null, user: null, loading: false, error: null },
  reducers: { logout: (s) => { s.token = null; s.user = null; } },
  extraReducers: (b) => {
    b.addCase(login.pending, (s)=>{s.loading=true})
     .addCase(login.fulfilled, (s,a)=>{s.loading=false; s.token=a.payload.access_token; s.user=a.payload.user})
     .addCase(login.rejected, (s,a)=>{s.loading=false; s.error=a.error.message})
     .addCase(googleLogin.fulfilled, (s,a)=>{s.token=a.payload.access_token; s.user=a.payload.user})
  }
})

export const { logout } = slice.actions
export default slice.reducer
