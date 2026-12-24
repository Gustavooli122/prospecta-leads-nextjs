import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'
import {STATUS} from '../lib/prospecta'


export default function StatusSelect({ lead, onChange, compact = false }) {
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
