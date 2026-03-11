const apiCache: Record<string, any> = {};

export async function cachedFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const cacheKey = url + (options?.method || 'GET');
  
  if (apiCache[cacheKey]) {
    return apiCache[cacheKey] as T;
  }

  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      // Try to parse error as JSON if possible
      let errorMessage = `API call failed: ${res.status} ${res.statusText || 'Unknown Error'}`;
      try {
        const errorData = await res.json();
        if (errorData.error) errorMessage += ` - ${errorData.error}`;
      } catch (e) {
        // Not JSON, ignore
      }
      throw new Error(errorMessage);
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      const text = await res.text();
      console.warn(`[API Debug] Expected JSON but got ${contentType}. Body: ${text.substring(0, 200)}`);
      throw new Error(`Expected JSON response but got ${contentType}`);
    }

    const data = await res.json();
    apiCache[cacheKey] = data;
    return data as T;
  } catch (error) {
    // Suppress error logging for 503 (Service Unavailable) as we handle it with fallbacks
    if (!(error instanceof Error && error.message.includes('503'))) {
      console.error(`Fetch error for ${url}:`, error);
    }
    throw error;
  }
}
