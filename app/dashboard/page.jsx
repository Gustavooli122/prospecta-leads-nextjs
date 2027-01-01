
'use client'

import { useCallback, useEffect, useState, Suspense } from 'react'
import Papa from 'papaparse'
import { Menu, ChevronRight, Plus, Check, AlertCircle } from 'lucide-react'
import {
  STORAGE_KEY, STATUS, EXAMPLE_LEADS, uid, isBrazilianMobile,
  normalizeLead, extractLeadArray,
  makeInitialDatabase, normalizeDatabase,
} from '../lib/prospecta'
import { supabase } from '../../lib/supabase'
import {
  getWorkspaces,
  createWorkspace,
  getLeads,
  getTemplates,
  saveLeads,
  updateLead,
  saveTemplate as saveTemplateToDatabase,
  deleteTemplate as deleteTemplateFromDatabase,
  deleteWorkspace as deleteWorkspaceFromDatabase
} from '../../lib/database'
import Sidebar from '../components/Sidebar'
import StatsCards from '../components/StatsCards'
import LeadsView from '../components/LeadsView'
import KanbanView from '../components/KanbanView'
import ScriptsView from '../components/ScriptsView'
import ImportView from '../components/ImportView'
import LeadDrawer from '../components/LeadDrawer'
import TemplateModal from '../components/TemplateModal'
import { useSearchParams } from 'next/navigation'

const VIEW_META = {
  leads: { title: 'Dashboard de prospecção', breadcrumb: 'Leads' },
  kanban: { title: 'Funil de vendas', breadcrumb: 'Funil Kanban' },
  scripts: { title: 'Biblioteca de scripts', breadcrumb: 'Scripts de abordagem' },
  import: { title: 'Importar oportunidades', breadcrumb: 'Importar lista' },
}

const EMPTY_FILTERS = {
  search: '',
  category: '',
  location: '',
  minRating: '',
  presence: '',
  status: ''
}

function DashboardContent() {
  const searchParams = useSearchParams()

  const [db, setDb] = useState(null)
  const [userId, setUserId] = useState(null)
  const [view, setView] = useState('leads')
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS })
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState(null)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false)
  const [toastState, setToastState] = useState(null)
  const [ready, setReady] = useState(false)
  const [userName, setUserName] = useState('')

  const isGuest = searchParams.get('mode') === 'guest'

  const notify = useCallback(
    (message, type = 'success') =>
      setToastState({ message, type, key: Date.now() }),
    []
  )

  const workspace =
    db?.workspaces.find((item) => item.id === db.activeWorkspaceId) || null

  const leads = db
    ? db.leads.filter((lead) => lead.listId === workspace?.id)
    : []

  const templates = db?.messageTemplates || []
  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) || null
  const activeMeta = VIEW_META[view] || VIEW_META.leads

  // Carrega os dados do usuário
  useEffect(() => {
    async function loadDashboard() {
      try {
        // MODO VISITANTE
        if (isGuest) {
          const stored = localStorage.getItem(STORAGE_KEY)

          const next = normalizeDatabase(
            stored ? JSON.parse(stored) : makeInitialDatabase()
          )

          setUserId(null)
          setDb(next)
          return
        }

        // MODO AUTENTICADO
        const {
          data: { user },
          error: authError
        } = await supabase.auth.getUser()

        if (authError) throw authError

        if (!user) {
          window.location.replace('/login')
          return
        }

        setUserId(user.id)
        setUserName(
  user.user_metadata?.full_name ||
  user.user_metadata?.name ||
  user.email ||
  'Usuário'
)

        // Busca as listas do usuário
        let workspaces = await getWorkspaces(user.id)

        // Cria a primeira lista caso não exista
        if (workspaces.length === 0) {
          const newWorkspace = await createWorkspace(
            'Minha prospecção',
            user.id
          )

          workspaces = [newWorkspace]
        }

        // Busca os leads de todas as listas
        const leadsByWorkspace = await Promise.all(
          workspaces.map((item) => getLeads(item.id))
        )

        const allLeads = leadsByWorkspace.flat()

        // Busca os scripts do usuário
        const messageTemplates = await getTemplates(user.id)

        // Monta a estrutura do Dashboard
        const next = normalizeDatabase({
          workspaces,
          leads: allLeads,
          messageTemplates,
          activeWorkspaceId: workspaces[0]?.id || null,
          activeTemplateId: messageTemplates[0]?.id || null,
          version: 1,
        })

        setDb(next)

      } catch (error) {
        console.error('Erro ao carregar o Dashboard:', error)

        notify(
          'Não foi possível carregar seus dados. Tente atualizar a página.',
          'error'
        )

        if (isGuest) {
          setDb(makeInitialDatabase())
        }

      } finally {
        setReady(true)
      }
    }

    loadDashboard()
  }, [isGuest, notify])

  // Apenas visitantes salvam dados no localStorage
  useEffect(() => {
    if (!isGuest || !ready || !db) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
    } catch (error) {
      console.error(error)
      notify(
        'O armazenamento do navegador está cheio ou indisponível.',
        'error'
      )
    }
  }, [db, ready, notify, isGuest])

  // Remove notificações automaticamente
  useEffect(() => {
    if (!toastState) return

    const timer = window.setTimeout(
      () => setToastState(null),
      2800
    )

    return () => window.clearTimeout(timer)
  }, [toastState])

  // Atalho ESC
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedLeadId(null)
        setIsTemplateModalOpen(false)
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function changeView(nextView) {
    setView(nextView)
    setMobileOpen(false)
  }

  function updateDatabase(updater) {
    setDb((current) => current ? updater(current) : current)
  }

  async function changeLeadStatus(id, status) {
  if (!STATUS.some((item) => item.id === status)) return

  const now = new Date().toISOString()

  const lead = db?.leads.find((item) => item.id === id)
  if (!lead) return

  const history = lead.status === status
    ? (lead.history || [])
    : [{ status, at: now }, ...(lead.history || [])]

  const updatedLead = {
    status,
    updatedAt: now,
    history
  }

  // Atualiza a interface imediatamente
  updateDatabase((current) => ({
    ...current,
    leads: current.leads.map((item) =>
      item.id !== id
        ? item
        : { ...item, ...updatedLead }
    )
  }))

  // Se estiver logado, salva também no Supabase
  if (userId) {
    try {
      await updateLead(id, {
        status,
        history
      })
    } catch (error) {
      console.error('Erro ao salvar status:', error)
      notify('Não foi possível salvar o status no banco.')
      return
    }
  }

  notify(
    `Status atualizado: ${STATUS.find((item) => item.id === status)?.label || status}.`
  )
}

  async function saveLeadNote(id, note) {
  const updatedAt = new Date().toISOString()

  // Atualiza a anotação na tela
  updateDatabase((current) => ({
    ...current,
    leads: current.leads.map((lead) =>
      lead.id === id
        ? { ...lead, note, updatedAt }
        : lead
    )
  }))

  // Se estiver logado, salva também no Supabase
  if (userId) {
    try {
      await updateLead(id, { note })
    } catch (error) {
      console.error('Erro ao salvar anotação:', error)
      notify('Não foi possível salvar a anotação no banco.')
      return
    }
  }

  notify('Anotação salva.')
}

  function switchWorkspace(id) {
    updateDatabase((current) => ({
      ...current,
      activeWorkspaceId: id
    }))

    setSelectedLeadId(null)
    setFilters({ ...EMPTY_FILTERS })
  }

  async function deleteCurrentWorkspace() {
  if (!workspace) return

  if (!window.confirm(
    `Excluir a lista “${workspace.name}” e todos os seus leads? Essa ação não pode ser desfeita.`
  )) return

  try {
    // Exclui do Supabase quando estiver logado
    if (userId) {
      await deleteWorkspaceFromDatabase(workspace.id, userId)
    }

    // Atualiza a interface
    updateDatabase((current) => {
      const workspaces = current.workspaces.filter(
        (item) => item.id !== workspace.id
      )

      return {
        ...current,
        workspaces,
        leads: current.leads.filter(
          (lead) => lead.listId !== workspace.id
        ),
        activeWorkspaceId: workspaces[0]?.id || null
      }
    })

    setSelectedLeadId(null)
    notify('Lista excluída.')
  } catch (error) {
    console.error('Erro ao excluir lista:', error)
    notify('Não foi possível excluir a lista.')
  }
}
  // Importa e salva os leads
  async function importRecords(records, listName) {
    if (!records.length) {
      notify('Não encontrei uma lista de empresas nesse arquivo.', 'error')
      return false
    }

    try {
      const name = listName.trim() ||
        `Lista importada · ${new Date().toLocaleDateString('pt-BR')}`

      // MODO VISITANTE
      if (isGuest) {
        const workspaceId = uid('list')

        const newWorkspace = {
          id: workspaceId,
          name,
          createdAt: new Date().toISOString(),
        }

        const normalized = records.map((raw) =>
          normalizeLead(raw, workspaceId)
        )

        updateDatabase((current) => ({
          ...current,
          workspaces: [newWorkspace, ...current.workspaces],
          leads: [...current.leads, ...normalized],
          activeWorkspaceId: workspaceId,
        }))

        setFilters({ ...EMPTY_FILTERS })
        setView('leads')

        notify(`${normalized.length} leads importados com sucesso.`)

        return true
      }

      // MODO AUTENTICADO: cria lista no Supabase
      const newWorkspace = await createWorkspace(name, userId)

      const normalized = records.map((raw) =>
        normalizeLead(raw, newWorkspace.id)
      )

      const savedLeads = await saveLeads(
        normalized,
        newWorkspace.id,
        userId
      )

      updateDatabase((current) => ({
        ...current,
        workspaces: [newWorkspace, ...current.workspaces],
        leads: [...current.leads, ...savedLeads],
        activeWorkspaceId: newWorkspace.id,
      }))

      setFilters({ ...EMPTY_FILTERS })
      setView('leads')

      notify(`${savedLeads.length} leads importados e salvos no banco!`)

      return true

    } catch (error) {
      console.error('Erro ao importar leads:', error)
      notify('Não foi possível salvar os leads. Tente novamente.', 'error')
      return false
    }
  }

  // Interpreta JSON ou CSV
  async function importData(rawText, listName) {
    const content = rawText.trim().replace(/^\uFEFF/, '')

    if (!content) {
      notify('Selecione um arquivo ou cole um CSV/JSON primeiro.', 'error')
      return
    }

    // JSON
    if (content.startsWith('[') || content.startsWith('{')) {
      let payload

      try {
        payload = JSON.parse(content)
      } catch {
        notify('JSON inválido. Confira vírgulas, aspas e colchetes.', 'error')
        return
      }

      await importRecords(extractLeadArray(payload), listName)
      return
    }

    // CSV
    const parsed = Papa.parse(content, {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: (header) => header.trim(),
    })

    if (parsed.errors?.length && !parsed.data?.length) {
      notify(
        'Não foi possível interpretar o CSV. Confira o separador e os cabeçalhos.',
        'error'
      )
      return
    }

    const records = (parsed.data || []).filter((row) =>
      Object.values(row).some((value) => String(value ?? '').trim())
    )

    if (!records.length) {
      notify('Não encontrei linhas de empresas nesse CSV.', 'error')
      return
    }

    await importRecords(records, listName)
  }

  // Carrega empresas fictícias
  async function loadExampleData() {
    const name = `Demonstração · Negócios locais ${new Date().toLocaleDateString('pt-BR')}`

    const success = await importRecords(EXAMPLE_LEADS, name)

    if (success) {
      notify('8 empresas fictícias adicionadas à sua lista.')
    }
  }

  // Exporta os leads para CSV
  function exportCsv() {
    if (!leads.length) {
      notify('Não há leads para exportar.', 'error')
      return
    }

    const filtered = leads.filter((lead) => {
      const haystack = [
        lead.name,
        lead.category,
        lead.address,
        lead.neighborhood,
        lead.city,
        lead.state,
        lead.phone,
        lead.website
      ].join(' ').toLowerCase()

      if (filters.search && !haystack.includes(filters.search.toLowerCase().trim())) return false
      if (filters.category && lead.category !== filters.category) return false
      if (filters.location && ![lead.city, lead.state, lead.neighborhood, lead.address].join(' ').toLowerCase().includes(filters.location.toLowerCase().trim())) return false
      if (filters.minRating && Number(lead.rating || 0) < Number(filters.minRating)) return false
      if (filters.presence && lead.presence !== filters.presence) return false
      if (filters.status && lead.status !== filters.status) return false

      return true
    })

    if (!filtered.length) {
      notify('Não há leads para exportar com os filtros atuais.', 'error')
      return
    }

    const headers = [
      'Empresa', 'Categoria', 'Telefone', 'Celular WhatsApp válido',
      'Website', 'Presença digital', 'Endereço', 'Bairro', 'Cidade',
      'UF', 'Avaliação', 'Quantidade de avaliações', 'Fotos',
      'Score', 'Prioridade', 'Status', 'Diagnóstico', 'URL Google Maps'
    ]

    const statusLabel = (id) =>
      STATUS.find((item) => item.id === id)?.label || 'Novo'

    const presenceLabel = (value) =>
      ({
        none: 'Sem site',
        social: 'Só rede social / link bio',
        own: 'Site próprio'
      })[value] || 'Não identificado'

    const rows = filtered.map((lead) => [
      lead.name,
      lead.category,
      lead.phone,
      isBrazilianMobile(lead.phone) ? 'Sim' : 'Não',
      lead.website,
      presenceLabel(lead.presence),
      lead.address,
      lead.neighborhood,
      lead.city,
      lead.state,
      lead.rating ?? '',
      lead.reviewsCount,
      lead.imagesCount,
      lead.score,
      lead.priority,
      statusLabel(lead.status),
      (lead.diagnostics || []).map((item) => item.label).join('; '),
      lead.url
    ])

    const quote = (value) =>
      `"${String(value ?? '').replace(/"/g, '""')}"`

    const csv = '\uFEFF' +
      [headers, ...rows].map((row) => row.map(quote).join(';')).join('\r\n')

    const blobUrl = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    )

    const link = document.createElement('a')
    link.href = blobUrl
    link.download = `prospecta-${(workspace?.name || 'leads').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`

    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(blobUrl)

    notify(`${filtered.length} leads exportados para CSV.`)
  }

  function setActiveTemplate(id) {
    if (!templates.some((item) => item.id === id)) return

    updateDatabase((current) => ({
      ...current,
      activeTemplateId: id
    }))

    notify('Script ativo atualizado.')
  }

  async function saveTemplate(template) {
  try {
    let savedTemplate = template

    if (userId) {
      savedTemplate = await saveTemplateToDatabase(template, userId)
    }

    updateDatabase((current) => {
      const index = current.messageTemplates.findIndex(
        (item) => item.id === savedTemplate.id
      )

      const messageTemplates = [...current.messageTemplates]

      if (index >= 0) {
        messageTemplates[index] = savedTemplate
      } else {
        messageTemplates.unshift(savedTemplate)
      }

      return {
        ...current,
        messageTemplates,
        activeTemplateId: current.activeTemplateId || savedTemplate.id
      }
    })

    setIsTemplateModalOpen(false)
    setEditingTemplate(null)

    notify('Script salvo com sucesso.')
  } catch (error) {
    console.error('Erro ao salvar script:', error)
    notify('Não foi possível salvar o script.')
  }
}
 async function deleteTemplate(template) {
  if (!window.confirm(`Excluir o script “${template.name}”?`)) return

  try {
    // Exclui do Supabase quando estiver logado
    if (userId) {
      await deleteTemplateFromDatabase(template.id, userId)
    }

    updateDatabase((current) => {
      const messageTemplates = current.messageTemplates.filter(
        (item) => item.id !== template.id
      )

      const activeTemplateId =
        current.activeTemplateId === template.id
          ? (messageTemplates[0]?.id || null)
          : current.activeTemplateId

      return {
        ...current,
        messageTemplates,
        activeTemplateId
      }
    })

    notify('Script excluído.')
  } catch (error) {
    console.error('Erro ao excluir script:', error)
    notify('Não foi possível excluir o script.')
  }
}
  if (!ready || !db) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Carregando painel do Fichilo...
      </div>
    )
  }

  return (
    <div className="dash-app flex min-h-screen bg-slate-50 text-slate-800 antialiased">
      <Sidebar
        view={view}
        setView={changeView}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        workspace={workspace}
        leadsCount={leads.length}
        workspaces={db.workspaces}
        onSwitchWorkspace={switchWorkspace}
        onDeleteWorkspace={deleteCurrentWorkspace}
        isGuest={isGuest}
        userName={userName}
      />

      <main className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={19} />
            </button>

            <div className="min-w-0">
              <div className="mb-0.5 flex items-center gap-2 text-[10px] font-medium text-slate-400">
                <span>Fichilo</span>
                <ChevronRight size={12} />
                <span>{activeMeta.breadcrumb}</span>
              </div>

              <h1 className="truncate text-lg font-bold leading-tight tracking-tight text-slate-900 md:text-xl">
                {activeMeta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isGuest && (
              <span className="hidden items-center gap-1.5 rounded-full border border-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-800 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                Modo Convidado
              </span>
            )}

            <button
              type="button"
              onClick={() => changeView('import')}
              className="dash-btn dash-btn-primary"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Nova lista</span>
              <span className="hidden">Importar</span>
            </button>
          </div>
        </header>

        <div className="main-pad mx-auto max-w-[1600px] px-4 py-6 md:px-8">
          <StatsCards leads={leads} workspaceName={workspace?.name} />

          {view === 'leads' && (
            <LeadsView
              leads={leads}
              templates={templates}
              activeTemplateId={db.activeTemplateId}
              setActiveTemplateId={setActiveTemplate}
              filters={filters}
              setFilters={setFilters}
              onImport={() => changeView('import')}
              onExample={loadExampleData}
              onExport={exportCsv}
              onOpenLead={(lead) => setSelectedLeadId(lead.id)}
              onStatusChange={changeLeadStatus}
            />
          )}

          {view === 'kanban' && (
            <KanbanView
              leads={leads}
              onOpenLead={(lead) => setSelectedLeadId(lead.id)}
              onStatusChange={changeLeadStatus}
            />
          )}

          {view === 'scripts' && (
            <ScriptsView
              templates={templates}
              activeTemplateId={db.activeTemplateId}
              onNew={() => {
                setEditingTemplate(null)
                setIsTemplateModalOpen(true)
              }}
              onEdit={(template) => {
                setEditingTemplate(template)
                setIsTemplateModalOpen(true)
              }}
              onDelete={deleteTemplate}
              onActivate={setActiveTemplate}
            />
          )}

          {view === 'import' && (
            <ImportView
              onImportData={importData}
              onExample={loadExampleData}
              toast={notify}
            />
          )}
        </div>
      </main>

      {selectedLead && (
        <LeadDrawer
          key={selectedLead.id}
          lead={selectedLead}
          templates={templates}
          activeTemplateId={db.activeTemplateId}
          onClose={() => setSelectedLeadId(null)}
          onStatusChange={changeLeadStatus}
          onSaveNote={saveLeadNote}
          onActiveTemplateChange={setActiveTemplate}
          toast={notify}
        />
      )}

      {isTemplateModalOpen && (
        <TemplateModal
          template={editingTemplate}
          onClose={() => {
            setIsTemplateModalOpen(false)
            setEditingTemplate(null)
          }}
          onSave={saveTemplate}
        />
      )}

      {toastState && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-[90] max-w-[calc(100%-28px)] -translate-x-1/2 rounded-xl px-4 py-3 text-xs font-semibold text-white shadow-xl ${
            toastState.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'
          }`}
        >
          {toastState.type === 'error'
            ? <AlertCircle size={14} className="mr-2 inline" />
            : <Check size={14} className="mr-2 inline" />
          }
          {toastState.message}
        </div>
      )}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Carregando painel...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}
