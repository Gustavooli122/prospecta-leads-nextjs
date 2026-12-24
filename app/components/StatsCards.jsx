import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'
import {formatNumber
} from '../lib/prospecta'


export default function StatsCards({ leads, workspaceName }) {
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
  return <section className="mb-6 grid grid-cols-1 h-64 sm:h-auto md:h-auto lg:h-auto overflow-y-auto scrollbar-custom sm:overflow-hidden md:overflow-hidden lg:overflow-hidden sm:grid-cols-2 gap-3 md:gap-4  lg:grid-cols-4">{cards.map((card) => {
    const Icon = card.icon
    return <article key={card.label} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-100/60 md:p-4">
      <div className="flex items-center justify-between gap-2"><span className="text-[10px] font-semibold text-slate-500 md:text-[11px]">{card.label}</span><span className={`flex h-7 w-7 items-center justify-center rounded-lg dash-icon-${card.color}`}><Icon size={16}/></span></div>
      <div className="mt-2 flex items-end justify-between gap-2"><strong className="text-2xl leading-none tracking-tight text-slate-900 md:text-[27px]">{formatNumber(card.value)}</strong><span className="hidden text-[9px] font-semibold text-slate-400 md:inline">{card.trend}</span></div>
      <p className="mt-2 truncate text-[9px] text-slate-400 md:text-[10px]">{card.hint}</p>
    </article>
  })}</section>
}
