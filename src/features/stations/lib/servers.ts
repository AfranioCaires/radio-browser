const PUBLIC_SERVERS = [
  'https://de1.api.radio-browser.info/json/',
  'https://fi1.api.radio-browser.info/json/',
]

export function getServers(configured?: string) {
  if (!configured) return PUBLIC_SERVERS

  const server = configured.endsWith('/') ? configured : `${configured}/`
  // Someone with their own server does not expect the app to reach for the public ones.
  if (!PUBLIC_SERVERS.includes(server)) return [server]

  return [server, ...PUBLIC_SERVERS.filter((other) => other !== server)]
}
