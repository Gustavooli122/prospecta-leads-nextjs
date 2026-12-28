
'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function RedefinirSenha() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (password.length < 8) {
      return setNotice('A senha precisa ter pelo menos 8 caracteres.')
    }

    if (password !== confirmPassword) {
      return setNotice('As senhas não são iguais.')
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password
    })

    setLoading(false)

    if (error) {
      return setNotice(error.message)
    }

    setNotice('Senha alterada com sucesso!')

    setTimeout(() => {
      window.location.href = '/login'
    }, 2000)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="text-2xl font-bold text-slate-900">
          Redefinir senha
        </h1>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold">
            Nova senha
          </span>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="field"
            placeholder="Nova senha"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold">
            Confirmar senha
          </span>
          <input
            type="password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            className="field"
            placeholder="Confirme a nova senha"
          />
        </label>

        <button
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 p-3 font-bold text-white disabled:opacity-60"
        >
          {loading ? 'Salvando...' : 'Alterar senha'}
        </button>

        {notice && (
          <p className="text-sm text-slate-600">{notice}</p>
        )}
      </form>
    </main>
  )
}
