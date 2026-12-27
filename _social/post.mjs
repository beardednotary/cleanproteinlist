// Publishes the next post from facebook-posts.json to the Facebook Page.
// Dry run by default: prints the post it would publish. Pass --publish to post.
// Needs FB_PAGE_TOKEN (a Page access token) to publish or to read what is already posted.
import { readFileSync } from 'node:fs'
import { GRAPH, REPEAT_AFTER_DAYS, SITE } from './config.mjs'

const DAY = 24 * 60 * 60 * 1000
const MIN_GAP = 2 * 60 * 60 * 1000 // a re-run or late run never doubles up a slot; keep slots 4+ hours apart
const REPEAT_AFTER = REPEAT_AFTER_DAYS * DAY

const publish = process.argv.includes('--publish')
const token = process.env.FB_PAGE_TOKEN
const posts = JSON.parse(readFileSync(new URL('./facebook-posts.json', import.meta.url), 'utf8'))

async function graph(url, body) {
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}` },
    body: body && new URLSearchParams(body),
    signal: AbortSignal.timeout(30_000),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || json.error) {
    throw new Error(`Facebook error ${json.error?.code ?? res.status}: ${json.error?.message ?? res.statusText}`)
  }
  return json
}

// The Page itself is the record of what has been posted, so there is no state file.
async function recentPosts(pageId) {
  const since = Math.floor((Date.now() - 90 * DAY) / 1000)
  const base = `${GRAPH}/${pageId}/published_posts?fields=message,created_time&limit=100&since=${since}`
  let url = base
  const found = []
  for (let page = 0; url && page < 10; page++) {
    const json = await graph(url)
    found.push(...(json.data ?? []))
    // Rebuild from the cursor: Facebook's own "next" link has the token in it.
    const after = json.paging?.next && json.paging?.cursors?.after
    url = after ? `${base}&after=${after}` : null
  }
  return found
}

const norm = (s) => (s ?? '').replace(/\s+/g, ' ').trim()

function pickNext(history) {
  const lastUsed = new Map()
  for (const { message, created_time } of history) {
    const at = Date.parse(created_time)
    const key = norm(message)
    if (at > (lastUsed.get(key) ?? 0)) lastUsed.set(key, at)
  }
  const usedAt = (post) => lastUsed.get(norm(post.message)) ?? 0
  // Never-used posts first, in file order; after that, the one used longest ago.
  const next = posts.reduce((best, post) => (usedAt(post) < usedAt(best) ? post : best))
  if (Date.now() - usedAt(next) < REPEAT_AFTER) {
    throw new Error(`Every post was used in the last ${REPEAT_AFTER_DAYS} days. Add more to facebook-posts.json.`)
  }
  return next
}

function link(post) {
  const campaign = post.path.split('/').filter(Boolean).pop()?.replace(/\.html?$/, '') || 'home'
  return `${SITE}${post.path}?utm_source=facebook&utm_medium=page&utm_campaign=${campaign}`
}

if (publish && !token) throw new Error('FB_PAGE_TOKEN is not set.')

let page
let history = []
if (token) {
  page = await graph(`${GRAPH}/me?fields=id,name`)
  const expected = process.env.FB_PAGE_ID
  if (expected && expected !== page.id) {
    throw new Error(`The token is for "${page.name}" (${page.id}), not Page ${expected}. Nothing was posted.`)
  }
  console.log(`Page: ${page.name} (${page.id})`)
  history = await recentPosts(page.id)
}

const newest = Math.max(0, ...history.map((p) => Date.parse(p.created_time)))
if (publish && Date.now() - newest < MIN_GAP) {
  console.log('The Page already has a post from the last 2 hours. Skipping this run.')
} else {
  const post = pickNext(history)
  console.log(`\n${post.message}\n${link(post)}\n`)
  if (publish) {
    const { id } = await graph(`${GRAPH}/${page.id}/feed`, { message: post.message, link: link(post) })
    console.log(`Published: https://www.facebook.com/${id}`)
  } else {
    console.log('Dry run: nothing was published.')
  }
}
