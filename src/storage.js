// FR008: reading and writing the diary in the browser's localStorage.
// localStorage only holds text, so the list is converted with JSON.

const STORAGE_KEY = "diaryEntries";

// FR012: used when the app opens.
// Returns the stored entries, or an empty list if nothing is stored yet.
export function loadEntries() {
    const text = localStorage.getItem(STORAGE_KEY);
    return text ? JSON.parse(text) : [];
}

// Replaces the stored entries with the given list.
export function saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
