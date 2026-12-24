import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'
import {getDiagnostics} from '../lib/prospecta'


import Badge from './Badge'

export default function DiagnosticBadges({ lead, limit = 3 }) {
  const tones = { amber: 'amber', violet: 'violet', slate: 'slate', rose: 'rose', emerald: 'emerald' }
  return <div className="flex flex-wrap gap-1">{(lead.diagnostics || getDiagnostics(lead)).slice(0, limit).map((item, index) => <Badge key={`${item.label}-${index}`} tone={tones[item.tone]}>{item.label}</Badge>)}</div>
}
