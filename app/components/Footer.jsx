import { Target } from "lucide-react";

export default function Footer({ onAuth }) {
  return (
    <footer className="bg-slate-950 py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">

          <div>
            <b className="text-xl flex gap-2 items-center text-white">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                <Target size={20} />
              </div>
              Fichilo
            </b>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Organize sua prospecção, acompanhe conversas e mantenha oportunidades em movimento.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Produto</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><a href="#funcionalidades" className="hover:text-white">Funcionalidades</a></li>
              <li><a href="#como-funciona" className="hover:text-white">Como funciona</a></li>
              <li><a href="#planos" className="hover:text-white">Planos</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">Institucional</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#" onClick={e => {e.preventDefault();window.alert('Publique os Termos de uso antes do lançamento.')}} className="hover:text-white">
                  Termos de uso
                </a>
              </li>

              <li>
                <a href="#" onClick={e => {e.preventDefault();window.alert('Publique a Política de privacidade antes do lançamento.')}} className="hover:text-white">
                  Política de privacidade
                </a>
              </li>

              <li>
                <button onClick={() => onAuth('login')} className="hover:text-white">
                  Acessar minha conta
                </button>
              </li>

              <li>
                <a
                  href="mailto:fichilo.site@gmail.com"
                  className="hover:text-white"
                >
                  fichilo.site@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Lidero. Todos os direitos reservados.</span>
          <span>Feito para uma prospecção mais organizada.</span>
        </div>
      </div>
    </footer>
  );
}