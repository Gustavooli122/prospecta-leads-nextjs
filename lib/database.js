import { supabase } from './supabase'
import { DEFAULT_TEMPLATES } from '../app/lib/prospecta'

export async function getOrCreateWorkspace(userId) {
  // 1. Busca um workspace que já pertence ao usuário
  const { data: workspaces, error: searchError } = await supabase
    .from('workspaces')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })
    .limit(1)

  if (searchError) {
    throw searchError
  }

  // 2. Se já existe, retorna o primeiro
  if (workspaces.length > 0) {
    return workspaces[0]
  }

  // 3. Se não existe, cria um novo
  const { data: workspace, error: createError } = await supabase
    .from('workspaces')
    .insert({
      user_id: userId,
      name: 'Minha prospecção'
    })
    .select()
    .single()

  if (createError) {
    throw createError
  }

  return workspace
}
export async function getLeads(workspaceId) {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data.map(mapLeadFromDatabase)
}
export async function saveLeads(leads, workspaceId, userId) {
  if (!leads.length) return []

  const records = leads.map((lead) => ({
    workspace_id: workspaceId,
    user_id: userId,

    name: lead.name,
    category: lead.category,
    rating: lead.rating,
    reviews_count: lead.reviewsCount,
    phone: lead.phone,
    phone_normalized: lead.phoneNormalized,
    website: lead.website,
    address: lead.address,
    neighborhood: lead.neighborhood,
    city: lead.city,
    state: lead.state,
    url: lead.url,
    opening_hours: lead.openingHours,
    permanently_closed: lead.permanentlyClosed,
    temporarily_closed: lead.temporarilyClosed,
    claim_this_business: lead.claimThisBusiness,
    images_count: lead.imagesCount,
    status: lead.status || 'novo',
    note: lead.note || '',
    history: lead.history || [],
    is_sample: lead.isSample || false,
    presence: lead.presence,
    score: lead.score,
    priority: lead.priority,
    diagnostics: lead.diagnostics || []
  }))

  const { data, error } = await supabase
    .from('leads')
    .insert(records)
    .select()

  if (error) {
    throw error
  }

   return data.map(mapLeadFromDatabase)
}
export async function updateLead(leadId, updates) {
  const payload = {
    updated_at: new Date().toISOString(),
  }

  if (updates.status !== undefined) {
    payload.status = updates.status
  }

  if (updates.note !== undefined) {
    payload.note = updates.note
  }

  if (updates.history !== undefined) {
    payload.history = updates.history
  }

  const { data, error } = await supabase
    .from('leads')
    .update(payload)
    .eq('id', leadId)
    .select()
    .single()

  if (error) {
    throw error
  }

  return mapLeadFromDatabase(data)
}
export function mapLeadFromDatabase(lead) {
  return {
    id: lead.id,
    listId: lead.workspace_id,

    name: lead.name,
    category: lead.category || '',
    rating: lead.rating,
    reviewsCount: lead.reviews_count || 0,

    phone: lead.phone || '',
    phoneNormalized: lead.phone_normalized || '',

    website: lead.website || '',
    address: lead.address || '',
    neighborhood: lead.neighborhood || '',
    city: lead.city || '',
    state: lead.state || '',
    url: lead.url || '',

    openingHours: lead.opening_hours,
    permanentlyClosed: lead.permanently_closed,
    temporarilyClosed: lead.temporarily_closed,
    claimThisBusiness: lead.claim_this_business,
    imagesCount: lead.images_count,

    status: lead.status || 'novo',
    note: lead.note || '',
    history: lead.history || [],

    createdAt: lead.created_at,
    updatedAt: lead.updated_at,

    isSample: lead.is_sample,
    presence: lead.presence,
    score: lead.score,
    priority: lead.priority,
    diagnostics: lead.diagnostics || [],
  }
}
export async function getWorkspaces(userId) {
  const { data, error } = await supabase
    .from('workspaces')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data.map((workspace) => ({
    id: workspace.id,
    name: workspace.name,
    createdAt: workspace.created_at,
  }))
}
export async function createWorkspace(name, userId) {
  const { data, error } = await supabase
    .from('workspaces')
    .insert({
      name,
      user_id: userId,
    })
    .select()
    .single()

  if (error) {
    throw error
  }

  return {
    id: data.id,
    name: data.name,
    createdAt: data.created_at,
  }
}

export async function getTemplates(userId) {
  const { data, error } = await supabase
    .from('message_templates')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })

  if (error) {
    throw error
  }

  // Se o usuário ainda não possui modelos, cria os padrões
  if (data.length === 0) {
    const templates = DEFAULT_TEMPLATES.map((template) => ({
      user_id: userId,
      name: template.name,
      category: template.category,
      content: template.content,
    }))

    const { data: created, error: createError } = await supabase
      .from('message_templates')
      .insert(templates)
      .select()

    if (createError) {
      throw createError
    }

    return created.map(mapTemplateFromDatabase)
  }

  return data.map(mapTemplateFromDatabase)
}

function mapTemplateFromDatabase(template) {
  return {
    id: template.id,
    name: template.name,
    category: template.category || '',
    content: template.content,
    createdAt: template.created_at,
    updatedAt: template.updated_at,
  }
}

export async function saveTemplate(template, userId) {
  const payload = {
    user_id: userId,
    name: template.name,
    category: template.category || '',
    content: template.content,
    updated_at: new Date().toISOString(),
  }

  let query

  if (template.id) {
    query = supabase
      .from('message_templates')
      .update(payload)
      .eq('id', template.id)
      .eq('user_id', userId)
  } else {
    query = supabase
      .from('message_templates')
      .insert(payload)
  }

  const { data, error } = await query
    .select()
    .single()

  if (error) {
    throw error
  }

  return mapTemplateFromDatabase(data)
}

export async function deleteTemplate(templateId, userId) {
  const { error } = await supabase
    .from('message_templates')
    .delete()
    .eq('id', templateId)
    .eq('user_id', userId)

  if (error) {
    throw error
  }

  return true
}
export async function deleteWorkspace(workspaceId, userId) {
  // Primeiro, exclui os leads pertencentes à lista
  const { error: leadsError } = await supabase
    .from('leads')
    .delete()
    .eq('workspace_id', workspaceId)

  if (leadsError) {
    throw leadsError
  }

  // Depois, exclui a lista do usuário
  const { error: workspaceError } = await supabase
    .from('workspaces')
    .delete()
    .eq('id', workspaceId)
    .eq('user_id', userId)

  if (workspaceError) {
    throw workspaceError
  }
}