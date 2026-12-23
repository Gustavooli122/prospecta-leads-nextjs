'use client'

import { useState } from 'react'
import { ArrowRight, Menu, X, ChevronDown, Upload, LayoutDashboard, Kanban, Mail, Check, X as CloseIcon } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import Sections from './components/Sections'
import Footer from './components/Footer'
import Auth from './components/Auth'

export default function Home() {
  const [view, setView] = useState('landing')
  const [authMode, setAuthMode] = useState('login')

  function openAuth(mode = 'login') {
    setAuthMode(mode)
    setView('auth')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function backToSite() {
    setView('landing')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      {view === 'landing' ? (
        <div className="min-h-screen bg-white text-slate-900 antialiased">
          <Header onAuth={openAuth} />
          <main>
            <Hero onAuth={openAuth} />
            <Sections onAuth={openAuth} />
          </main>
          <Footer onAuth={openAuth} />
        </div>
      ) : (
        <Auth mode={authMode} setMode={setAuthMode} onBack={backToSite} />
      )}
    </>
  )
}
