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
  STATUS, EXAMPLE_LEADS, uid, formatNumber, formatDate, isBrazilianMobile,
  whatsappUrl, safeHttpUrl, getDiagnostics, normalizeLead, extractLeadArray,
  getLocationText, interpolateTemplate, normalizeOpeningHours,
  makeInitialDatabase, normalizeDatabase,
} from '../lib/prospecta'


export default function Badge({ children, tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-600', indigo: 'bg-indigo-50 text-indigo-700',
    amber: 'bg-amber-50 text-amber-700', sky: 'bg-sky-50 text-sky-700',
    violet: 'bg-violet-50 text-violet-700', emerald: 'bg-emerald-50 text-emerald-700',
    rose: 'bg-rose-50 text-rose-700',
  }
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold leading-tight ${tones[tone] || tones.slate}`}>{children}</span>
}
