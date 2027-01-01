
import { useState } from 'react'

import {
  Target, Layers, ChevronsUpDown, LayoutDashboard, Columns3, MessageSquareText,
  FileUp, Database, PanelLeftClose, Menu, ChevronRight, Plus,
  Users, Zap, Send, Trophy, Search, RotateCcw, Download, ChevronLeft,
  ChevronRight as ChevronRightIcon, MapPin, MessageCircle, ExternalLink,
  X, Pencil, Trash2, Save, UploadCloud, FileJson, Sparkles, Braces,
  ShieldCheck, WandSparkles, Globe, Image as Check
} from 'lucide-react'

import { formatNumber } from '../lib/prospecta'

export default function Sidebar({
  view,
  setView,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  workspace,
  leadsCount,
  workspaces,
  onSwitchWorkspace,
  onDeleteWorkspace,
  isGuest,
  userName
}) {
  const [workspaceMenu, setWorkspaceMenu] = useState(false)

  const nav = [
    { id: 'leads', label: 'Dashboard / Leads', icon: LayoutDashboard },
    { id: 'kanban', label: 'Funil Kanban', icon: Columns3 },
    {
      id: 'scripts',
      label: 'Scripts de abordagem',
      icon: MessageSquareText,
      section: 'Ferramentas'
    },
    { id: 'import', label: 'Importar lista', icon: FileUp },
  ]

  const userInitial = isGuest
    ? 'V'
    : (userName?.trim()?.[0] || 'U').toUpperCase()

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`dash-sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>

        {/* Cabeçalho */}
        <div className="flex h-[72px] items-center gap-3 border-b border-slate-100 px-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
            <Target size={20} />
          </div>

          <div className="brand-copy min-w-0">
            <div className="text-[17px] font-extrabold leading-tight tracking-tight text-slate-900">
              Fichilo
            </div>
            <div className="text-[10px] font-medium tracking-wide text-slate-400">
              PAINEL DE PROSPECÇÃO
            </div>
          </div>
        </div>

        {/* Workspace */}
        <div className="px-3 pb-2 pt-5">
          <div className="nav-label mb-2 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
            Workspace
          </div>

          <button
            type="button"
            onClick={() => setWorkspaceMenu((value) => !value)}
            className="workspace-block flex w-full items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-left hover:bg-slate-50"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-violet-50 text-violet-600">
              <Layers size={15} />
            </span>

            <span className="workspace-copy min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-slate-700">
                {workspace?.name || 'Nenhuma lista'}
              </span>
              <span className="block text-[10px] text-slate-400">
                {formatNumber(leadsCount)} empresas
              </span>
            </span>

            <ChevronsUpDown className="workspace-copy text-slate-400" size={14} />
          </button>

          {workspaceMenu && (
            <div className="mt-2 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
              <p className="px-2 py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Suas listas
              </p>

              {workspaces.length ? (
                workspaces.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSwitchWorkspace(item.id)
                      setWorkspaceMenu(false)
                      setMobileOpen(false)
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left hover:bg-slate-50"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                      <Layers size={12} />
                    </span>

                    <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-slate-700">
                      {item.name}
                    </span>

                    {item.id === workspace?.id && (
                      <Check size={14} className="text-indigo-600" />
                    )}
                  </button>
                ))
              ) : (
                <p className="px-2 py-3 text-[10px] text-slate-400">
                  Nenhuma lista criada.
                </p>
              )}

              <div className="mt-1 border-t border-slate-100 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setView('import')
                    setWorkspaceMenu(false)
                    setMobileOpen(false)
                  }}
                  className="w-full rounded-md px-2 py-2 text-left text-[11px] font-semibold text-indigo-600 hover:bg-indigo-50"
                >
                  + Criar / importar lista
                </button>

                {workspace && (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteWorkspace()
                      setWorkspaceMenu(false)
                    }}
                    className="w-full rounded-md px-2 py-2 text-left text-[11px] text-rose-600 hover:bg-rose-50"
                  >
                    Excluir lista atual
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Navegação */}
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pt-3">
          <div className="nav-label mb-2 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
            Prospecção
          </div>

          {nav.map((item) => {
            const Icon = item.icon

            return (
              <div key={item.id}>
                {item.section && (
                  <div className="nav-label mb-2 mt-5 px-2 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">
                    {item.section}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setView(item.id)
                    setMobileOpen(false)
                  }}
                  className={`dash-nav-link ${view === item.id ? 'active' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={18} />
                  <span className="nav-label">{item.label}</span>
                </button>
              </div>
            )
          })}
        </nav>

        {/* Armazenamento local: somente visitantes */}
        {isGuest && (
          <div className="workspace-block mx-3 mb-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <Database size={15} />
              <span className="nav-label text-[10px] font-semibold">
                Armazenamento local
              </span>
            </div>

            <p className="sidebar-footer-copy mt-1.5 text-[10px] leading-relaxed text-slate-400">
              Seus dados ficam neste navegador enquanto o MVP não estiver conectado a um banco.
            </p>
          </div>
        )}

        {/* Rodapé do usuário */}
        <div className="flex h-14 items-center justify-between border-t border-slate-100 px-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700">
              {userInitial}
            </div>

            <div className="sidebar-footer-copy min-w-0">
              <div className="text-[11px] font-semibold text-slate-700">
                {userName || (isGuest ? 'Visitante' : 'Meu Fichilo')}
              </div>

              <div className="text-[10px] text-slate-400">
                Plano de validação
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobileOpen(false)
              } else {
                setCollapsed((value) => !value)
              }
            }}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            title="Recolher menu"
          >
            <PanelLeftClose size={17} />
          </button>
        </div>

      </aside>
    </>
  )
}
