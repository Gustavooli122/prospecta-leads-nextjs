export const STORAGE_KEY = 'prospecta-mvp-v1'

export const STATUS = [
  { id: 'novo', label: 'Novo', dot: 'bg-slate-400' },
  { id: 'salvo', label: 'Salvo / Prioritário', dot: 'bg-indigo-500' },
  { id: 'contatado', label: 'Contatado', dot: 'bg-sky-500' },
  { id: 'respondeu', label: 'Respondeu', dot: 'bg-violet-500' },
  { id: 'proposta', label: 'Proposta Enviada', dot: 'bg-amber-500' },
  { id: 'fechado', label: 'Fechado', dot: 'bg-emerald-500' },
  { id: 'descartado', label: 'Descartado', dot: 'bg-rose-500' },
]

export const DEFAULT_TEMPLATES = [
  {
    id: 'tpl-site', name: 'Oferta de site / Landing Page', category: 'Criação de sites',
    content: 'Olá! Tudo bem? Meu nome é Gustavo. Encontrei a {empresa} no Google e percebi uma oportunidade: ter uma página própria pode ajudar mais pessoas de {cidade} a conhecer seus serviços e entrar em contato. Trabalho com criação de sites e landing pages para negócios locais. Posso te enviar um exemplo?',
  },
  {
    id: 'tpl-trafego', name: 'Tráfego pago / Presença no Google', category: 'Marketing digital',
    content: 'Oi! Tudo certo? Vi o perfil da {empresa}, do segmento de {categoria}, em {cidade}. Notei o seguinte ponto: {diagnostico}. Trabalho ajudando empresas locais a melhorar sua presença digital e atrair novas oportunidades pelo Google. Faz sentido eu te mostrar algumas ideias sem compromisso?',
  },
  {
    id: 'tpl-consultivo', name: 'Abordagem curta consultiva', category: 'Primeiro contato',
    content: 'Olá! Tudo bem? Encontrei a {empresa} pesquisando empresas de {categoria} em {cidade}. Trabalho com soluções digitais para negócios locais e identifiquei uma possível oportunidade: {diagnostico}. Posso fazer uma pergunta rápida sobre como vocês atraem novos clientes hoje?',
  },
]

export const EXAMPLE_LEADS = [
  { title: 'Clínica Horizonte Odontologia', categoryName: 'Clínica odontológica', totalScore: 4.3, reviewsCount: 146, website: '', phone: '', address: 'Rua da Paz, 410 - Centro', neighborhood: 'Centro', city: 'Campo Grande', state: 'MS', claimThisBusiness: true, imagesCount: 3, openingHours: [{ day: 'Monday', hours: '08:00–18:00' }, { day: 'Tuesday', hours: '08:00–18:00' }, { day: 'Wednesday', hours: '08:00–18:00' }, { day: 'Thursday', hours: '08:00–18:00' }, { day: 'Friday', hours: '08:00–17:00' }, { day: 'Saturday', hours: '08:00–12:00' }, { day: 'Sunday', hours: 'Fechado' }], isSample: true },
  { title: 'Studio Bella Face', categoryName: 'Clínica de estética', totalScore: 4.8, reviewsCount: 82, website: 'https://instagram.com/studiobellaface', phone: '', address: 'Av. Afonso Pena, 1250', neighborhood: 'Centro', city: 'Campo Grande', state: 'MS', claimThisBusiness: false, imagesCount: 12, isSample: true },
  { title: 'Auto Center Pantanal', categoryName: 'Centro automotivo', totalScore: 4.1, reviewsCount: 224, website: 'https://autocenterpantanal.com.br', phone: '', address: 'Av. Mato Grosso, 980', neighborhood: 'Santa Fé', city: 'Campo Grande', state: 'MS', claimThisBusiness: true, imagesCount: 2, isSample: true },
  { title: 'Espaço Vitta Pilates', categoryName: 'Estúdio de pilates', totalScore: 4.7, reviewsCount: 39, website: 'https://linktr.ee/espacovitta', phone: '', address: 'Rua Bahia, 775', neighborhood: 'Jardim dos Estados', city: 'Campo Grande', state: 'MS', claimThisBusiness: false, imagesCount: 4, isSample: true },
  { title: 'Pet Shop Amigo Fiel', categoryName: 'Pet shop', totalScore: 4.6, reviewsCount: 318, website: '', phone: '', address: 'Rua 14 de Julho, 2210', neighborhood: 'Centro', city: 'Campo Grande', state: 'MS', claimThisBusiness: false, imagesCount: 18, isSample: true },
  { title: 'Dra. Marina Alves — Dermatologia', categoryName: 'Dermatologista', totalScore: 4.9, reviewsCount: 67, website: 'https://dramarinaalves.com.br', phone: '', address: 'Rua Abrão Júlio Rahe, 540', neighborhood: 'Jardim dos Estados', city: 'Campo Grande', state: 'MS', claimThisBusiness: false, imagesCount: 9, isSample: true },
  { title: 'Café Ipê Amarelo', categoryName: 'Cafeteria', totalScore: 4.2, reviewsCount: 18, website: 'https://facebook.com/cafeipeamarelo', phone: '', address: 'Rua Antônio Maria Coelho, 1600', neighborhood: 'Centro', city: 'Campo Grande', state: 'MS', claimThisBusiness: true, imagesCount: 1, isSample: true },
  { title: 'Contábil Prime MS', categoryName: 'Serviços de contabilidade', totalScore: 4.5, reviewsCount: 112, website: 'https://contabilprimems.com.br', phone: '', address: 'Av. Ceará, 320', neighborhood: 'Vila Célia', city: 'Campo Grande', state: 'MS', claimThisBusiness: false, imagesCount: 7, isSample: true },
]

export const uid = (prefix = 'id') => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
export const digits = (value) => String(value ?? '').replace(/\D/g, '')
export const formatNumber = (value) => new Intl.NumberFormat('pt-BR').format(Number(value || 0))
export const formatDate = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}

export function normalizePhone(value) {
  let number = digits(value)
  if (number.startsWith('55') && number.length >= 12) number = number.slice(2)
  return number
}

export function isBrazilianMobile(value) {
  return /^[1-9]{2}9\d{8}$/.test(normalizePhone(value))
}

export function whatsappUrl(phone, message = '') {
  const local = normalizePhone(phone)
  if (!isBrazilianMobile(local)) return ''
  return `https://wa.me/55${local}?text=${encodeURIComponent(message)}`
}

const SOCIAL_DOMAINS = ['instagram.com', 'facebook.com', 'fb.com', 'linktr.ee', 'beacons.ai', 'wa.me', 'whatsapp.com', 'mechamenozap', 'sites.google.com', 'manus.space', 'tiktok.com', 'youtube.com', 'youtu.be', 'linkedin.com', 'pinterest.com', 'twitter.com', 'x.com', 'bio.site', 'carrd.co']
const DIRECTORY_DOMAINS = ['doctoralia.com.br', 'getninjas.com.br', 'guiamais.com.br', 'telelistas.net', 'apontador.com.br', 'solutudo.com.br', 'econodata.com.br', 'instagram.com']

export function safeHttpUrl(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  try {
    const parsed = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : ''
  } catch { return '' }
}

export function classifyPresence(website) {
  const raw = String(website || '').trim()
  if (!raw) return 'none'
  let host = ''
  try { host = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname.toLowerCase().replace(/^www\./, '') }
  catch { host = raw.toLowerCase().replace(/^https?:\/\//, '').split('/')[0].replace(/^www\./, '') }
  if (SOCIAL_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`) || host.includes(domain))) return 'social'
  if (DIRECTORY_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`))) return 'social'
  return 'own'
}

export function getDiagnostics(lead) {
  const tags = []
  const presence = classifyPresence(lead.website)
  if (presence !== 'own') tags.push({ label: 'Sem site próprio', tone: 'amber' })
  if (lead.claimThisBusiness === true || String(lead.claimThisBusiness).toLowerCase() === 'true') tags.push({ label: 'Perfil Google não reivindicado', tone: 'violet' })
  if (lead.imagesCount !== null && lead.imagesCount !== undefined && Number(lead.imagesCount) < 5) tags.push({ label: 'Poucas fotos', tone: 'slate' })
  if (Number.isFinite(Number(lead.rating)) && Number(lead.rating) > 0 && Number(lead.rating) < 4.5) tags.push({ label: 'Nota abaixo de 4,5', tone: 'rose' })
  if (Number(lead.reviewsCount) > 100) tags.push({ label: 'Alta demanda', tone: 'emerald' })
  return tags
}

export function calculateOpportunityScore(lead) {
  let score = 22
  const presence = classifyPresence(lead.website)
  if (presence === 'none') score += 28
  else if (presence === 'social') score += 20
  else score -= 16
  if (lead.claimThisBusiness === true || String(lead.claimThisBusiness).toLowerCase() === 'true') score += 14
  if (lead.imagesCount !== null && lead.imagesCount !== undefined && Number(lead.imagesCount) < 5) score += 10
  if (Number(lead.rating) > 0 && Number(lead.rating) < 4.5) score += 8
  if (Number(lead.reviewsCount) > 100) score += 14
  if (Number(lead.reviewsCount) > 300) score += 5
  return Math.max(0, Math.min(100, Math.round(score)))
}

function pick(obj, aliases, fallback = '') {
  for (const key of aliases) {
    const value = obj?.[key]
    if (value !== undefined && value !== null && value !== '') return value
  }
  return fallback
}

function parseBoolean(value) {
  if (value === true || value === 1) return true
  if (value === false || value === 0 || value === null || value === undefined || value === '') return false
  return ['true', '1', 'yes', 'sim'].includes(String(value).trim().toLowerCase())
}

export function normalizeLead(raw, listId) {
  const phoneRaw = pick(raw, ['phone', 'phoneUnformatted', 'phoneNumber', 'telephone', 'mobile', 'Telefone'])
  const ratingRaw = pick(raw, ['totalScore', 'rating', 'score', 'stars', 'Avaliação'], null)
  const reviewsRaw = pick(raw, ['reviewsCount', 'reviewCount', 'reviews_count', 'totalReviews', 'reviews', 'Quantidade de avaliações'], 0)
  const imagesRaw = pick(raw, ['imagesCount', 'imageCount', 'photosCount', 'photos_count', 'Fotos'], null)
  const lead = {
    id: uid('lead'), listId,
    name: String(pick(raw, ['title', 'name', 'businessName', 'placeName', 'Empresa', 'Nome da empresa'], 'Empresa sem nome')),
    category: String(pick(raw, ['categoryName', 'category', 'type', 'primaryCategory', 'Categoria'], 'Não informado')),
    rating: ratingRaw === null ? null : Number(String(ratingRaw).replace(',', '.')),
    reviewsCount: Number(String(reviewsRaw).replace(/\D/g, '')) || 0,
    phone: phoneRaw ? String(phoneRaw) : '', phoneNormalized: normalizePhone(phoneRaw),
    website: String(pick(raw, ['website', 'webSite', 'site', 'Website'], '')),
    address: String(pick(raw, ['address', 'fullAddress', 'streetAddress', 'Endereço'], '')),
    neighborhood: String(pick(raw, ['neighborhood', 'district', 'suburb', 'sublocality', 'Bairro'], '')),
    city: String(pick(raw, ['city', 'cityName', 'municipality', 'Cidade'], '')),
    state: String(pick(raw, ['state', 'stateCode', 'region', 'province', 'UF'], '')),
    url: String(pick(raw, ['url', 'googleMapsUrl', 'placeUrl', 'mapsUrl'], '')),
    openingHours: pick(raw, ['openingHours', 'opening_hours', 'hours', 'workHours'], null),
    permanentlyClosed: parseBoolean(pick(raw, ['permanentlyClosed', 'isPermanentlyClosed'], false)),
    temporarilyClosed: parseBoolean(pick(raw, ['temporarilyClosed', 'isTemporarilyClosed'], false)),
    claimThisBusiness: pick(raw, ['claimThisBusiness', 'isClaimed', 'claimed'], false),
    imagesCount: imagesRaw === null ? null : (Number(String(imagesRaw).replace(/\D/g, '')) || 0),
    status: 'novo', note: '', history: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), isSample: Boolean(raw.isSample),
  }
  lead.presence = classifyPresence(lead.website)
  lead.score = calculateOpportunityScore(lead)
  lead.priority = lead.score >= 65 ? 'high' : lead.score >= 40 ? 'medium' : 'low'
  lead.diagnostics = getDiagnostics(lead)
  return lead
}

export function extractLeadArray(payload) {
  if (Array.isArray(payload)) return payload
  if (!payload || typeof payload !== 'object') return []
  for (const key of ['results', 'data', 'leads', 'places', 'items', 'businesses', 'records']) {
    if (Array.isArray(payload[key])) return payload[key]
  }
  if (pick(payload, ['title', 'name', 'businessName'])) return [payload]
  return []
}

export function getLocationText(lead) {
  const locality = [lead.neighborhood, [lead.city, lead.state].filter(Boolean).join(' - ')].filter(Boolean).join(' · ')
  return locality || lead.address || 'Localização não informada'
}

export function getDiagnosisText(lead) {
  const presence = classifyPresence(lead.website)
  if (presence === 'none') return 'a empresa ainda não possui um site informado'
  if (presence === 'social') return 'a presença digital depende de rede social ou link de terceiros'
  if (lead.claimThisBusiness === true || String(lead.claimThisBusiness).toLowerCase() === 'true') return 'o perfil no Google pode não estar reivindicado'
  if (Number(lead.imagesCount) < 5) return 'o perfil tem poucas fotos para apresentar o negócio'
  return 'há espaço para fortalecer a presença digital e a conversão'
}

export function interpolateTemplate(template, lead) {
  const vars = {
    empresa: lead.name || 'sua empresa', cidade: lead.city || lead.neighborhood || 'sua região',
    categoria: lead.category || 'seu segmento', diagnostico: getDiagnosisText(lead),
  }
  return String(template || '').replace(/\{(empresa|cidade|categoria|diagnostico)\}/g, (_, key) => vars[key])
}

export function normalizeOpeningHours(hours) {
  const week = [
    ['Segunda-feira', ['monday', 'segunda-feira', 'segunda', 'mon']], ['Terça-feira', ['tuesday', 'terça-feira', 'terca-feira', 'terça', 'terca', 'tue']],
    ['Quarta-feira', ['wednesday', 'quarta-feira', 'quarta', 'wed']], ['Quinta-feira', ['thursday', 'quinta-feira', 'quinta', 'thu']],
    ['Sexta-feira', ['friday', 'sexta-feira', 'sexta', 'fri']], ['Sábado', ['saturday', 'sábado', 'sabado', 'sat']], ['Domingo', ['sunday', 'domingo', 'sun']],
  ]
  const result = week.map(([day]) => ({ day, hours: 'Não informado' }))
  if (!hours) return result
  const setDay = (dayName, value) => {
    const normalized = String(dayName).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const index = week.findIndex(([, aliases]) => aliases.some((alias) => normalized.includes(alias.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))))
    if (index >= 0) result[index].hours = String(value || 'Não informado')
  }
  if (Array.isArray(hours)) {
    for (const entry of hours) {
      if (typeof entry === 'string') {
        const match = entry.match(/^([^:]+):\s*(.*)$/)
        if (match) setDay(match[1], match[2])
      } else if (entry && typeof entry === 'object') {
        setDay(entry.day || entry.name || entry.weekday || '', entry.hours || entry.openingHours || entry.time || entry.value || entry.openingHoursText || '')
      }
    }
  } else if (typeof hours === 'object') {
    for (const [day, value] of Object.entries(hours)) setDay(day, typeof value === 'object' ? (value.hours || value.text || JSON.stringify(value)) : value)
  } else if (typeof hours === 'string') {
    hours.split(/[\n;|]+/).forEach((line) => {
      const match = line.match(/^\s*([^:]+):\s*(.*)$/)
      if (match) setDay(match[1], match[2])
    })
  }
  return result
}

export function makeInitialDatabase() {
  return { workspaces: [], leads: [], messageTemplates: [...DEFAULT_TEMPLATES], activeWorkspaceId: null, activeTemplateId: 'tpl-site', version: 1 }
}

export function normalizeDatabase(value) {
  const db = value && typeof value === 'object' ? value : makeInitialDatabase()
  if (!Array.isArray(db.workspaces)) db.workspaces = []
  if (!Array.isArray(db.leads)) db.leads = []
  if (!Array.isArray(db.messageTemplates) || !db.messageTemplates.length) db.messageTemplates = [...DEFAULT_TEMPLATES]
  if (!db.activeTemplateId) db.activeTemplateId = db.messageTemplates[0]?.id || null
  if (!db.activeWorkspaceId || !db.workspaces.some((item) => item.id === db.activeWorkspaceId)) db.activeWorkspaceId = db.workspaces[0]?.id || null
  return db
}
