
"use client";

import { useState } from "react";

export default function HeaderLand() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 glass">

      <nav
        className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >

        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200"><Target size={20}/></div>

          <b className="text-xl tracking-tight">
            Fichilo<span className="text-indigo-600">.</span>
          </b>
        </a>

        {/* Links desktop */}
        <div className="hidden items-center gap-8 md:flex">
          <a className="text-sm text-slate-600 hover:text-indigo-600" href="#funcionalidades">
            Funcionalidades
          </a>

          <a className="text-sm text-slate-600 hover:text-indigo-600" href="#como-funciona">
            Como funciona
          </a>

          <a className="text-sm text-slate-600 hover:text-indigo-600" href="#planos">
            Acesso Grátis
          </a>

          <a className="text-sm text-slate-600 hover:text-indigo-600" href="#faq">
            FAQ
          </a>
        </div>

        {/* Botões desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            data-auth="login"
            className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600"
          >
            Entrar
          </button>

          <button
            data-auth="signup"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"
          >
            Começar grátis
          </button>
        </div>

        {/* Botão menu mobile */}
        <button
          id="menuBtn"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto(!menuAberto)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-xl md:hidden"
        >
          {menuAberto ? "✕" : "☰"}
        </button>

      </nav>

      {/* Menu mobile */}
      <div
        id="mobileMenu"
        className={`${
          menuAberto ? "block" : "hidden"
        } border-t border-slate-200 bg-white px-4 py-3 shadow-xl md:hidden`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1">

          <a
            className="rounded-lg px-3 py-3 text-sm"
            href="#funcionalidades"
            onClick={() => setMenuAberto(false)}
          >
            Funcionalidades
          </a>

          <a
            className="rounded-lg px-3 py-3 text-sm"
            href="#como-funciona"
            onClick={() => setMenuAberto(false)}
          >
            Como funciona
          </a>

          <a
            className="rounded-lg px-3 py-3 text-sm"
            href="#planos"
            onClick={() => setMenuAberto(false)}
          >
            Planos
          </a>

          <a
            className="rounded-lg px-3 py-3 text-sm"
            href="#faq"
            onClick={() => setMenuAberto(false)}
          >
            FAQ
          </a>

          {/* Botões mobile */}
          <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">

            <button
              data-auth="login"
              className="rounded-xl border border-slate-200 py-3 text-sm font-semibold"
            >
              Entrar
            </button>

            <button
              data-auth="signup"
              className="rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white"
            >
              Criar conta
            </button>

          </div>
        </div>
      </div>

    </header>
  );
}
