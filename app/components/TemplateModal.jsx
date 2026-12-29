
import { useState } from 'react'

import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'

export default function TemplateModal({ template, onClose, onSave }) {
  const [name, setName] = useState(template?.name || '')
  const [category, setCategory] = useState(template?.category || '')
  const [content, setContent] = useState(template?.content || '')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()

    if (!name.trim() || !content.trim()) {
      setError('Preencha o nome e a mensagem.')
      return
    }

    const payload = {
      name: name.trim(),
      category: category.trim(),
      content: content.trim()
    }

    if (template?.id) {
      payload.id = template.id
    }

    onSave(payload)
  }

  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="max-h-[calc(100dvh-32px)] w-full max-w-[680px] overflow-auto rounded-2xl bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-bold">{template ? 'Editar script' : 'Novo script de abordagem'}</h2><p className="mt-1 text-[10px] text-slate-400">Crie uma mensagem reutilizável e personalizada por lead.</p></div><button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={17}/></button></div>
      <form onSubmit={submit} className="space-y-3 p-5"><div><label className="text-[10px] font-semibold text-slate-600">Nome do script</label><input className="dash-field mt-1" maxLength={70} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Oferta de landing page"/></div><div><label className="text-[10px] font-semibold text-slate-600">Categoria (opcional)</label><input className="dash-field mt-1" maxLength={50} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Ex.: Criação de sites"/></div><div><label className="text-[10px] font-semibold text-slate-600">Mensagem</label><textarea className="dash-field mt-1 min-h-[190px] leading-relaxed" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Olá, {empresa}! ..."/><p className="mt-1.5 text-[9px] text-slate-400">Variáveis: {'{empresa}'}, {'{cidade}'}, {'{categoria}'}, {'{diagnostico}'}</p></div>{error && <p className="text-xs text-rose-600">{error}</p>}<div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end"><button type="button" onClick={onClose} className="dash-btn dash-btn-secondary">Cancelar</button><button type="submit" className="dash-btn dash-btn-primary"><Save size={14}/> Salvar script</button></div></form>
    </div>
  </div>
}
