// Thin wrapper around localStorage so it can later be swapped for real API calls
// without touching any component. Every read/write for app data goes through here.

const NAMESPACE = 'mdcr'; // MetroDrive Taxi & Travels

export function storageKey(key) {
  return `${NAMESPACE}:${key}`;
}

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(storageKey(key));
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read "${key}" from storage`, err);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`Failed to write "${key}" to storage`, err);
    return false;
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(storageKey(key));
    return true;
  } catch (err) {
    console.error(`Failed to remove "${key}" from storage`, err);
    return false;
  }
}

export function clearAppStorage() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(`${NAMESPACE}:`))
    .forEach((k) => localStorage.removeItem(k));
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
