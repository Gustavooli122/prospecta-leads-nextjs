import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'


export default function EmptyState({ onImport, onExample }) {
  return <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm md:px-14">
    <div className="empty-dash mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-sm"><Users size={21}/></div></div>
    <h3 className="mt-5 text-base font-bold text-slate-800">Sua primeira lista começa aqui</h3>
    <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-400 md:text-sm">Importe um JSON do Google Maps ou carregue os dados de exemplo para conhecer o Prospecta.</p>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2"><button type="button" className="dash-btn dash-btn-primary" onClick={onImport}><FileUp size={15}/> Importar JSON</button><button type="button" className="dash-btn dash-btn-secondary" onClick={onExample}><WandSparkles size={15}/> Carregar exemplo</button></div>
  </div>
}
