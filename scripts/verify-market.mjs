import crypto from 'node:crypto'
import fs from 'node:fs'

const root = process.cwd()
const index = JSON.parse(fs.readFileSync('market.json', 'utf8'))
const raw = Buffer.from(fs.readFileSync('market-key.pub', 'utf8').trim(), 'base64')
const key = crypto.createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), raw]), format: 'der', type: 'spki' })
if (index.schemaVersion !== 'hbot.plugin-market/v1') throw new Error('bad market schemaVersion')
for (const entry of index.plugins) {
  const bytes = fs.readFileSync(entry.file)
  const sha = crypto.createHash('sha256').update(bytes).digest('hex')
  if (sha !== entry.sha256) throw new Error(entry.id + ': sha256 mismatch')
  if (bytes.length !== entry.size) throw new Error(entry.id + ': size mismatch')
  const input = 'hbot.plugin-market/v1\n' + [entry.id, entry.version, entry.sha256, entry.file, entry.size].join('\n')
  const ok = crypto.verify(null, Buffer.from(input, 'utf8'), key, Buffer.from(entry.signature, 'base64'))
  if (!ok) throw new Error(entry.id + ': signature mismatch')
  console.log('ok', entry.id, entry.version, entry.file)
}
