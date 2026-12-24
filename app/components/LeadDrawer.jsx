import { useEffect, useState } from 'react'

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
  STATUS, formatNumber, formatDate, 
  whatsappUrl, safeHttpUrl,
  getLocationText, interpolateTemplate, normalizeOpeningHours,
  
} from '../lib/prospecta'


import Badge from './Badge'
import PriorityBadge from './PriorityBadge'
import PresenceBadge from './PresenceBadge'
import DiagnosticBadges from './DiagnosticBadges'
import StatusSelect from './StatusSelect'

export default function LeadDrawer({ lead, templates, activeTemplateId, onClose, onStatusChange, onSaveNote, onActiveTemplateChange, toast }) {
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
