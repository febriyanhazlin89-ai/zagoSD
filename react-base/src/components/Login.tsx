import React, { useState } from 'react'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // placeholder: replace with real auth
    // eslint-disable-next-line no-console
    console.log('submit', { email, password })
    alert('Login submitted (demo)')
  }

  return (
    <div className="app-center">
      <div className="login-modal">
        <h2 className="brand">Zago</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <label className="field">
            <span className="label-text">Email</span>
            <div className="input-wrap">
              <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8.5L12 13l9-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <input type="email" placeholder="enter" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </label>

          <label className="field">
            <span className="label-text">Password</span>
            <div className="input-wrap">
              <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
                <path d="M7 11V8a5 5 0 0110 0v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input type="password" placeholder="enter" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
          </label>

          <button type="submit" className="btn">Login</button>
        </form>
      </div>
    </div>
  )
}
