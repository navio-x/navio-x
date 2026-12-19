import { reactive } from 'vue'

// One book per network: an address is only valid on the network it belongs to.
const KEY_PREFIX = 'address_book_'
const books = reactive({})

const normalize = (address) => String(address || '').trim().toLowerCase()

const isEntry = (e) => !!e && typeof e.id === 'string' && typeof e.label === 'string' && typeof e.address === 'string'

function load(network) {
  if (!books[network]) {
    let entries = []
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY_PREFIX + network))
      if (Array.isArray(parsed)) entries = parsed.filter(isEntry)
    } catch (e) {
      console.log('Address book could not be read', e)
    }
    books[network] = entries
  }
  return books[network]
}

// Persist first, so the list on screen never shows something that was not saved.
function save(network, entries) {
  localStorage.setItem(KEY_PREFIX + network, JSON.stringify(entries))
  books[network] = entries
}

export function getAddressBook(network) {
  return [...load(network)].sort((a, b) => a.label.localeCompare(b.label))
}

export function findByAddress(network, address) {
  const wanted = normalize(address)
  return load(network).find((e) => normalize(e.address) === wanted)
}

// Adds an entry, or updates the one with the given id.
export function saveAddress(network, { id, label, address }) {
  const entry = {
    id: id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    label: String(label || '').trim(),
    address: String(address || '').trim(),
  }
  if (!entry.label) throw new Error('Label is required.')
  if (!entry.address) throw new Error('Address is required.')
  const existing = findByAddress(network, entry.address)
  if (existing && existing.id !== id) {
    throw new Error(`This address is already saved as "${existing.label}".`)
  }
  const entries = load(network)
  save(network, id ? entries.map((e) => (e.id === id ? entry : e)) : [...entries, entry])
}

export function removeAddress(network, id) {
  save(network, load(network).filter((e) => e.id !== id))
}

// Clears localStorage but keeps saved addresses: they are user data, not preferences.
export function clearStorageExceptAddressBook() {
  const keep = Object.keys(localStorage)
    .filter((key) => key.startsWith(KEY_PREFIX))
    .map((key) => [key, localStorage.getItem(key)])
  localStorage.clear()
  keep.forEach(([key, value]) => localStorage.setItem(key, value))
}
