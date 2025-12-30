import './App.css'
import axios from 'axios'
import { useState, useEffect } from 'react'
import authStore from './store'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const getTokens = authStore(s => s.authFunc)
  const getUsers = authStore(s => s.getUsers)
  const authTokens = authStore(s => s.tokens)

  useEffect(() => {
    getUsers()
  }, []) 

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}>
      <div>
        <input
          value={username}
          onChange={e => setUsername(e.target.value)}
          type="text"
        />
        <br />
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          type="password"
        />
        <br />
        <button onClick={() => getTokens(username, password)}>
          login
        </button>
      </div>
    </div>
  )
}

export default App
