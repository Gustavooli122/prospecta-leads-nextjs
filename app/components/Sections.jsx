'use client'
import { useState } from 'react'
import { ChevronDown, MessageCircle, Target, SlidersHorizontal, Kanban } from 'lucide-react'

const faqs = [
  [
    'Como funciona a mensagem automática no WhatsApp?',
    'Você cria seus modelos de mensagem usando variáveis como {empresa}, {cidade}, {categoria} e {diagnostico}. Ao clicar para chamar um lead, o Fichilo valida se o número é celular e abre o WhatsApp com o texto já personalizado para aquela empresa — sem precisar digitar ou copiar e colar nada.',
  ],
  [
    'O que é o diagnóstico e o score automático de oportunidades?',
    'Ao importar uma lista, o Fichilo analisa os dados de cada empresa e sinaliza pontos de melhoria como "Sem site próprio", "Só rede social", "Perfil Google não reivindicado", "Poucas fotos" ou "Nota abaixo de 4,5", dando uma pontuação para você abordar primeiro quem mais precisa do seu serviço.',
  ],
  [
    'Quais formatos de lista posso importar?',
    'Você pode importar arquivos CSV, JSON e XLSX (Excel) — como planilhas próprias ou extrações de empresas do Google Maps. Se quiser apenas conhecer o sistema, também pode carregar uma lista de demonstração com 1 clique.',
  ],
  [
    'Preciso saber mexer em CRM para usar?',
    'Não. O Fichilo foi feito para substituir planilhas bagunçadas sem a burocracia de um CRM tradicional. Você filtra os leads, dispara no WhatsApp, anota detalhes da conversa e atualiza o status entre Novo, Prioritário, Contatado, Respondeu, Proposta, Fechado ou Descartado.',
  ],
  [
    'Funciona no celular e no computador?',
    'Sim. O painel funciona direto no navegador do computador (integrando com WhatsApp Web/Desktop) ou no celular, permitindo continuar suas abordagens e anotações de onde estiver.',
  ],
  [
    'O Fichilo é gratuito mesmo? Precisa cadastrar cartão?',
    'Sim, durante esta fase de acesso antecipado todos os recursos estão liberados gratuitamente e sem cartão de crédito. Você pode até testar no Modo Convidado antes de criar sua conta.',
  ],
]

export default function Sections({ onAuth }) {
  const [openFaq, setOpenFaq] = useState(-1)

  const features = [
    {
      Icon: MessageCircle,
      title: 'WhatsApp em 1 clique',
      desc: 'Valida celulares automaticamente e abre o WhatsApp com seu script já adaptado para cada empresa.',
      style: 'bg-emerald-50 text-emerald-600',
    },
    {
      Icon: Target,
      title: 'Diagnóstico e Score',
      desc: 'Detecta leads sem site próprio, com perfil não reivindicado ou poucas fotos para você ter argumento de venda.',
      style: 'bg-indigo-50 text-indigo-600',
    },
    {
      Icon: SlidersHorizontal,
      title: 'Filtros inteligentes',
      desc: 'Separe rapidamente quem não tem site, tem nota baixa ou está em determinada cidade ou categoria.',
      style: 'bg-sky-50 text-sky-600',
    },
    {
      Icon: Kanban,
      title: 'Funil Kanban e Notas',
      desc: 'Mova leads entre Novo, Prioritário, Contatado, Respondeu e Fechado, salvando anotações de cada conversa.',
      style: 'bg-amber-50 text-amber-600',
    },
  ]

  return (
    <>
      <section className="border-y border-slate-100 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Menos trabalho braçal, mais respostas
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Pare de perder horas trocando nome de cliente na mão.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Transforme planilhas brutas em abordagens personalizadas e saiba exatamente quem já respondeu.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-rose-100 bg-white p-6 sm:p-8">
              <b className="text-sm text-rose-600">✕ Prospectando na planilha e no improviso</b>
              <ul className="mt-6 space-y-4 text-sm text-slate-600">
                <li>× Dar Ctrl+C / Ctrl+V e correr o risco de mandar o nome da empresa errada.</li>
                <li>× Abrir site por site para descobrir se o cliente precisa do seu serviço.</li>
                <li>× Esquecer quem já foi chamado, quem pediu retorno ou onde parou a conversa.</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-emerald-100 bg-white p-6 sm:p-8">
              <b className="text-sm text-emerald-700">✓ Prospectando com o Fichilo</b>
              <ul className="mt-6 space-y-4 text-sm text-slate-600">
                <li>✓ Link direto para o WhatsApp com {'{empresa}'}, {'{cidade}'} e {'{diagnostico}'} preenchidos.</li>
                <li>✓ Filtros rápidos por presença digital (sem site, só Instagram, nota no Google).</li>
                <li>✓ Controle claro por status (Contatado, Respondeu, Prioritário) e anotações por lead.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="funcionalidades" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Feito para velocidade
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tudo o que você precisa para abordar mais leads por dia.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Recursos pensados para quem prospecta todos os dias e não quer perder tempo configurando ferramentas pesadas.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ Icon, title, desc, style }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${style}`}>
                  <Icon size={22} strokeWidth={2} />
                </span>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Fluxo direto ao ponto
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Da planilha bruta ao contato enviado em minutos.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              [
                '01',
                'Suba sua lista (CSV, JSON ou Excel)',
                'Importe seus leads ou carregue nossa lista de exemplo. O sistema organiza os dados e calcula o potencial de cada empresa automaticamente.',
              ],
              [
                '02',
                'Filtre e dispare no WhatsApp',
                'Filtre as melhores oportunidades, escolha seu script e clique para abrir o WhatsApp com o nome e o diagnóstico do lead já na mensagem.',
              ],
              [
                '03',
                'Registre o status e anotações',
                'Marque quem foi Contatado, quem Respondeu ou salve como Prioritário, mantendo anotações e histórico no painel ou no Kanban.',
              ],
            ].map(([num, title, desc]) => (
              <article key={num} className="rounded-2xl border border-slate-200 bg-white p-7">
                <b className="text-4xl text-indigo-100">{num}</b>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Acesso antecipado
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Teste na sua rotina sem pagar nada.
            </h2>
            <p className="mt-4 text-slate-600">
              Estamos validando o Fichilo com freelancers e consultores reais.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-lg">
            <article className="rounded-2xl border border-indigo-200 bg-white p-7 shadow-lg shadow-indigo-950/5 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-indigo-600">ACESSO ANTECIPADO</p>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Liberado
                </span>
              </div>
              <h3 className="mt-2 text-3xl font-extrabold">Grátis</h3>
              <p className="mt-2 text-sm text-slate-600">
                Use todas as funcionalidades para prospectar seus clientes hoje mesmo.
              </p>
              <ul className="my-7 space-y-3 text-sm text-slate-600">
                <li>✓ Importação de CSV, JSON e XLSX + lista de exemplo</li>
                <li>✓ Diagnóstico automático e Score de oportunidade</li>
                <li>✓ Scripts personalizáveis com envio direto no WhatsApp</li>
                <li>✓ Filtros avançados, Kanban, status e anotações por lead</li>
              </ul>
              <button
                onClick={() => onAuth('signup')}
                className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700"
              >
                Começar grátis agora
              </button>
            </article>
          </div>
          <p className="mt-5 text-center text-xs text-slate-400">
            Não pedimos cartão de crédito. Você também pode testar no Modo Convidado.
          </p>
        </div>
      </section>

      <section id="faq" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Dúvidas frequentes
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Perguntas sobre o Fichilo.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
            {faqs.map(([question, answer], index) => (
              <div key={question}>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold"
                >
                  {question}
                  <ChevronDown
                    className={`chevron text-indigo-600 ${openFaq === index ? 'rotate-180' : ''}`}
                    size={19}
                  />
                </button>
                {openFaq === index && (
                  <div>
                    <p className="pb-5 text-sm leading-6 text-slate-600">{answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
