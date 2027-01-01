'use client'
import { useState, useRef } from 'react'
import Script from 'next/script'
import { ArrowLeft, Target } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function Auth({ mode, setMode, onBack }) {
  const [showLoginPass, setShowLoginPass] = useState(false)
  const [showSignupPass, setShowSignupPass] = useState(false)
  const [email, setEmail] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const googleRef = useRef(null)

  const strength = [signupPassword.length >= 8, /[a-z]/.test(signupPassword) && /[A-Z]/.test(signupPassword), /[0-9]/.test(signupPassword), /[^A-Za-z0-9]/.test(signupPassword)].filter(Boolean).length
  const strengthText = !signupPassword ? 'Use 8 caracteres, letras e números.' : strength < 2 ? 'Senha fraca — adicione letras e números.' : strength < 3 ? 'Senha razoável — tente adicionar símbolos.' : 'Boa senha para esta demonstração.'

  function notify(message) { setNotice(message); window.setTimeout(() => setNotice(''), 3800) }

  async function handleLogin(e) {
    e.preventDefault()

    const data = new FormData(e.currentTarget)

    const userEmail = String(data.get('email')).trim()
    const password = String(data.get('password'))

    setLoading(true)

    const { data: result, error } = await supabase.auth.signInWithPassword({
      email: userEmail,
      password
    })

    setLoading(false)

    if (error) {
      return notify('E-mail ou senha incorretos.')
    }

    if (result.session) {
      window.location.href = '/dashboard'
    }
  }

  function iniciarGoogle() {
    if (!googleRef.current) return

    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: async ({ credential }) => {
        setLoading(true)

        const { error } = await supabase.auth.signInWithIdToken({
          provider: 'google',
          token: credential
        })

        if (error) {
          setLoading(false)
          return notify(error.message)
        }

        window.location.href = '/dashboard'
      }
    })

    window.google.accounts.id.renderButton(googleRef.current, {
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      locale: 'pt-BR',
      width: Math.min(googleRef.current.offsetWidth, 400)
    })
  }

  async function handleSignup(e) {
    e.preventDefault()

    const data = new FormData(e.currentTarget)

    const name = String(data.get('name')).trim()
    const userEmail = String(data.get('email')).trim()
    const password = String(data.get('password'))

    if (password.length < 8) {
      return notify('Crie uma senha com pelo menos 8 caracteres.')
    }

    setLoading(true)

    const { data: result, error } = await supabase.auth.signUp({
      email: userEmail,
      password,
      options: {
        data: {
          name
        }
      }
    })

    setLoading(false)

    if (error) {
      return notify(error.message)
    }

    if (result.session) {
      window.location.href = '/dashboard'
    } else {
      notify('Conta criada! Confira seu e-mail para confirmar o cadastro.')
    }
  }

  return <div className="min-h-screen bg-slate-50"><div className="grid min-h-screen lg:grid-cols-2">
    <section className="flex min-h-screen flex-col px-4 py-6 sm:px-8 lg:px-12"><div className="mx-auto flex w-full max-w-md items-center justify-between"><button onClick={onBack} className="text-sm font-semibold text-slate-600 hover:text-indigo-600"><ArrowLeft className="mr-1 inline" size={15}/> Voltar para o site</button><b className='text-lg flex items-center gap-2'>  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200"><Target size={20}/></div> Fichilo<span className="text-indigo-600">.</span></b></div>
      <div className="flex flex-1 items-center justify-center py-9"><div className="w-full max-w-md"><p className="text-sm font-semibold text-indigo-600">Bem-vindo ao Fichilo</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight">{mode === 'signup' ? 'Crie sua conta gratuita' : 'Entre na sua conta'}</h1><p className="mt-2 text-sm leading-6 text-slate-500">{mode === 'signup' ? 'Comece a organizar suas oportunidades hoje.' : 'Acesse seu workspace e continue de onde parou.'}</p>
        <div className="mt-7 grid grid-cols-2 rounded-xl bg-slate-200/70 p-1"><button onClick={() => setMode('login')} className={`rounded-lg px-3 py-2.5 text-sm ${mode === 'login' ? 'bg-white font-bold shadow-sm' : 'font-semibold text-slate-500'}`}>Entrar</button><button onClick={() => setMode('signup')} className={`rounded-lg px-3 py-2.5 text-sm ${mode === 'signup' ? 'bg-white font-bold shadow-sm' : 'font-semibold text-slate-500'}`}>Criar conta</button></div>
        {mode === 'login' ? <form onSubmit={handleLogin} className="mt-6 space-y-4"><label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">E-mail</span><input name="email" type="email" autoComplete="email" required placeholder="voce@empresa.com" className="field" value={email} onChange={e => setEmail(e.target.value)}/></label><label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Senha</span><span className="relative block"><input name="password" type={showLoginPass ? 'text' : 'password'} autoComplete="current-password" required minLength={6} placeholder="Sua senha" className="field pr-16"/><button type="button" onClick={() => setShowLoginPass(v => !v)} className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-500">{showLoginPass ? 'Ocultar' : 'Mostrar'}</button></span></label><div className="flex flex-wrap items-center justify-between gap-3 text-xs"><label className="flex items-center gap-2 text-slate-600"><input type="checkbox" name="remember" className="h-4 w-4 rounded border-slate-300 text-indigo-600"/> Lembrar de mim</label><button type="button" onClick={async () => {
          if (!email.trim()) {
            return notify('Informe seu e-mail para iniciar a recuperação.')
          }

          setLoading(true)

          const { error } = await supabase.auth.resetPasswordForEmail(
            email.trim(),
            {
              redirectTo: `${window.location.origin}/redefinir-senha`
            }
          )

          setLoading(false)

          if (error) {
            return notify(error.message)
          }

          notify('Enviamos um link de recuperação para seu e-mail!')
        }} className="font-semibold text-indigo-600">Esqueci minha senha</button></div><button disabled={loading} className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-60">{loading ? 'Acessando seu workspace...' : 'Entrar na conta →'}</button></form> : <form onSubmit={handleSignup} className="mt-6 space-y-4"><label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Nome completo</span><input name="name" type="text" autoComplete="name" required minLength={2} placeholder="Como podemos te chamar?" className="field"/></label><label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">E-mail profissional</span><input name="email" type="email" autoComplete="email" required placeholder="voce@empresa.com" className="field"/></label><label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-700">Crie uma senha</span><span className="relative block"><input name="password" type={showSignupPass ? 'text' : 'password'} autoComplete="new-password" required minLength={8} placeholder="Pelo menos 8 caracteres" className="field pr-16" value={signupPassword} onChange={e => setSignupPassword(e.target.value)}/><button type="button" onClick={() => setShowSignupPass(v => !v)} className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-500">{showSignupPass ? 'Ocultar' : 'Mostrar'}</button></span><span className="meter mt-2 flex gap-1">{[0,1,2,3].map(i => <span key={i} className={i < strength ? 'on' : ''}/>)}</span><span className="mt-1 block text-[11px] text-slate-400">{strengthText}</span></label><label className="flex items-start gap-2 text-xs leading-5 text-slate-500"><input type="checkbox" required className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"/> Concordo com os termos de uso e a política de privacidade.</label><button disabled={loading} className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-60">{loading ? 'Criando sua conta...' : 'Criar conta gratuita →'}</button></form>}
        <div className="relative my-6"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"/></div><div className="relative flex justify-center"><span className="bg-slate-50 px-3 text-xs text-slate-400">ou continue com</span></div></div>
        <Script src="https://accounts.google.com/gsi/client" onReady={iniciarGoogle} />
        <div ref={googleRef} className="flex min-h-[44px] w-full justify-center" />
      </div></div><p className="mx-auto w-full max-w-md text-center text-xs text-slate-400">© {new Date().getFullYear()} Fichilo</p></section>
    <aside className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between"><div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-indigo-600/30 blur-3xl"/><div className="absolute -bottom-40 -left-20 h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-3xl"/><div className="relative z-10"><span className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-indigo-200">● Prospecção com mais clareza</span><h2 className="mt-8 max-w-lg text-4xl font-extrabold leading-tight">Seu processo comercial merece um lugar só dele.</h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-300">Organize listas, personalize abordagens e acompanhe cada oportunidade com um fluxo simples.</p></div>
      <div className="relative z-10 my-10 rounded-2xl border border-white/10 bg-white/[.07] p-5 shadow-2xl backdrop-blur"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-300">Seu funil de prospecção</span><span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">Visão geral</span></div><div className="mt-5 grid grid-cols-3 gap-2"><div className="rounded-xl bg-white/5 p-3"><p className="text-[10px] text-slate-400">Novos</p><b className="mt-1 block text-2xl">32</b></div><div className="rounded-xl bg-white/5 p-3"><p className="text-[10px] text-slate-400">Contatados</p><b className="mt-1 block text-2xl">18</b></div><div className="rounded-xl bg-white/5 p-3"><p className="text-[10px] text-slate-400">Propostas</p><b className="mt-1 block text-2xl">06</b></div></div><div className="mt-4 space-y-3 text-xs text-slate-300"><p>● Importe e segmente suas listas <span className="float-right text-emerald-300">Pronto</span></p><p>● Registre cada abordagem <span className="float-right text-slate-400">Em andamento</span></p><p>● Acompanhe suas propostas <span className="float-right text-slate-400">Próximo passo</span></p></div></div>
      <div className="relative z-10"><div className="text-amber-300">★★★★★</div><blockquote className="mt-3 max-w-lg text-base leading-7 text-slate-200">“Uma rotina de prospecção organizada ajuda a manter a consistência e não deixar boas conversas para trás.”</blockquote><p className="mt-4 text-xs text-slate-400">— Texto ilustrativo, não é depoimento de cliente.</p></div></aside>
  </div>{notice && <div role="status" aria-live="polite" className="fixed bottom-5 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-2xl">{notice}</div>}</div>
}