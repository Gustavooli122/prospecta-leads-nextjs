import { ArrowRight} from 'lucide-react'

export default function Hero({ onAuth }) {
  return (
    <section id="inicio" className="overflow-hidden bg-gradient-to-b from-indigo-50/80 to-white pb-16 pt-32 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[.92fr_1.08fr] lg:px-8">
        <div className="max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 shadow-sm"><i className="h-2 w-2 rounded-full bg-emerald-500"/> Feito para Freelancers e Consultores B2B</span>
          <h1 className="mt-6 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">Transforme listas desorganizadas em <span className="text-indigo-600">clientes fechados.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">Centralize listas, importação de CSV, JSON e XLSX(excel) funil Kanban e scripts de abordagem em um só lugar — sem depender de CRMs complexos.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button onClick={() => onAuth('signup')} className="rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-600/20 hover:bg-indigo-700">Criar minha conta gratuita <ArrowRight className="ml-1 inline" size={16}/></button><a
  href="/dashboard?mode=guest"
  className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
>
  ▷  Entrar como convidado
</a></div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500"><span>✓ Comece grátis</span><span>✓ Sem cartão de crédito</span><span>✓ Feito para sua rotina</span></div>
        </div>
        <div id="demo" className="relative min-w-0"><div className="absolute -inset-5 rounded-[2rem] bg-indigo-200/50 blur-3xl"/>
        <div className="relative p-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
       <img src='/printDemo.png' className='object-cover'/>
        </div>
        </div>
      </div>
    </section>
  )
}
