import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'


import Badge from './Badge'

export default function ScriptsView({ templates, activeTemplateId, onNew, onEdit, onDelete, onActivate }) {
  return <>
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-sm font-bold">Meus scripts</h2><p className="mt-1 text-[11px] text-slate-400">Personalize mensagens com dados de cada empresa. O script ativo é usado nos atalhos de WhatsApp.</p></div><button type="button" onClick={onNew} className="dash-btn dash-btn-primary"><Plus size={15}/> Criar script</button></div>
    {templates.length ? <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">{templates.map((template) => <article key={template.id} className={`rounded-xl border bg-white p-4 shadow-sm ${template.id === activeTemplateId ? 'border-indigo-300 ring-1 ring-indigo-100' : 'border-slate-200'}`}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-xs font-bold text-slate-800">{template.name}</h3>{template.id === activeTemplateId && <Badge tone="indigo">Script ativo</Badge>}</div><p className="mt-1 text-[10px] text-slate-400">{template.category || 'Personalizado'}</p></div><div className="flex items-center gap-1"><button type="button" onClick={() => onEdit(template)} title="Editar" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><Pencil size={15}/></button><button type="button" onClick={() => onDelete(template)} title="Excluir" className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15}/></button></div></div><p className="mt-3 whitespace-pre-line rounded-lg border border-slate-100 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">{template.content}</p><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-1">{['empresa', 'cidade', 'categoria', 'diagnostico'].map((value) => <Badge key={value}>{`{${value}}`}</Badge>)}</div>{template.id === activeTemplateId ? <span className="text-[10px] font-semibold text-emerald-600">Usado nos atalhos</span> : <button type="button" onClick={() => onActivate(template.id)} className="dash-btn dash-btn-secondary !min-h-8 !py-1.5">Usar este script</button>}</div></article>)}</div> : <div className="rounded-xl border border-slate-200 bg-white p-10 text-center"><p className="text-sm font-semibold">Nenhum script cadastrado</p><button type="button" onClick={onNew} className="dash-btn dash-btn-primary mt-3">Criar primeiro script</button></div>}
    <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50 p-4"><div className="flex items-start gap-2"><Sparkles size={16} className="mt-0.5 text-indigo-600"/><div><p className="text-[11px] font-bold text-indigo-900">Dica de personalização</p><p className="mt-1 text-[10px] leading-relaxed text-indigo-700">Use <strong>{'{empresa}'}</strong>, <strong>{'{cidade}'}</strong>, <strong>{'{categoria}'}</strong> e <strong>{'{diagnostico}'}</strong>. O Prospecta substitui essas variáveis automaticamente antes de abrir o WhatsApp.</p></div></div></div>
  </>
}
