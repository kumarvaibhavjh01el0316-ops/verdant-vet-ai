export function safeSetItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    console.warn(`[Storage] Quota or storage error setting "${key}":`, err);
    try {
      // Attempt quota recovery by trimming large data or image base64 strings
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        // Keep most recent items and strip high-res base64 data
        const lightweight = parsed.slice(-8).map((item: any) => {
          const newItem = { ...item };
          if (typeof newItem.image === "string" && newItem.image.startsWith("data:image") && newItem.image.length > 50000) {
            newItem.image = "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600";
          }
          if (Array.isArray(newItem.healthLogs)) {
            newItem.healthLogs = newItem.healthLogs.slice(-5).map((log: any) => {
              if (typeof log.image === "string" && log.image.startsWith("data:image") && log.image.length > 50000) {
                return { ...log, image: undefined };
              }
              return log;
            });
          }
          return newItem;
        });
        localStorage.setItem(key, JSON.stringify(lightweight));
        return true;
      }
    } catch (fallbackErr) {
      console.warn(`[Storage] Recovery failed for "${key}":`, fallbackErr);
    }
    return false;
  }
}

export function safeGetItem<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed !== null && parsed !== undefined) return parsed;
    }
  } catch (err) {
    console.warn(`[Storage] Error reading "${key}":`, err);
  }
  return fallback;
}
