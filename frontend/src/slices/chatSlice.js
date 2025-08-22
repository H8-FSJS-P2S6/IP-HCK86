import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'chat',
  initialState: { logs: [] },
  reducers: {
    addLog: (s,a)=>{ s.logs.push(a.payload) },
    clear: (s)=>{ s.logs=[] }
  }
})

export const { addLog, clear } = slice.actions
export default slice.reducer
