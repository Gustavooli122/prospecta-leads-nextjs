
import { useState } from 'react'

import {
  ChevronRight as MessageCircle,
} from 'lucide-react'

import {
  STATUS,
  isBrazilianMobile,
} from '../lib/prospecta'

import PresenceBadge from './PresenceBadge'
import StatusSelect from './StatusSelect'

export default function KanbanView({
  leads,
  onOpenLead,
  onStatusChange,
}) {
  const [activeStatus, setActiveStatus] = useState(
    STATUS[0]?.id || 'novo'
  )

  if (!leads.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 text-center">
        <h3 className="text-sm font-bold text-slate-800">
          Seu funil está vazio
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Importe uma lista ou carregue dados de exemplo para começar.
        </p>
      </div>
    )
  }

  const getItems = (status) =>
    leads.filter((lead) => (lead.status || 'novo') === status.id)

  const renderCard = (lead) => (
    <article
      key={lead.id}
      className="min-w-0 overflow-hidden cursor-pointer rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
      onClick={() => onOpenLead(lead)}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <h4 className="min-w-0 break-words text-[11px] font-bold leading-snug text-slate-800">
          {lead.name}
        </h4>

        <span
          className={`shrink-0 text-[10px] font-bold ${
            lead.score >= 65
              ? 'text-emerald-600'
              : lead.score >= 40
                ? 'text-amber-600'
                : 'text-slate-400'
          }`}
        >
          {lead.score}
        </span>
      </div>

      <p className="mt-1 break-words text-[10px] text-slate-400">
        {lead.category}
      </p>

      <div className="mt-2 flex flex-wrap gap-1">
        <PresenceBadge value={lead.presence} />
      </div>

      <div
        className="mt-3"
        onClick={(event) => event.stopPropagation()}
      >
        <StatusSelect
          lead={lead}
          compact
          onChange={onStatusChange}
        />
      </div>

      <div className="mt-2 flex min-w-0 items-center justify-between gap-2">
        <span className="min-w-0 break-words text-[9px] text-slate-400">
          {lead.city || 'Local não informado'}
        </span>

        {isBrazilianMobile(lead.phone) && (
          <MessageCircle
            size={14}
            className="shrink-0 text-emerald-600"
          />
        )}
      </div>
    </article>
  )

  return (
    <div className="w-full min-w-0">

     
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-700">
            Etapa do funil
          </h3>

          <span className="text-[10px] text-slate-400">
            {getItems(STATUS.find(s => s.id === activeStatus) || STATUS[0]).length} leads
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-custom">
          {STATUS.map((status) => {
            const count = getItems(status).length
            const active = activeStatus === status.id

            return (
              <button
                key={status.id}
                onClick={() => setActiveStatus(status.id)}
                className={`
                  flex shrink-0 items-center gap-2 rounded-lg
                  border px-3 py-2 text-[11px] font-semibold
                  transition
                  ${
                    active
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'
                  }
                `}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? 'bg-white' : status.dot
                  }`}
                />

                {status.label}

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[9px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      

      
      <div className="space-y-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {getItems(
          STATUS.find(s => s.id === activeStatus) || STATUS[0]
        ).length ? (
          getItems(
            STATUS.find(s => s.id === activeStatus) || STATUS[0]
          ).map(renderCard)
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-xs text-slate-400">
            Nenhum lead nesta etapa
          </div>
        )}
      </div>

    </div>
  )
}
