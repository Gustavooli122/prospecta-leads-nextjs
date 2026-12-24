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

export default function PriorityBadge({ score }) {
  const tone = score >= 65 ? 'emerald' : score >= 40 ? 'amber' : 'slate'
  const label = score >= 65 ? 'Alta oportunidade' : score >= 40 ? 'Média oportunidade' : 'Baixa oportunidade'
  return <Badge tone={tone}>{label} · {score}</Badge>
}
