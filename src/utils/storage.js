const KEY = 'mpt:days'

export function getTodayKey() {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export function keyFromDate(d) {
  const dt = new Date(d)
  const mm = String(dt.getMonth() + 1).padStart(2, '0')
  const dd = String(dt.getDate()).padStart(2, '0')
  return `${dt.getFullYear()}-${mm}-${dd}`
}

function loadMap() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveMap(map) {
  localStorage.setItem(KEY, JSON.stringify(map))
}

export function loadDay(key) {
  const map = loadMap()
  return map[key] || null
}

export function saveDay(key, data) {
  const map = loadMap()
  map[key] = data
  saveMap(map)
}

export function resetDay(key) {
  const map = loadMap()
  delete map[key]
  saveMap(map)
}

export function getAllDays() {
  const map = loadMap()
  return map
}

export function getDaysInRange(startDate, endDate) {
  const map = loadMap()
  const result = {}
  Object.keys(map).forEach(key => {
    if (key >= startDate && key <= endDate) {
      result[key] = map[key]
    }
  })
  return result
}

const LEADS_KEY = 'mpt:leads'

export function loadLeads() {
  try {
    const raw = localStorage.getItem(LEADS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveLeads(leads) {
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads))
}

export function addLead(lead) {
  const leads = loadLeads()
  leads.push({ ...lead, id: Date.now() })
  saveLeads(leads)
}

export function deleteLead(id) {
  const leads = loadLeads().filter(l => l.id !== id)
  saveLeads(leads)
}
