// Turns a short-lived user token from Meta's Graph API Explorer into a long-lived Page
// token and saves it as this repo's FB_PAGE_TOKEN secret on GitHub. Input is hidden and
// nothing secret is printed or written to disk. Run it yourself from the repo root:
//   node <folder>/save-token.mjs
import { spawnSync } from 'node:child_process'
import { createInterface } from 'node:readline'
import { Writable } from 'node:stream'
import { GRAPH } from './config.mjs'

const repo = spawnSync('gh', ['repo', 'view', '--json', 'nameWithOwner', '-q', '.nameWithOwner'], { encoding: 'utf8' })
const REPO = repo.stdout?.trim()
if (repo.status !== 0 || !REPO) throw new Error('Run this from the site repo, with gh signed in ("gh auth status").')
console.log(`Saving to GitHub repo ${REPO}`)

let hidden = false
const out = new Writable({
  write(chunk, _enc, done) {
    if (!hidden) process.stdout.write(chunk)
    done()
  },
})
const rl = createInterface({ input: process.stdin, output: out, terminal: true })
const ask = (label, secret) =>
  new Promise((resolve) => {
    rl.question(label, (answer) => {
      hidden = false
      if (secret) process.stdout.write('\n')
      resolve(answer.trim())
    })
    hidden = !!secret
  })

async function graph(path, params) {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: 'POST',
    body: new URLSearchParams({ ...params, method: 'get' }), // keeps secrets out of the URL
  })
  const json = await res.json()
  if (json.error) throw new Error(`Facebook: ${json.error.message}`)
  return json
}

const appId = await ask('App ID: ')
const appSecret = await ask('App secret (hidden): ', true)
const shortToken = await ask('User token from Graph API Explorer (hidden): ', true)

const { access_token: userToken } = await graph('oauth/access_token', {
  grant_type: 'fb_exchange_token',
  client_id: appId,
  client_secret: appSecret,
  fb_exchange_token: shortToken,
})
const { data: pages } = await graph('me/accounts', { access_token: userToken, fields: 'id,name,access_token', limit: 100 })
if (!pages?.length) throw new Error('No Pages came back. Regenerate the token and tick the Page when Facebook asks which Pages to allow.')

pages.forEach((p, i) => console.log(`${i + 1}. ${p.name} (${p.id})`))
const page = pages[Number(await ask('Number of the Page to post to: ')) - 1]
rl.close()
if (!page) throw new Error('No such Page. Nothing was saved.')

const gh = (args, input) => {
  const r = spawnSync('gh', [...args, '-R', REPO], { input, stdio: ['pipe', 'inherit', 'inherit'] })
  if (r.status !== 0) throw new Error('GitHub did not save it. Check "gh auth status".')
}
gh(['secret', 'set', 'FB_PAGE_TOKEN'], page.access_token)
gh(['variable', 'set', 'FB_PAGE_ID', '--body', page.id])
console.log(`Saved the token for ${page.name}. Posting stays off until FB_POSTING_ENABLED is set to true.`)
