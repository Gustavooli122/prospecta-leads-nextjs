'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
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
  STORAGE_KEY, STATUS, EXAMPLE_LEADS, uid, formatNumber,
  formatDate, isBrazilianMobile, whatsappUrl, safeHttpUrl,
  getDiagnostics, normalizeLead, extractLeadArray,
  getLocationText, interpolateTemplate, normalizeOpeningHours,
  makeInitialDatabase, normalizeDatabase,
} from '../lib/prospecta'

const VIEW_META = {
  leads: { title: 'Dashboard de prospecção', breadcrumb: 'Leads' },
  kanban: { title: 'Funil de vendas', breadcrumb: 'Funil Kanban' },
  scripts: { title: 'Biblioteca de scripts', breadcrumb: 'Scripts de abordagem' },
  import: { title: 'Importar oportunidades', breadcrumb: 'Importar lista' },
}

const EMPTY_FILTERS = { search: '', category: '', location: '', minRating: '', presence: '', status: '' }

function Badge({ children, tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-600', indigo: 'bg-indigo-50 text-indigo-700',
    amber: 'bg-amber-50 text-amber-700', sky: 'bg-sky-50 text-sky-700',
    violet: 'bg-violet-50 text-violet-700', emerald: 'bg-emerald-50 text-emerald-700',
    rose: 'bg-rose-50 text-rose-700',
  }
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${tones[tone] || tones.slate}`}>{children}</span>
}

function PresenceBadge({ value }) {
  const data = value === 'none'
    ? ['Sem site', 'rose']
    : value === 'social'
      ? ['Só rede social / link bio', 'amber']
      : value === 'own'
        ? ['Site próprio', 'emerald']
        : ['Não identificado', 'slate']
  return <Badge tone={data[1]}>{data[0]}</Badge>
}

function PriorityBadge({ score }) {
  const tone = score >= 65 ? 'emerald' : score >= 40 ? 'amber' : 'slate'
  const label = score >= 65 ? 'Alta oportunidade' : score >= 40 ? 'Média oportunidade' : 'Baixa oportunidade'
  return <Badge tone={tone}>{label} · {score}</Badge>
}

function StatusSelect({ lead, onChange, compact = false }) {
  return (
    <select
      className={`dash-status-select ${compact ? 'w-full max-w-full' : ''}`}
      aria-label={`Status de ${lead.name}`}
      value={lead.status || 'novo'}
      onChange={(event) => onChange(lead.id, event.target.value)}
      onClick={(event) => event.stopPropagation()}
    >
      {STATUS.map((status) => <option key={status.id} value={status.id}>{status.label}</option>)}
    </select>
  )
}

function DiagnosticBadges({ lead, limit = 3 }) {
  const tones = { amber: 'amber', violet: 'violet', slate: 'slate', rose: 'rose', emerald: 'emerald' }
  return <div className="flex flex-wrap gap-1">{(lead.diagnostics || getDiagnostics(lead)).slice(0, limit).map((item, index) => <Badge key={`${item.label}-${index}`} tone={tones[item.tone]}>{item.label}</Badge>)}</div>
}

function StatsCards({ leads, workspaceName }) {
  const total = leads.length
  const high = leads.filter((lead) => lead.score >= 65).length
  const contacted = leads.filter((lead) => ['contatado', 'respondeu', 'proposta', 'fechado'].includes(lead.status)).length
  const negotiating = leads.filter((lead) => ['proposta', 'fechado'].includes(lead.status)).length
  const cards = [
    { label: 'Total de leads', value: total, hint: workspaceName || 'Selecione uma lista', icon: Users, color: 'indigo', trend: 'Base atual' },
    { label: 'Alta oportunidade', value: high, hint: total ? `${Math.round(high / total * 100)}% da lista` : 'Importe dados para começar', icon: Zap, color: 'amber', trend: 'Score ≥ 65' },
    { label: 'Contatados', value: contacted, hint: total ? `${Math.round(contacted / total * 100)}% do total` : 'Aguardando prospecção', icon: Send, color: 'sky', trend: 'Em conversa' },
    { label: 'Em negociação / fechados', value: negotiating, hint: 'Proposta enviada ou ganho', icon: Trophy, color: 'emerald', trend: 'Etapas finais' },
  ]
  return <section className="mb-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">{cards.map((card) => {
    const Icon = card.icon
    return <article key={card.label} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-100/60 md:p-4">
      <div className="flex items-center justify-between gap-2"><span className="text-[10px] font-semibold text-slate-500 md:text-[11px]">{card.label}</span><span className={`flex h-7 w-7 items-center justify-center rounded-lg dash-icon-${card.color}`}><Icon size={16}/></span></div>
      <div className="mt-2 flex items-end justify-between gap-2"><strong className="text-2xl leading-none tracking-tight text-slate-900 md:text-[27px]">{formatNumber(card.value)}</strong><span className="hidden text-[9px] font-semibold text-slate-400 md:inline">{card.trend}</span></div>
      <p className="mt-2 truncate text-[9px] text-slate-400 md:text-[10px]">{card.hint}</p>
    </article>
  })}</section>
}

function Sidebar({ view, setView, collapsed, setCollapsed, mobileOpen, setMobileOpen, workspace, leadsCount, workspaces, onSwitchWorkspace, onDeleteWorkspace }) {
  const [workspaceMenu, setWorkspaceMenu] = useState(false)
  const nav = [
    { id: 'leads', label: 'Dashboard / Leads', icon: LayoutDashboard },
    { id: 'kanban', label: 'Funil Kanban', icon: Columns3 },
    { id: 'scripts', label: 'Scripts de abordagem', icon: MessageSquareText, section: 'Ferramentas' },
    { id: 'import', label: 'Importar lista', icon: FileUp },
  ]
  return <>
    {mobileOpen && <button type="button" aria-label="Fechar menu" className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
    <aside className={`dash-sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="flex h-[72px] items-center gap-3 border-b border-slate-100 px-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200"><Target size={20}/></div>
        <div className="brand-copy min-w-0"><div className="text-[17px] font-extrabold leading-tight tracking-tight text-slate-900">Prospecta</div><div className="text-[10px] font-medium tracking-wide text-slate-400">PAINEL DE PROSPECÇÃO</div></div>
      </div>

      <div className="px-3 pb-2 pt-5">
        <div className="nav-label mb-2 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">Workspace</div>
        <button type="button" onClick={() => setWorkspaceMenu((value) => !value)} className="workspace-block flex w-full items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-left hover:bg-slate-50">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-violet-50 text-violet-600"><Layers size={15}/></span>
          <span className="workspace-copy min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-slate-700">{workspace?.name || 'Nenhuma lista'}</span><span className="block text-[10px] text-slate-400">{formatNumber(leadsCount)} empresas</span></span>
          <ChevronsUpDown className="workspace-copy text-slate-400" size={14}/>
        </button>
        {workspaceMenu && <div className="mt-2 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
          <p className="px-2 py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">Suas listas</p>
          {workspaces.length ? workspaces.map((item) => <button key={item.id} type="button" onClick={() => { onSwitchWorkspace(item.id); setWorkspaceMenu(false); setMobileOpen(false) }} className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left hover:bg-slate-50"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-50 text-indigo-600"><Layers size={12}/></span><span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-slate-700">{item.name}</span>{item.id === workspace?.id && <Check size={14} className="text-indigo-600"/>}</button>) : <p className="px-2 py-3 text-[10px] text-slate-400">Nenhuma lista criada.</p>}
          <div className="mt-1 border-t border-slate-100 pt-1"><button type="button" onClick={() => { setView('import'); setWorkspaceMenu(false); setMobileOpen(false) }} className="w-full rounded-md px-2 py-2 text-left text-[11px] font-semibold text-indigo-600 hover:bg-indigo-50">+ Criar / importar lista</button>{workspace && <button type="button" onClick={() => { onDeleteWorkspace(); setWorkspaceMenu(false) }} className="w-full rounded-md px-2 py-2 text-left text-[11px] text-rose-600 hover:bg-rose-50">Excluir lista atual</button>}</div>
        </div>}
      </div>

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pt-3">
        <div className="nav-label mb-2 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">Prospecção</div>
        {nav.map((item) => {
          const Icon = item.icon
          return <div key={item.id}>
            {item.section && <div className="nav-label mb-2 mt-5 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">{item.section}</div>}
            <button type="button" onClick={() => { setView(item.id); setMobileOpen(false) }} className={`dash-nav-link ${view === item.id ? 'active' : ''}`} title={collapsed ? item.label : undefined}><Icon size={18}/><span className="nav-label">{item.label}</span></button>
          </div>
        })}
      </nav>

      <div className="workspace-block mx-3 mb-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
        <div className="flex items-center gap-2 text-slate-500"><Database size={15}/><span className="nav-label text-[10px] font-semibold">Armazenamento local</span></div>
        <p className="sidebar-footer-copy mt-1.5 text-[10px] leading-relaxed text-slate-400">Seus dados ficam neste navegador enquanto o MVP não estiver conectado a um banco.</p>
      </div>
      <div className="flex h-14 items-center justify-between border-t border-slate-100 px-4">
        <div className="flex min-w-0 items-center gap-2"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">G</div><div className="sidebar-footer-copy min-w-0"><div className="text-[11px] font-semibold text-slate-700">Meu Prospecta</div><div className="text-[10px] text-slate-400">Plano de validação</div></div></div>
        <button type="button" onClick={() => { if (window.innerWidth < 1024) setMobileOpen(false); else setCollapsed((value) => !value) }} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100" title="Recolher menu"><PanelLeftClose size={17}/></button>
      </div>
    </aside>
  </>
}

function EmptyState({ onImport, onExample }) {
  return <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm md:px-14">
    <div className="empty-dash mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-sm"><Users size={21}/></div></div>
    <h3 className="mt-5 text-base font-bold text-slate-800">Sua primeira lista começa aqui</h3>
    <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-400 md:text-sm">Importe um JSON do Google Maps ou carregue os dados de exemplo para conhecer o Prospecta.</p>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2"><button type="button" className="dash-btn dash-btn-primary" onClick={onImport}><FileUp size={15}/> Importar JSON</button><button type="button" className="dash-btn dash-btn-secondary" onClick={onExample}><WandSparkles size={15}/> Carregar exemplo</button></div>
  </div>
}

function LeadsView({ leads, templates, activeTemplateId, setActiveTemplateId, filters, setFilters, onImport, onExample, onExport, onOpenLead, onStatusChange }) {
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

function KanbanView({ leads, onOpenLead, onStatusChange }) {
  if (!leads.length) return <div className="rounded-xl border border-slate-200 bg-white p-10 text-center"><h3 className="text-sm font-bold text-slate-800">Seu funil está vazio</h3><p className="mt-1 text-xs text-slate-400">Importe uma lista ou carregue dados de exemplo para começar.</p></div>
  return <div className="dash-kanban-board">{STATUS.map((status) => {
    const items = leads.filter((lead) => (lead.status || 'novo') === status.id)
    return <section key={status.id} className="dash-kanban-column"><div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${status.dot}`}/><h3 className="text-[11px] font-bold text-slate-700">{status.label}</h3></div><span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-400">{items.length}</span></div><div className="space-y-2">{items.length ? items.map((lead) => <article key={lead.id} className="cursor-pointer rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:border-indigo-200 hover:shadow-md" onClick={() => onOpenLead(lead)}><div className="flex items-start justify-between gap-2"><h4 className="text-[11px] font-bold leading-snug text-slate-800">{lead.name}</h4><span className={`text-[10px] font-bold ${lead.score >= 65 ? 'text-emerald-600' : lead.score >= 40 ? 'text-amber-600' : 'text-slate-400'}`}>{lead.score}</span></div><p className="mt-1 text-[10px] text-slate-400">{lead.category}</p><div className="mt-2 flex flex-wrap gap-1"><PresenceBadge value={lead.presence}/></div><div className="mt-3" onClick={(event) => event.stopPropagation()}><StatusSelect lead={lead} compact onChange={onStatusChange}/></div><div className="mt-2 flex items-center justify-between"><span className="text-[9px] text-slate-400">{lead.city || 'Local não informado'}</span>{isBrazilianMobile(lead.phone) && <MessageCircle size={14} className="text-emerald-600"/>}</div></article>) : <div className="rounded-lg border border-dashed border-slate-300 p-5 text-center text-[10px] text-slate-400">Nenhum lead nesta etapa</div>}</div></section>
  })}</div>
}

function ScriptsView({ templates, activeTemplateId, onNew, onEdit, onDelete, onActivate }) {
  return <>
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-sm font-bold">Meus scripts</h2><p className="mt-1 text-[11px] text-slate-400">Personalize mensagens com dados de cada empresa. O script ativo é usado nos atalhos de WhatsApp.</p></div><button type="button" onClick={onNew} className="dash-btn dash-btn-primary"><Plus size={15}/> Criar script</button></div>
    {templates.length ? <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">{templates.map((template) => <article key={template.id} className={`rounded-xl border bg-white p-4 shadow-sm ${template.id === activeTemplateId ? 'border-indigo-300 ring-1 ring-indigo-100' : 'border-slate-200'}`}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-xs font-bold text-slate-800">{template.name}</h3>{template.id === activeTemplateId && <Badge tone="indigo">Script ativo</Badge>}</div><p className="mt-1 text-[10px] text-slate-400">{template.category || 'Personalizado'}</p></div><div className="flex items-center gap-1"><button type="button" onClick={() => onEdit(template)} title="Editar" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><Pencil size={15}/></button><button type="button" onClick={() => onDelete(template)} title="Excluir" className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15}/></button></div></div><p className="mt-3 whitespace-pre-line rounded-lg border border-slate-100 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">{template.content}</p><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-1">{['empresa', 'cidade', 'categoria', 'diagnostico'].map((value) => <Badge key={value}>{`{${value}}`}</Badge>)}</div>{template.id === activeTemplateId ? <span className="text-[10px] font-semibold text-emerald-600">Usado nos atalhos</span> : <button type="button" onClick={() => onActivate(template.id)} className="dash-btn dash-btn-secondary !min-h-8 !py-1.5">Usar este script</button>}</div></article>)}</div> : <div className="rounded-xl border border-slate-200 bg-white p-10 text-center"><p className="text-sm font-semibold">Nenhum script cadastrado</p><button type="button" onClick={onNew} className="dash-btn dash-btn-primary mt-3">Criar primeiro script</button></div>}
    <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50 p-4"><div className="flex items-start gap-2"><Sparkles size={16} className="mt-0.5 text-indigo-600"/><div><p className="text-[11px] font-bold text-indigo-900">Dica de personalização</p><p className="mt-1 text-[10px] leading-relaxed text-indigo-700">Use <strong>{'{empresa}'}</strong>, <strong>{'{cidade}'}</strong>, <strong>{'{categoria}'}</strong> e <strong>{'{diagnostico}'}</strong>. O Prospecta substitui essas variáveis automaticamente antes de abrir o WhatsApp.</p></div></div></div>
  </>
}

function ImportView({ onImportData, onExample, toast }) {
  const [listName, setListName] = useState('')
  const [jsonText, setJsonText] = useState('')
  const [fileName, setFileName] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useCallback((node) => { if (node) node.setAttribute('aria-label', 'Selecionar arquivo CSV ou JSON') }, [])

  async function readFile(file) {
    if (!file) return
    const isJson = file.name.toLowerCase().endsWith('.json') || file.type === 'application/json'
    const isCsv = file.name.toLowerCase().endsWith('.csv') || file.type === 'text/csv'
    if (!isJson && !isCsv) {
      toast('Selecione um arquivo .json ou .csv.', 'error')
      return
    }
    try {
      setJsonText(await file.text())
      setFileName(file.name)
      if (!listName.trim()) setListName(file.name.replace(/\.(json|csv)$/i, '').replace(/[_-]+/g, ' '))
    } catch {
      toast('Não foi possível ler o arquivo.', 'error')
    }
  }

  return <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5 xl:col-span-3">
      <div className="mb-5 flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><FileJson size={20}/></div><div><h2 className="text-sm font-bold">Importar arquivo CSV ou JSON</h2><p className="mt-1 text-[11px] text-slate-400">Compatível com exports do Apify e estruturas comuns de Google Maps.</p></div></div>
      <label className="mb-1.5 block text-[11px] font-semibold text-slate-600" htmlFor="prospecta-list-name">Nome desta lista / nicho</label><input id="prospecta-list-name" className="dash-field mb-4" placeholder="Ex.: Dentistas MS, Clínicas de estética..." value={listName} onChange={(event) => setListName(event.target.value)}/>
      <input ref={fileInputRef} id="prospecta-json-file" type="file" accept=".json,.csv,application/json,text/csv" className="hidden" onChange={(event) => readFile(event.target.files?.[0])}/>
      <button type="button" onClick={() => document.getElementById('prospecta-json-file')?.click()} onDragOver={(event) => { event.preventDefault(); setIsDragging(true) }} onDragLeave={() => setIsDragging(false)} onDrop={(event) => { event.preventDefault(); setIsDragging(false); readFile(event.dataTransfer.files?.[0]) }} className={`dash-dropzone w-full rounded-xl p-6 text-center md:p-8 ${isDragging ? 'dragover' : ''}`}>
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><UploadCloud size={21}/></span><span className="mt-3 block text-xs font-bold text-slate-700">Arraste seu arquivo CSV ou JSON até aqui</span><span className="mt-1 block text-[10px] text-slate-400">ou clique para selecionar no computador</span><span className="mt-3 block text-[10px] font-semibold text-indigo-600">{fileName}</span>
      </button>
      <div className="my-4 flex items-center gap-3"><div className="h-px flex-1 bg-slate-100"/><span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">ou cole um CSV / JSON</span><div className="h-px flex-1 bg-slate-100"/></div>
      <textarea className="dash-field min-h-[150px] font-mono text-[11px] leading-relaxed" placeholder={'Cole aqui um JSON ou um CSV com cabeçalhos na primeira linha. Ex.: title,categoryName,phone\nEmpresa Exemplo,Dentista,67999999999'} value={jsonText} onChange={(event) => setJsonText(event.target.value)}/>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><p className="text-[10px] text-slate-400">A importação cria uma nova lista e não apaga as anteriores.</p><button type="button" onClick={() => onImportData(jsonText, listName)} className="dash-btn dash-btn-primary"><Download size={15}/> Importar leads</button></div>
    </section>
    <aside className="content-start grid grid-cols-1 gap-3 sm:grid-cols-2 xl:col-span-2 xl:grid-cols-1">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center gap-2"><Sparkles size={16} className="text-amber-500"/><h3 className="text-xs font-bold">Experimente agora</h3></div><p className="mt-2 text-[11px] leading-relaxed text-slate-500">Ainda não tem um JSON pronto? Carregue oito empresas fictícias de Campo Grande para testar filtros, score, Kanban e detalhes.</p><button type="button" onClick={onExample} className="dash-btn dash-btn-secondary mt-3 w-full"><WandSparkles size={15}/> Carregar dados de exemplo</button></div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center gap-2"><Braces size={16} className="text-indigo-500"/><h3 className="text-xs font-bold">Campos reconhecidos</h3></div><div className="mt-3 flex flex-wrap gap-1.5">{['title / name', 'categoryName', 'totalScore', 'reviewsCount', 'phone', 'phoneUnformatted', 'website', 'address', 'neighborhood', 'city / state', 'openingHours', 'claimThisBusiness', 'imagesCount'].map((value) => <Badge key={value}>{value}</Badge>)}</div><p className="mt-3 text-[10px] leading-relaxed text-slate-400">Os nomes mais comuns são normalizados automaticamente. Campos ausentes ficam como “não informado”, sem interromper a importação.</p></div>
      <div className="rounded-xl border border-amber-100 bg-amber-50 p-4"><div className="flex items-start gap-2"><ShieldCheck size={16} className="mt-0.5 text-amber-700"/><div><p className="text-[11px] font-bold text-amber-900">Privacidade do MVP</p><p className="mt-1 text-[10px] leading-relaxed text-amber-800/80">Os dados são armazenados apenas no localStorage deste navegador. Evite usar dados sensíveis até integrar autenticação e banco de dados com controle de acesso.</p></div></div></div>
    </aside>
  </div>
}

function LeadDrawer({ lead, templates, activeTemplateId, onClose, onStatusChange, onSaveNote, onActiveTemplateChange, toast }) {
  const template = templates.find((item) => item.id === activeTemplateId) || templates[0]
  const [note, setNote] = useState(lead?.note || '')
  const [message, setMessage] = useState(lead && template ? interpolateTemplate(template.content, lead) : '')
  useEffect(() => {
    setNote(lead?.note || '')
    setMessage(lead && template ? interpolateTemplate(template.content, lead) : '')
  }, [lead?.id, template?.id])
  if (!lead) return null
  const hours = normalizeOpeningHours(lead.openingHours)
  const whatsapp = whatsappUrl(lead.phone, message)
  const claimed = lead.claimThisBusiness === true || String(lead.claimThisBusiness).toLowerCase() === 'true'
  const detail = (Icon, label, value) => <div className="flex items-start gap-2.5"><Icon size={14} className="mt-0.5 shrink-0 text-slate-400"/><div className="min-w-0 flex-1"><div className="text-[9px] text-slate-400">{label}</div><div className="mt-0.5 break-words text-[11px] text-slate-700">{value || 'Não informado'}</div></div></div>
  return <>
    <button type="button" aria-label="Fechar detalhes do lead" onClick={onClose} className="fixed inset-0 z-[60] bg-slate-900/40"/>
    <aside className="dash-drawer fixed right-0 top-0 z-[61] flex h-[100dvh] w-full max-w-[620px] flex-col bg-white shadow-2xl">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4"><div className="min-w-0"><div className="mb-1 flex flex-wrap items-center gap-2"><Badge tone="indigo">Detalhes do lead</Badge>{lead.isSample && <Badge>Exemplo fictício</Badge>}</div><h2 className="text-base font-bold leading-snug text-slate-900">{lead.name}</h2><p className="mt-1 text-[11px] text-slate-400">{lead.category} · {getLocationText(lead)}</p></div><button type="button" onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19}/></button></div>
      <div className="soft-scroll flex-1 space-y-5 overflow-y-auto px-5 py-4">
        <section><div className="flex items-center justify-between gap-2"><h3 className="text-[11px] font-bold text-slate-700">Resumo comercial</h3><PriorityBadge score={lead.score}/></div><div className="mt-3 grid grid-cols-3 gap-2"><div className="rounded-lg bg-slate-50 p-2.5"><div className="text-[9px] text-slate-400">Avaliação</div><div className="mt-1 text-sm font-bold">{lead.rating ? `★ ${Number(lead.rating).toFixed(1).replace('.', ',')}` : '—'}</div></div><div className="rounded-lg bg-slate-50 p-2.5"><div className="text-[9px] text-slate-400">Avaliações</div><div className="mt-1 text-sm font-bold">{formatNumber(lead.reviewsCount)}</div></div><div className="rounded-lg bg-slate-50 p-2.5"><div className="text-[9px] text-slate-400">Fotos</div><div className="mt-1 text-sm font-bold">{formatNumber(lead.imagesCount)}</div></div></div><div className="mt-3 flex flex-wrap gap-1.5"><PresenceBadge value={lead.presence}/><DiagnosticBadges lead={lead} limit={10}/></div></section>
        <section className="border-t border-slate-100 pt-4"><h3 className="mb-3 text-[11px] font-bold text-slate-700">Dados da empresa</h3><div className="space-y-3 text-[11px]">{detail(MapPin, 'Endereço', lead.address)}{detail(Building2, 'Bairro / cidade', [lead.neighborhood, [lead.city, lead.state].filter(Boolean).join(' - ')].filter(Boolean).join(' · '))}{detail(Phone, 'Telefone', lead.phone)}{detail(Globe, 'Website', lead.website || 'Não possui / não informado')}{detail(ImageIcon, 'Fotos no perfil', String(lead.imagesCount ?? 'Não informado'))}{detail(BadgeCheck, 'Perfil reivindicado', claimed ? 'Sinalizado como não reivindicado' : 'Não sinalizado')}</div><div className="mt-3 flex flex-wrap gap-2">{safeHttpUrl(lead.url) && <a className="dash-btn dash-btn-secondary" href={safeHttpUrl(lead.url)} target="_blank" rel="noreferrer"><MapPin size={14}/> Abrir no Google Maps</a>}{safeHttpUrl(lead.website) && <a className="dash-btn dash-btn-secondary" href={safeHttpUrl(lead.website)} target="_blank" rel="noreferrer"><ExternalLink size={14}/> Visitar site</a>}</div>{lead.permanentlyClosed && <p className="mt-2 text-[10px] font-semibold text-rose-600">Empresa marcada como permanentemente fechada.</p>}{lead.temporarilyClosed && <p className="mt-2 text-[10px] font-semibold text-amber-600">Empresa marcada como temporariamente fechada.</p>}</section>
        <section className="border-t border-slate-100 pt-4"><h3 className="mb-3 text-[11px] font-bold text-slate-700">Horário de funcionamento</h3><div className="divide-y divide-slate-100 rounded-lg border border-slate-100">{hours.map((item) => <div key={item.day} className="flex justify-between gap-3 px-3 py-2 text-[10px]"><span className="text-slate-500">{item.day}</span><span className="text-right font-semibold text-slate-700">{item.hours}</span></div>)}</div></section>
        <section className="border-t border-slate-100 pt-4"><div className="mb-2 flex items-center justify-between"><h3 className="text-[11px] font-bold text-slate-700">Anotações rápidas</h3><span className="text-[9px] text-slate-400">Salvas neste navegador</span></div><textarea className="dash-field min-h-[88px]" placeholder="Ex.: Falei com a recepcionista Ana, retornar quinta..." value={note} onChange={(event) => setNote(event.target.value)}/><div className="mt-2 flex justify-end"><button type="button" onClick={() => onSaveNote(lead.id, note)} className="dash-btn dash-btn-secondary"><Save size={14}/> Salvar anotação</button></div></section>
        <section className="border-t border-slate-100 pt-4"><h3 className="mb-3 text-[11px] font-bold text-slate-700">Histórico do funil</h3>{lead.history?.length ? <div className="space-y-3">{lead.history.map((item, index) => <div key={`${item.at}-${index}`} className="flex items-start gap-2.5"><span className={`mt-1.5 h-2 w-2 rounded-full ${STATUS.find((status) => status.id === item.status)?.dot || 'bg-slate-400'}`}/><div><p className="text-[10px] font-semibold text-slate-700">Movido para {STATUS.find((status) => status.id === item.status)?.label || 'Novo'}</p><p className="mt-0.5 text-[9px] text-slate-400">{formatDate(item.at)}</p></div></div>)}</div> : <p className="text-[10px] text-slate-400">Nenhuma alteração de status registrada.</p>}</section>
        <section className="border-t border-slate-100 pb-3 pt-4"><div className="mb-2 flex items-center justify-between"><h3 className="text-[11px] font-bold text-slate-700">Gerador de mensagem WhatsApp</h3><Badge tone="emerald">Personalizada</Badge></div><label className="text-[10px] font-semibold text-slate-500">Script</label><select className="dash-field mb-2 mt-1" value={activeTemplateId || ''} onChange={(event) => onActiveTemplateChange(event.target.value)}>{templates.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><textarea className="dash-field min-h-[145px] text-[11px] leading-relaxed" value={message} onChange={(event) => setMessage(event.target.value)}/><div className="mt-2 flex items-center justify-between gap-2"><span className="text-[9px] text-slate-400">Você pode editar antes de enviar.</span><button type="button" disabled={!whatsapp} onClick={() => { if (!whatsapp) return; window.open(whatsapp, '_blank', 'noopener,noreferrer') }} className="dash-btn !bg-emerald-600 !text-white hover:!bg-emerald-700 disabled:cursor-not-allowed disabled:!bg-slate-100 disabled:!text-slate-400"><MessageCircle size={14}/> Abrir WhatsApp</button></div>{!whatsapp && <p className="mt-2 text-[10px] text-amber-600">Este lead não possui um celular brasileiro válido (DDD + 9 dígitos).</p>}</section>
      </div>
      <div className="flex flex-col justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-5 py-3 sm:flex-row sm:items-center"><div className="min-w-0"><div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Etapa atual</div><div className="mt-0.5 text-[11px] font-semibold text-slate-700">{STATUS.find((item) => item.id === lead.status)?.label || 'Novo'}</div></div><StatusSelect lead={lead} onChange={onStatusChange}/></div>
    </aside>
  </>
}

function TemplateModal({ template, onClose, onSave }) {
  const [name, setName] = useState(template?.name || '')
  const [category, setCategory] = useState(template?.category || '')
  const [content, setContent] = useState(template?.content || '')
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (!name.trim() || !content.trim()) { setError('Preencha o nome e a mensagem.'); return }
    onSave({ id: template?.id || uid('tpl'), name: name.trim(), category: category.trim(), content: content.trim() })
  }
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="max-h-[calc(100dvh-32px)] w-full max-w-[680px] overflow-auto rounded-2xl bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-bold">{template ? 'Editar script' : 'Novo script de abordagem'}</h2><p className="mt-1 text-[10px] text-slate-400">Crie uma mensagem reutilizável e personalizada por lead.</p></div><button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={17}/></button></div>
      <form onSubmit={submit} className="space-y-3 p-5"><div><label className="text-[10px] font-semibold text-slate-600">Nome do script</label><input className="dash-field mt-1" maxLength={70} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Oferta de landing page"/></div><div><label className="text-[10px] font-semibold text-slate-600">Categoria (opcional)</label><input className="dash-field mt-1" maxLength={50} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Ex.: Criação de sites"/></div><div><label className="text-[10px] font-semibold text-slate-600">Mensagem</label><textarea className="dash-field mt-1 min-h-[190px] leading-relaxed" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Olá, {empresa}! ..."/><p className="mt-1.5 text-[9px] text-slate-400">Variáveis: {'{empresa}'}, {'{cidade}'}, {'{categoria}'}, {'{diagnostico}'}</p></div>{error && <p className="text-xs text-rose-600">{error}</p>}<div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end"><button type="button" onClick={onClose} className="dash-btn dash-btn-secondary">Cancelar</button><button type="submit" className="dash-btn dash-btn-primary"><Save size={14}/> Salvar script</button></div></form>
    </div>
  </div>
}

export default function DashboardPage() {
  const [db, setDb] = useState(null)
  const [view, setView] = useState('leads')
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS })
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState(null)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false)
  const [toastState, setToastState] = useState(null)
  const [ready, setReady] = useState(false)

  const notify = useCallback((message, type = 'success') => setToastState({ message, type, key: Date.now() }), [])
  const workspace = db?.workspaces.find((item) => item.id === db.activeWorkspaceId) || null
  const leads = db ? db.leads.filter((lead) => lead.listId === workspace?.id) : []
  const templates = db?.messageTemplates || []
  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) || null
  const activeMeta = VIEW_META[view] || VIEW_META.leads

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const next = normalizeDatabase(stored ? JSON.parse(stored) : makeInitialDatabase())
      setDb(next)
    } catch (error) {
      console.error('Não foi possível carregar os dados locais do Prospecta:', error)
      setDb(makeInitialDatabase())
      notify('Não foi possível ler os dados anteriores. Uma base nova foi iniciada.', 'error')
    } finally {
      setReady(true)
    }
  }, [notify])

  useEffect(() => {
    if (!ready || !db) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)) }
    catch (error) { console.error(error); notify('O armazenamento do navegador está cheio ou indisponível.', 'error') }
  }, [db, ready, notify])

  useEffect(() => {
    if (!toastState) return
    const timer = window.setTimeout(() => setToastState(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toastState])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') { setSelectedLeadId(null); setIsTemplateModalOpen(false); setMobileOpen(false) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function changeView(nextView) {
    setView(nextView)
    setMobileOpen(false)
  }

  function updateDatabase(updater) {
    setDb((current) => current ? updater(current) : current)
  }

  function changeLeadStatus(id, status) {
    if (!STATUS.some((item) => item.id === status)) return
    const now = new Date().toISOString()
    updateDatabase((current) => ({ ...current, leads: current.leads.map((lead) => lead.id !== id ? lead : ({ ...lead, status, updatedAt: now, history: lead.status === status ? (lead.history || []) : [{ status, at: now }, ...(lead.history || [])] })) }))
    notify(`Status atualizado: ${STATUS.find((item) => item.id === status)?.label || status}.`)
  }

  function saveLeadNote(id, note) {
    updateDatabase((current) => ({ ...current, leads: current.leads.map((lead) => lead.id === id ? { ...lead, note, updatedAt: new Date().toISOString() } : lead) }))
    notify('Anotação salva.')
  }

  function switchWorkspace(id) {
    updateDatabase((current) => ({ ...current, activeWorkspaceId: id }))
    setSelectedLeadId(null)
    setFilters({ ...EMPTY_FILTERS })
  }

  function deleteCurrentWorkspace() {
    if (!workspace) return
    if (!window.confirm(`Excluir a lista “${workspace.name}” e todos os seus leads? Essa ação não pode ser desfeita.`)) return
    updateDatabase((current) => {
      const workspaces = current.workspaces.filter((item) => item.id !== workspace.id)
      return { ...current, workspaces, leads: current.leads.filter((lead) => lead.listId !== workspace.id), activeWorkspaceId: workspaces[0]?.id || null }
    })
    setSelectedLeadId(null)
    notify('Lista excluída.')
  }

  function importRecords(records, listName) {
    if (!records.length) { notify('Não encontrei uma lista de empresas nesse JSON.', 'error'); return false }
    const workspaceId = uid('list')
    const newWorkspace = { id: workspaceId, name: listName.trim() || `Lista importada · ${new Date().toLocaleDateString('pt-BR')}`, createdAt: new Date().toISOString() }
    const normalized = records.map((raw) => normalizeLead(raw, workspaceId))
    updateDatabase((current) => ({ ...current, workspaces: [newWorkspace, ...current.workspaces], leads: [...current.leads, ...normalized], activeWorkspaceId: workspaceId }))
    setFilters({ ...EMPTY_FILTERS })
    setView('leads')
    notify(`${normalized.length} leads importados com sucesso.`)
    return true
  }

  function importData(rawText, listName) {
    const content = rawText.trim().replace(/^\uFEFF/, '')
    if (!content) { notify('Selecione um arquivo ou cole um CSV/JSON primeiro.', 'error'); return }
    if (content.startsWith('[') || content.startsWith('{')) {
      let payload
      try { payload = JSON.parse(content) }
      catch { notify('JSON inválido. Confira vírgulas, aspas e colchetes.', 'error'); return }
      importRecords(extractLeadArray(payload), listName)
      return
    }
    const parsed = Papa.parse(content, { header: true, skipEmptyLines: 'greedy', transformHeader: (header) => header.trim() })
    if (parsed.errors?.length && !parsed.data?.length) { notify('Não foi possível interpretar o CSV. Confira o separador e os cabeçalhos.', 'error'); return }
    const records = (parsed.data || []).filter((row) => Object.values(row).some((value) => String(value ?? '').trim()))
    if (!records.length) { notify('Não encontrei linhas de empresas nesse CSV.', 'error'); return }
    importRecords(records, listName)
  }

  function loadExampleData() {
    const name = `Demonstração · Negócios locais ${new Date().toLocaleDateString('pt-BR')}`
    importRecords(EXAMPLE_LEADS, name)
    notify('8 empresas fictícias adicionadas à sua lista.')
  }

  function exportCsv() {
    if (!leads.length) { notify('Não há leads para exportar.', 'error'); return }
    const filtered = leads.filter((lead) => {
      const haystack = [lead.name, lead.category, lead.address, lead.neighborhood, lead.city, lead.state, lead.phone, lead.website].join(' ').toLowerCase()
      if (filters.search && !haystack.includes(filters.search.toLowerCase().trim())) return false
      if (filters.category && lead.category !== filters.category) return false
      if (filters.location && ![lead.city, lead.state, lead.neighborhood, lead.address].join(' ').toLowerCase().includes(filters.location.toLowerCase().trim())) return false
      if (filters.minRating && Number(lead.rating || 0) < Number(filters.minRating)) return false
      if (filters.presence && lead.presence !== filters.presence) return false
      if (filters.status && lead.status !== filters.status) return false
      return true
    })
    if (!filtered.length) { notify('Não há leads para exportar com os filtros atuais.', 'error'); return }
    const headers = ['Empresa', 'Categoria', 'Telefone', 'Celular WhatsApp válido', 'Website', 'Presença digital', 'Endereço', 'Bairro', 'Cidade', 'UF', 'Avaliação', 'Quantidade de avaliações', 'Fotos', 'Score', 'Prioridade', 'Status', 'Diagnóstico', 'URL Google Maps']
    const statusLabel = (id) => STATUS.find((item) => item.id === id)?.label || 'Novo'
    const presenceLabel = (value) => ({ none: 'Sem site', social: 'Só rede social / link bio', own: 'Site próprio' })[value] || 'Não identificado'
    const rows = filtered.map((lead) => [lead.name, lead.category, lead.phone, isBrazilianMobile(lead.phone) ? 'Sim' : 'Não', lead.website, presenceLabel(lead.presence), lead.address, lead.neighborhood, lead.city, lead.state, lead.rating ?? '', lead.reviewsCount, lead.imagesCount, lead.score, lead.priority, statusLabel(lead.status), (lead.diagnostics || []).map((item) => item.label).join('; '), lead.url])
    const quote = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`
    const csv = '\uFEFF' + [headers, ...rows].map((row) => row.map(quote).join(';')).join('\r\n')
    const blobUrl = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = `prospecta-${(workspace?.name || 'leads').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(blobUrl)
    notify(`${filtered.length} leads exportados para CSV.`)
  }

  function setActiveTemplate(id) {
    if (!templates.some((item) => item.id === id)) return
    updateDatabase((current) => ({ ...current, activeTemplateId: id }))
    notify('Script ativo atualizado.')
  }

  function saveTemplate(template) {
    updateDatabase((current) => {
      const index = current.messageTemplates.findIndex((item) => item.id === template.id)
      const messageTemplates = [...current.messageTemplates]
      if (index >= 0) messageTemplates[index] = { ...template, updatedAt: new Date().toISOString() }
      else messageTemplates.unshift({ ...template, updatedAt: new Date().toISOString() })
      return { ...current, messageTemplates, activeTemplateId: current.activeTemplateId || template.id }
    })
    setIsTemplateModalOpen(false); setEditingTemplate(null)
    notify('Script salvo com sucesso.')
  }

  function deleteTemplate(template) {
    if (!window.confirm(`Excluir o script “${template.name}”?`)) return
    updateDatabase((current) => {
      const messageTemplates = current.messageTemplates.filter((item) => item.id !== template.id)
      const activeTemplateId = current.activeTemplateId === template.id ? (messageTemplates[0]?.id || null) : current.activeTemplateId
      return { ...current, messageTemplates, activeTemplateId }
    })
    notify('Script excluído.')
  }

  if (!ready || !db) return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Carregando painel do Prospecta...</div>

  return <div className="dash-app flex min-h-screen bg-slate-50 text-slate-800 antialiased">
    <Sidebar view={view} setView={changeView} collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} workspace={workspace} leadsCount={leads.length} workspaces={db.workspaces} onSwitchWorkspace={switchWorkspace} onDeleteWorkspace={deleteCurrentWorkspace}/>
    <main className="min-h-screen min-w-0 flex-1">
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-8">
        <div className="flex min-w-0 items-center gap-3"><button type="button" onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu size={19}/></button><div className="min-w-0"><div className="mb-0.5 flex items-center gap-2 text-[10px] font-medium text-slate-400"><span>Prospecta</span><ChevronRight size={12}/><span>{activeMeta.breadcrumb}</span></div><h1 className="truncate text-lg font-bold leading-tight tracking-tight text-slate-900 md:text-xl">{activeMeta.title}</h1></div></div>
        <div className="flex items-center gap-2"><span className="hidden items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> MVP local</span><button type="button" onClick={() => changeView('import')} className="dash-btn dash-btn-primary"><Plus size={15}/><span className="hidden sm:inline">Nova lista</span><span className="sm:hidden">Importar</span></button></div>
      </header>
      <div className="main-pad mx-auto max-w-[1600px] px-4 py-6 md:px-8"><StatsCards leads={leads} workspaceName={workspace?.name}/>
        {view === 'leads' && <LeadsView leads={leads} templates={templates} activeTemplateId={db.activeTemplateId} setActiveTemplateId={setActiveTemplate} filters={filters} setFilters={setFilters} onImport={() => changeView('import')} onExample={loadExampleData} onExport={exportCsv} onOpenLead={(lead) => setSelectedLeadId(lead.id)} onStatusChange={changeLeadStatus}/>}
        {view === 'kanban' && <KanbanView leads={leads} onOpenLead={(lead) => setSelectedLeadId(lead.id)} onStatusChange={changeLeadStatus}/>}
        {view === 'scripts' && <ScriptsView templates={templates} activeTemplateId={db.activeTemplateId} onNew={() => { setEditingTemplate(null); setIsTemplateModalOpen(true) }} onEdit={(template) => { setEditingTemplate(template); setIsTemplateModalOpen(true) }} onDelete={deleteTemplate} onActivate={setActiveTemplate}/>}
        {view === 'import' && <ImportView onImportData={importData} onExample={loadExampleData} toast={notify}/>}
      </div>
    </main>
    {selectedLead && <LeadDrawer key={selectedLead.id} lead={selectedLead} templates={templates} activeTemplateId={db.activeTemplateId} onClose={() => setSelectedLeadId(null)} onStatusChange={changeLeadStatus} onSaveNote={saveLeadNote} onActiveTemplateChange={setActiveTemplate} toast={notify}/>}
    {isTemplateModalOpen && <TemplateModal template={editingTemplate} onClose={() => { setIsTemplateModalOpen(false); setEditingTemplate(null) }} onSave={saveTemplate}/>}
    {toastState && <div role="status" className={`fixed bottom-6 left-1/2 z-[90] max-w-[calc(100%-28px)] -translate-x-1/2 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-xl ${toastState.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'}`}>{toastState.type === 'error' ? <AlertCircle size={14} className="mr-2 inline"/> : <Check size={14} className="mr-2 inline"/>}{toastState.message}</div>}
  </div>
}
