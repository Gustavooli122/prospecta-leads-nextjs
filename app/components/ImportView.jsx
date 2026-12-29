import { useCallback, useState } from 'react'

import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as ImageIcon, BadgeCheck,
  Phone, FilterX, Check, AlertCircle, Building2,
} from 'lucide-react'

import * as XLSX from 'xlsx'

import Badge from './Badge'

export default function ImportView({ onImportData, onExample, toast }) {
  const [listName, setListName] = useState('')
  const [jsonText, setJsonText] = useState('')
  const [fileName, setFileName] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const fileInputRef = useCallback((node) => { if (node) node.setAttribute('aria-label', 'Selecionar arquivo CSV, JSON ou XLSX(excel)') }, [])
async function handleImport() {
  if (isImporting) return

  setIsImporting(true)

  try {
    await onImportData(jsonText, listName)
  } catch (error) {
    console.error('Erro na importação:', error)
    toast('Ocorreu um erro durante a importação.', 'error')
  } finally {
    setIsImporting(false)
  }
}
  
async function readFile(file) {
  if (!file) return

  const extensao = file.name.split('.').pop().toLowerCase()

  const isJson = extensao === 'json'
  const isCsv = extensao === 'csv'
  const isXlsx = extensao === 'xlsx'

  if (!isJson && !isCsv && !isXlsx) {
    toast('Selecione um arquivo .json, .csv ou .xlsx.', 'error')
    return
  }

  try {
    let conteudo

    if (isXlsx) {
      // Lê o arquivo Excel como dados binários
      const dados = await file.arrayBuffer()

      // Interpreta o arquivo
      const workbook = XLSX.read(dados)

      // Seleciona a primeira planilha
      const nomePlanilha = workbook.SheetNames[0]

      if (!nomePlanilha) {
        toast('O arquivo Excel não possui planilhas.', 'error')
        return
      }

      const planilha = workbook.Sheets[nomePlanilha]

      // Converte a planilha para objetos JavaScript
      const leads = XLSX.utils.sheet_to_json(planilha, {
        defval: ''
      })

      if (leads.length === 0) {
        toast('A planilha não possui leads para importar.', 'error')
        return
      }

      // Transforma os objetos em JSON
      conteudo = JSON.stringify(leads, null, 2)

    } else {
      // Mantém a leitura original de JSON e CSV
      conteudo = await file.text()
    }

    setJsonText(conteudo)
    setFileName(file.name)

    if (!listName.trim()) {
      setListName(
        file.name.replace(/\.(json|csv|xlsx)$/i, '').replace(/[_-]+/g, ' ')
      )
    }

  } catch (erro) {
    console.error('Erro ao ler arquivo:', erro)
    toast('Não foi possível ler o arquivo.', 'error')
  }
}


  return <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5 xl:col-span-3">
      <div className="mb-5 flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><FileJson size={20}/></div><div><h2 className="text-sm font-bold">Importar arquivo CSV, JSON ou XLSX(excel)</h2><p className="mt-1 text-[11px] text-slate-400">Compatível com exports do Apify e estruturas comuns de Google Maps.</p></div></div>
      <label className="mb-1.5 block text-[11px] font-semibold text-slate-600" htmlFor="prospecta-list-name">Nome desta lista / nicho</label><input id="prospecta-list-name" className="dash-field mb-4" placeholder="Ex.: Dentistas MS, Clínicas de estética..." value={listName} onChange={(event) => setListName(event.target.value)}/>
      <input ref={fileInputRef} id="prospecta-json-file" type="file" accept=".json,.csv,.xlsx,application/json,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" className="hidden" onChange={(event) => readFile(event.target.files?.[0])}/>
      <button type="button" onClick={() => document.getElementById('prospecta-json-file')?.click()} onDragOver={(event) => { event.preventDefault(); setIsDragging(true) }} onDragLeave={() => setIsDragging(false)} onDrop={(event) => { event.preventDefault(); setIsDragging(false); readFile(event.dataTransfer.files?.[0]) }} className={`dash-dropzone w-full rounded-xl p-6 text-center md:p-8 ${isDragging ? 'dragover' : ''}`}>
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><UploadCloud size={21}/></span><span className="mt-3 block text-xs font-bold text-slate-700">Arraste seu arquivo CSV, JSON ou XLSX(excel) até aqui</span><span className="mt-1 block text-[10px] text-slate-400">ou clique para selecionar no computador</span><span className="mt-3 block text-[10px] font-semibold text-indigo-600">{fileName}</span>
      </button>
      <div className="my-4 flex items-center gap-3"><div className="h-px flex-1 bg-slate-100"/><span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">ou cole um CSV / JSON</span><div className="h-px flex-1 bg-slate-100"/></div>
      <textarea className="dash-field min-h-[150px] font-mono text-[11px] leading-relaxed" placeholder={'Cole aqui um JSON ou um CSV com cabeçalhos na primeira linha. Ex.: title,categoryName,phone\nEmpresa Exemplo,Dentista,67999999999'} value={jsonText} onChange={(event) => setJsonText(event.target.value)}/>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><p className="text-[10px] text-slate-400">A importação cria uma nova lista e não apaga as anteriores.</p><button
  type="button"
  onClick={handleImport}
  disabled={isImporting}
  className="dash-btn dash-btn-primary disabled:opacity-50"
>
  <Download size={15}/>
  {isImporting ? 'Salvando leads...' : 'Importar leads'}
</button></div>
    </section>
    <aside className="content-start grid grid-cols-1 gap-3 sm:grid-cols-2 xl:col-span-2 xl:grid-cols-1">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center gap-2"><Sparkles size={16} className="text-amber-500"/><h3 className="text-xs font-bold">Experimente agora</h3></div><p className="mt-2 text-[11px] leading-relaxed text-slate-500">Ainda não tem um JSON pronto? Carregue oito empresas fictícias de Campo Grande para testar filtros, score, Kanban e detalhes.</p><button type="button" onClick={onExample} className="dash-btn dash-btn-secondary mt-3 w-full"><WandSparkles size={15}/> Carregar dados de exemplo</button></div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center gap-2"><Braces size={16} className="text-indigo-500"/><h3 className="text-xs font-bold">Campos reconhecidos</h3></div><div className="mt-3 flex flex-wrap gap-1.5">{['title / name', 'categoryName', 'totalScore', 'reviewsCount', 'phone', 'phoneUnformatted', 'website', 'address', 'neighborhood', 'city / state', 'openingHours', 'claimThisBusiness', 'imagesCount'].map((value) => <Badge key={value}>{value}</Badge>)}</div><p className="mt-3 text-[10px] leading-relaxed text-slate-400">Os nomes mais comuns são normalizados automaticamente. Campos ausentes ficam como “não informado”, sem interromper a importação.</p></div>
      <div className="rounded-xl border border-amber-100 bg-amber-50 p-4"><div className="flex items-start gap-2"><ShieldCheck size={16} className="mt-0.5 text-amber-700"/><div><p className="text-[11px] font-bold text-amber-900">Privacidade do MVP</p><p className="mt-1 text-[10px] leading-relaxed text-amber-800/80">Seus dados são armazenados na sua conta, com controle de acesso. No modo visitante, ficam salvos apenas neste navegador..</p></div></div></div>
    </aside>
  </div>
}
