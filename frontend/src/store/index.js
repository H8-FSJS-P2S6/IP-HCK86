import { configureStore } from '@reduxjs/toolkit'
import auth from '../slices/authSlice'
import passengers from '../slices/passengerSlice'
import schedules from '../slices/scheduleSlice'
import chat from '../slices/chatSlice'
import external from '../slices/externalSlice'

export default configureStore({
  reducer: { auth, passengers, schedules, chat, external }
})
