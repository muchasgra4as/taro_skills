const STORAGE_KEY = 'vision-board-data'

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Failed to save data:', e)
  }
}

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.warn('Failed to load data:', e)
    return null
  }
}

export function clearData() {
  localStorage.removeItem(STORAGE_KEY)
}
