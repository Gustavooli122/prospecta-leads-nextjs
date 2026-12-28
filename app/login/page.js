
'use client'

import { useState } from 'react'
import Auth from '../components/Auth'

export default function LoginPage() {
  const [mode, setMode] = useState('login')

  return (
    <Auth
      mode={mode}
      setMode={setMode}
      onBack={() => {
        window.location.href = '/'
      }}
    />
  )
}
