import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { runnerImport } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const { module } = await runnerImport(
  '/src/features/sharing/server/render-share-card.server.tsx',
  { root, configFile: false, resolve: { alias: { '@': `${root}src` } } },
)

await writeFile(`${root}public/share-home.png`, await module.renderHomeCard())
