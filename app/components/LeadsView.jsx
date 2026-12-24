import { useMemo, useState } from 'react'

import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'
import {
  STATUS, formatNumber, whatsappUrl, getLocationText, interpolateTemplate} from '../lib/prospecta'


import EmptyState from './EmptyState'

import PresenceBadge from './PresenceBadge'
import PriorityBadge from './PriorityBadge'
import DiagnosticBadges from './DiagnosticBadges'
import StatusSelect from './StatusSelect'

const EMPTY_FILTERS = { search: '', category: '', location: '', minRating: '', presence: '', status: '' }

export default function LeadsView({ leads, templates, activeTemplateId, setActiveTemplateId, filters, setFilters, onImport, onExample, onExport, onOpenLead, onStatusChange }) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const categories = useMemo(() => [...new Set(leads.map((lead) => lead.category).filter((value) => value && value !== 'Não informado'))].sort((a, b) => a.localeCompare(b, 'pt-BR')), [leads])
  const filtered = useMemo(() => leads.filter((lead) => {
    const searchHaystack = [lead.name, lead.category, lead.address, lead.neighborhood, lead.city, lead.state, lead.phone, lead.website].join(' ').toLowerCase()
    if (filters.search && !searchHaystack.includes(filters.search.toLowerCase().trim())) return false
    if (filters.category && lead.category !== filters.category) return false
    if (filters.location && ![lead.city, lead.state, lead.neighborhood, lead.address].join(' ').toLowerCase().includes(filters.location.toLowerCase().trim())) return false
    if (filters.minRating && Number(lead.rating || 0) < Number(filters.minRating)) return false
    if (filters.presence && lead.presence !== filters.presence) return false
    if (filters.status && lead.status !== filters.status) return false
    return true
  }), [leads, filters])
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * pageSize
  const visible = filtered.slice(start, start + pageSize)
  const changeFilter = (name, value) => { setFilters((current) => ({ ...current, [name]: value })); setPage(1) }
  const clearFilters = () => { setFilters({ ...EMPTY_FILTERS }); setPage(1) }
  const template = templates.find((item) => item.id === activeTemplateId) || templates[0]

  if (!leads.length) return <EmptyState onImport={onImport} onExample={onExample}/>

  return <>
    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div><h2 className="text-sm font-bold text-slate-800">Lista de prospecção</h2><p className="mt-1 text-[11px] text-slate-400">Filtre oportunidades, priorize empresas e acompanhe cada abordagem.</p></div>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:flex"><button type="button" onClick={onExample} className="dash-btn dash-btn-secondary"><WandSparkles size={15}/> Dados de exemplo</button><button type="button" onClick={onImport} className="dash-btn dash-btn-primary"><FileUp size={15}/> Importar JSON</button></div>
    </div>

    <div className="mb-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <label className="relative sm:col-span-2"><span className="sr-only">Buscar leads</span><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input className="dash-field pl-9" placeholder="Buscar empresa, telefone, endereço..." value={filters.search} onChange={(event) => changeFilter('search', event.target.value)}/></label>
        <select className="dash-field" value={filters.category} onChange={(event) => changeFilter('category', event.target.value)}><option value="">Todas as categorias</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>
        <input className="dash-field" placeholder="Cidade, UF ou bairro" value={filters.location} onChange={(event) => changeFilter('location', event.target.value)}/>
        <select className="dash-field" value={filters.minRating} onChange={(event) => changeFilter('minRating', event.target.value)}><option value="">Qualquer avaliação</option><option value="3">Nota mínima 3,0</option><option value="4">Nota mínima 4,0</option><option value="4.5">Nota mínima 4,5</option></select>
        <select className="dash-field" value={filters.presence} onChange={(event) => changeFilter('presence', event.target.value)}><option value="">Toda presença digital</option><option value="none">Sem site</option><option value="social">Só Instagram / Link Bio</option><option value="own">Site próprio</option></select>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center"><select className="dash-field min-w-[150px] sm:w-auto" value={filters.status} onChange={(event) => changeFilter('status', event.target.value)}><option value="">Todos os status</option>{STATUS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><button type="button" onClick={clearFilters} className="dash-btn dash-btn-ghost !px-2 !text-[11px]"><RotateCcw size={14}/> Limpar filtros</button></div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center"><label className="text-[10px] font-medium text-slate-400">Script do WhatsApp</label><select className="dash-field sm:max-w-[210px]" value={activeTemplateId || ''} onChange={(event) => setActiveTemplateId(event.target.value)}>{templates.length ? templates.map((item) => <option key={item.id} value={item.id}>{item.name}</option>) : <option value="">Nenhum script cadastrado</option>}</select><button type="button" onClick={onExport} className="dash-btn dash-btn-secondary"><Download size={15}/> Exportar CSV</button></div>
      </div>
    </div>

    {!filtered.length ? <div className="rounded-xl border border-slate-200 bg-white p-10 text-center"><div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-400"><FilterX size={21}/></div><h3 className="mt-3 text-sm font-bold">Nenhum lead encontrado</h3><p className="mt-1 text-xs text-slate-400">Tente ajustar os filtros ou use “Limpar filtros”.</p><button type="button" onClick={clearFilters} className="dash-btn dash-btn-secondary mt-4">Limpar filtros</button></div> : <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="hidden overflow-x-auto xl:block"><table className="w-full text-left"><thead className="bg-slate-50"><tr className="text-[9px] uppercase tracking-[.08em] text-slate-400"><th className="px-4 py-3 font-bold">Empresa / diagnóstico</th><th className="px-3 py-3 font-bold">Localização</th><th className="px-3 py-3 font-bold">Reputação</th><th className="px-3 py-3 font-bold">Presença / score</th><th className="px-3 py-3 font-bold">Etapa do funil</th><th className="px-3 py-3 font-bold">Ação</th></tr></thead><tbody>
        {visible.map((lead) => { const message = template ? interpolateTemplate(template.content, lead) : 'Olá!'; const link = whatsappUrl(lead.phone, message); return <tr key={lead.id} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50/70" onClick={() => onOpenLead(lead)}>
          <td className="px-4 py-3"><div className="max-w-[230px] truncate text-xs font-semibold text-slate-800">{lead.name}</div><div className="mt-1 max-w-[230px] truncate text-[10px] text-slate-400">{lead.category}</div><div className="mt-1.5"><DiagnosticBadges lead={lead} limit={2}/></div></td>
          <td className="px-3 py-3"><div className="max-w-[180px] truncate text-[11px] text-slate-600">{getLocationText(lead)}</div><div className="mt-1">{link ? <a href={link} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="text-[10px] text-emerald-700 hover:underline">{lead.phone}</a> : <span className="text-[10px] text-slate-400">{lead.phone || 'Telefone não informado'}</span>}</div></td>
          <td className="px-3 py-3"><div className="text-xs font-semibold text-slate-700">{lead.rating ? `★ ${Number(lead.rating).toFixed(1).replace('.', ',')}` : '—'}</div><div className="mt-1 text-[10px] text-slate-400">{formatNumber(lead.reviewsCount)} avaliações</div></td>
          <td className="px-3 py-3"><PresenceBadge value={lead.presence}/><div className="mt-1.5"><PriorityBadge score={lead.score}/></div></td>
          <td className="px-3 py-3" onClick={(event) => event.stopPropagation()}><StatusSelect lead={lead} onChange={onStatusChange}/></td>
          <td className="px-3 py-3" onClick={(event) => event.stopPropagation()}>{link ? <a className="dash-btn !min-h-8 !px-2.5 !py-1.5 !text-[10px] !text-white !bg-emerald-600 hover:!bg-emerald-700" href={link} target="_blank" rel="noreferrer"><MessageCircle size={14}/> Chamar</a> : <span className="text-[10px] text-slate-400">Sem celular válido</span>}</td>
        </tr> })}
      </tbody></table></div>

      <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-2 xl:hidden">{visible.map((lead) => { const message = template ? interpolateTemplate(template.content, lead) : 'Olá!'; const link = whatsappUrl(lead.phone, message); return <article key={lead.id} onClick={() => onOpenLead(lead)} className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm hover:border-indigo-200">
        <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="text-xs font-bold leading-snug text-slate-800">{lead.name}</h3><p className="mt-1 text-[10px] text-slate-400">{lead.category}</p></div><PriorityBadge score={lead.score}/></div>
        <div className="mt-2 flex flex-wrap items-center gap-2"><PresenceBadge value={lead.presence}/><span className="text-[10px] text-slate-500">{lead.rating ? `★ ${Number(lead.rating).toFixed(1).replace('.', ',')}` : 'Sem nota'} · {formatNumber(lead.reviewsCount)} avaliações</span></div>
        <p className="mt-2 text-[10px] text-slate-500"><MapPin size={12} className="mr-1 inline-block"/>{getLocationText(lead)}</p>
        <div className="mt-1 text-[10px] text-slate-500">{lead.phone || 'Telefone não informado'}</div><div className="mt-2"><DiagnosticBadges lead={lead}/></div>
        <div className="mt-3 grid grid-cols-2 gap-2" onClick={(event) => event.stopPropagation()}><StatusSelect lead={lead} compact onChange={onStatusChange}/>{link ? <a className="dash-btn !min-h-9 !bg-emerald-600 !px-2 !text-white hover:!bg-emerald-700" href={link} target="_blank" rel="noreferrer"><MessageCircle size={14}/> WhatsApp</a> : <span className="text-[10px] text-slate-400">Sem celular válido</span>}</div>
      </article> })}</div>
      <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-3 sm:flex-row sm:items-center"><div className="text-[10px] text-slate-400">{formatNumber(start + 1)}–{formatNumber(Math.min(start + pageSize, filtered.length))} de {formatNumber(filtered.length)} leads</div><div className="flex flex-wrap items-center gap-2"><label className="text-[10px] text-slate-400">Por página</label><select className="dash-field !w-[76px] !py-1.5" value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option><option value={100}>100</option></select><button type="button" disabled={safePage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="dash-page-button"><ChevronLeft size={15}/></button><span className="text-[10px] tabular-nums text-slate-500">{safePage} / {totalPages}</span><button type="button" disabled={safePage >= totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="dash-page-button"><ChevronRightIcon size={15}/></button></div></div>
    </div>}
  </>
}
