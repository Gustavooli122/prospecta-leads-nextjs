'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  [
    'Quais formatos posso importar?',
    'Você pode importar arquivos CSV, JSON e XLSX(excel) — como listas e extrações de empresas do Google Maps — e organizar facilmente as colunas durante a importação.',
  ],
  
  [
    'Preciso saber mexer em CRM para usar?',
    'Não. O Prospecta foi criado justamente para substituir planilhas bagunçadas sem a complexidade de um CRM tradicional. Você importa sua lista, filtra os melhores leads e gera a mensagem para o WhatsApp em poucos cliques.',
  ],
  [
    'Funciona no celular?',
    'Sim. A interface é responsiva e funciona diretamente no navegador de celulares, tablets e computadores — ideal para continuar suas abordagens no WhatsApp de onde estiver.',
  ],
  [
    'O Prospecta é realmente gratuito?',
    'Sim. Durante esta fase de acesso antecipado, todos os recursos estão liberados gratuitamente e sem necessidade de cartão de crédito para você testar na sua rotina.',
  ],
  [
    'Como meus dados são protegidos?',
    'Suas listas de leads e mensagens pertencem exclusivamente à sua conta, com autenticação segura, controle de acesso individual e conformidade com a Política de Privacidade.',
  ],
  [
    'De onde eu pego os leads para importar?',
    'Você pode usar planilhas que já possui, exportar contatos do seu CRM atual ou utilizar extensões e ferramentas de coleta de dados públicos do Google Maps (como Instant Data Scraper ou semelhantes) para gerar um arquivo CSV e subir aqui em segundos.',
  ],
]


export default function Sections({ onAuth }) {
  const [openFaq, setOpenFaq] = useState(-1)
  return <>
    <section className="border-y border-slate-100 bg-slate-50 py-16 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-2xl text-center"><span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Menos improviso, mais clareza</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Chega de perder oportunidades no meio da bagunça.</h2><p className="mt-4 leading-7 text-slate-600">Saiba quem abordar, o que dizer e qual é o próximo passo.</p></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-rose-100 bg-white p-6 sm:p-8"><b className="text-sm text-rose-600">✕  Sem um processo organizado</b><ul className="mt-6 space-y-4 text-sm text-slate-600"><li>×  Planilhas diferentes e contatos duplicados.</li><li>×  Mensagens perdidas e follow-ups esquecidos.</li><li>×  Dificuldade para acompanhar negociações.</li></ul></article><article className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8"><b className="text-sm text-emerald-700">✓ Com o Fichilo</b><ul className="mt-6 space-y-4 text-sm text-slate-600"><li>✓ Listas e oportunidades centralizadas.</li><li>✓  Scripts prontos e histórico de abordagem.</li><li>✓ Funil visual para acompanhar cada lead.</li></ul></article></div>
    </div></section>

    <section id="funcionalidades" className="py-20 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-2xl"><span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Tudo conectado</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">As ferramentas certas para prospectar todos os dias.</h2><p className="mt-4 leading-7 text-slate-600">Organize seu processo comercial sem adicionar complexidade.</p></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['⇧','Importação rápida','Importe arquivos CSV e JSON para seu workspace com mapeamento simples.','bg-indigo-50 text-indigo-600'],['▦','Dashboard inteligente','Visualize empresas, contatos, presença digital e status sem poluição.','bg-sky-50 text-sky-600'],['▤','Funil Kanban visual','Organize leads entre novo, contatado, respondeu, proposta e fechado.','bg-emerald-50 text-emerald-600'],['✉','Scripts de abordagem','Personalize mensagens e inicie conversas pelo WhatsApp ou e-mail.','bg-amber-50 text-amber-600']].map(([icon,title,desc,style])=><article key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-xl"><span className={`grid h-11 w-11 place-items-center rounded-xl text-xl ${style}`}>{icon}</span><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></article>)}</div>
    </div></section>

    <section id="como-funciona" className="bg-slate-50 py-20 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="text-center"><span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Simples assim</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Do primeiro lead ao próximo cliente.</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[['01','Importe sua lista','Envie um arquivo CSV ou JSON, ou crie um workspace para organizar leads por nicho ou campanha.'],['02','Faça sua abordagem','Use scripts como ponto de partida, personalize e registre cada contato.'],['03','Acompanhe o funil','Visualize negociações no Kanban e saiba o próximo passo de cada oportunidade.']].map(([num,title,desc])=><article key={num} className="rounded-2xl border border-slate-200 bg-white p-7"><b className="text-4xl text-indigo-100">{num}</b><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></article>)}</div></div></section>

    <section id="planos" className="py-20 sm:py-24"><div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div className="text-center"><span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Planos transparentes</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Comece pequeno. Cresça no seu ritmo.</h2><p className="mt-4 text-slate-600">Escolha o plano que acompanha sua rotina.</p></div><div className="mt-10 grid gap-5 md:grid-cols-2">
      <article className="rounded-2xl border border-slate-200 p-7 sm:p-8"><p className="text-sm font-bold text-slate-500">VALIDAÇÃO</p><h3 className="mt-2 text-3xl font-extrabold">Grátis</h3><p className="mt-2 text-sm text-slate-600">Para testar e organizar suas primeiras oportunidades.</p><ul className="my-7 space-y-3 text-sm text-slate-600"><li>✓ Limite inicial de listas e leads</li><li>✓ Acesso ao Kanban</li><li>✓ Scripts básicos</li><li>✓ Organização de status</li></ul><button onClick={() => onAuth('signup')} className="w-full rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-bold hover:bg-slate-50">Começar grátis</button></article>
      </div><p className="mt-5 text-center text-xs text-slate-400">Limites e recursos finais serão definidos antes do lançamento comercial.</p></div></section>

    <section id="faq" className="bg-slate-50 py-20 sm:py-24"><div className="mx-auto max-w-3xl px-4 sm:px-6"><div className="text-center"><span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Dúvidas frequentes</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Perguntas sobre o Fichilo.</h2></div><div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">{faqs.map(([question,answer],index)=><div key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold">{question}<ChevronDown className={`chevron text-indigo-600 ${openFaq === index ? 'rotate-180' : ''}`} size={19}/></button>{openFaq === index && <div><p className="pb-5 text-sm leading-6 text-slate-600">{answer}</p></div>}</div>)}</div></div></section>
  </>
}
