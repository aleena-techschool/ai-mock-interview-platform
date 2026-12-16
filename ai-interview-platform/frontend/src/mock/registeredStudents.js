// Students created by an admin through the "Add Student" page.
// TEMPORARY mock persistence (localStorage) until the backend exists.
// Passwords are never stored in plain text: only a salted SHA-256 hash.

const STORAGE_KEY = "registeredStudents";

export function loadRegisteredStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegisteredStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}
