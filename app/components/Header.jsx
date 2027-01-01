'use client'
import { useState } from 'react'
import { Menu, X ,Target} from 'lucide-react'

export default function Header({ onAuth }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Funcionalidades', '#funcionalidades'], ['Como funciona', '#como-funciona'], ['Planos', '#planos'], ['FAQ', '#faq']]
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 glass">
      <nav className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Navegação principal">
        <a href="#inicio" className="flex items-center gap-2.5"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200"><Target size={20}/></div><b className="text-xl tracking-tight"> Fichilo<span className="text-indigo-600">.</span></b></a>
        <div className="hidden items-center gap-8 md:flex">{links.map(([label, href]) => <a key={href} className="text-sm text-slate-600 hover:text-indigo-600" href={href}>{label}</a>)}</div>
        <div className="hidden items-center gap-3 md:flex"><button onClick={() => onAuth('login')} className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600">Entrar</button><button onClick={() => onAuth('signup')} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700">Começar grátis</button></div>
        <button onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-xl md:hidden">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </nav>
      {menuOpen && <div className="border-t border-slate-200 bg-white px-4 py-3 shadow-xl md:hidden"><div className="mx-auto flex max-w-7xl flex-col gap-1">{links.map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm" href={href}>{label}</a>)}<div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3"><button onClick={() => {setMenuOpen(false);onAuth('login')}} className="rounded-xl border border-slate-200 py-3 text-sm font-semibold">Entrar</button><button onClick={() => {setMenuOpen(false);onAuth('signup')}} className="rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white">Criar conta</button></div></div></div>}
    </header>
  )
}
