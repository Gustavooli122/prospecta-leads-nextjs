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

export default function PresenceBadge({ value }) {
  const data = value === 'none'
    ? ['Sem site', 'rose']
    : value === 'social'
      ? ['Só rede social / link bio', 'amber']
      : value === 'own'
        ? ['Site próprio', 'emerald']
        : ['Não identificado', 'slate']
  return <Badge tone={data[1]}>{data[0]}</Badge>
}
