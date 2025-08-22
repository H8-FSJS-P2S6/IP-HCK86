import { GoogleLogin } from '@react-oauth/google'
import { useDispatch, useSelector } from 'react-redux'
import { googleLogin, login } from '../slices/authSlice'
import { useState } from 'react'

export default function Login() {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ email:'admin@cgk.dev', password:'password123' })
  const { loading, error } = useSelector(s=>s.auth)

  return (
    <div className="h-full grid place-items-center">
      <div className="bg-white shadow rounded p-6 w-96 space-y-4">
        <h2 className="text-xl font-semibold">Sign in</h2>

        <div className="space-y-2">
          <input className="w-full border rounded p-2" placeholder="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
          <input type="password" className="w-full border rounded p-2" placeholder="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
          <button onClick={()=>dispatch(login(form))} className="w-full bg-black text-white rounded p-2">
            {loading? 'Loading...' : 'Login'}
          </button>
          {error && <div className="text-red-600 text-sm">{error}</div>}
        </div>

        <div className="text-center text-sm text-gray-500">or</div>

        <GoogleLogin onSuccess={(cred)=>dispatch(googleLogin(cred.credential))} onError={()=>{}} />
      </div>
    </div>
  )
}
