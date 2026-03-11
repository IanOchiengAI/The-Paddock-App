export function safeGet<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    if (!val) return fallback;
    return JSON.parse(val) as T;
  } catch (e) {
    console.warn(`localStorage read failed: ${key}`, e);
    return fallback;
  }
}

export function safeSet(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`localStorage write failed: ${key}`, e);
  }
}

export function sanitizeInput(input: string, limit: number = 500): string {
  if (!input) return "";
  // Strip HTML tags
  const stripped = input.replace(/<[^>]*>?/gm, '');
  // Basic script injection prevention (though stripped tags handles most)
  const sanitized = stripped.replace(/javascript:/gi, '').replace(/on\w+=/gi, '');
  // Enforce limit
  return sanitized.slice(0, limit);
}
