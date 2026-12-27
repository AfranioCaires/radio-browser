const API_URL =
  import.meta.env.VITE_RADIO_CLIENT_URL || 'https://de1.api.radio-browser.info/json/'

export async function fetchRadioBrowser(
  path: string,
  params: Record<string, string> = {},
  signal?: AbortSignal,
): Promise<unknown> {
  const url = new URL(path, API_URL.endsWith('/') ? API_URL : `${API_URL}/`)
  url.search = new URLSearchParams(params).toString()

  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Radio Browser answered ${response.status}`)

  return response.json()
}
