// Checks facebook-posts.json: lengths, duplicates, order, enough posts, and that every link
// is a real page in this repo. Run from the repo root. Pass --live to also request each page
// from the live site.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { POSTS_PER_DAY, REPEAT_AFTER_DAYS, SITE } from './config.mjs'

const root = process.env.GITHUB_WORKSPACE || process.cwd()
const posts = JSON.parse(readFileSync(new URL('./facebook-posts.json', import.meta.url), 'utf8'))

// Where a URL path's source file can live, for the common site layouts: Next.js app or
// pages router, and static HTML (with or without .html in the URL).
function pageFileExists(path) {
  const p = path.replace(/\/$/, '')
  const candidates = [
    ...['app', 'src/app'].flatMap((dir) => ['tsx', 'jsx', 'js', 'mdx'].map((ext) => `${dir}${p}/page.${ext}`)),
    ...['pages', 'src/pages'].flatMap((dir) => ['tsx', 'jsx', 'js', 'mdx'].flatMap((ext) => [`${dir}${p}.${ext}`, `${dir}${p}/index.${ext}`])),
    `.${p}`, `.${p}.html`, `.${p}/index.html`, `public${p}`, `public${p}.html`, `public${p}/index.html`,
  ]
  return candidates.some((c) => {
    const f = join(root, c)
    return existsSync(f) && statSync(f).isFile()
  })
}

const problems = []
const seen = new Set()
for (const [i, { message, path }] of posts.entries()) {
  const at = `post ${i + 1}`
  if (!message || message.length > 400) problems.push(`${at}: message is empty or over 400 characters`)
  if (/https?:|www\.|—/.test(message ?? '')) problems.push(`${at}: has a link or an em dash in the text`)
  if (seen.has(message)) problems.push(`${at}: duplicate`)
  if (!path?.startsWith('/')) problems.push(`${at}: path must start with /`)
  else if (!pageFileExists(path)) problems.push(`${at}: no page in this repo for ${path}`)
  if (i && posts[i - 1].path === path) problems.push(`${at}: same page as the post before it`)
  seen.add(message)
}
const minimum = POSTS_PER_DAY * (REPEAT_AFTER_DAYS + 1)
if (posts.length < minimum) {
  problems.push(`only ${posts.length} posts: at ${POSTS_PER_DAY} a day, posting stops after ${REPEAT_AFTER_DAYS} days unless there are at least ${minimum}`)
}
if (process.argv.includes('--live')) {
  for (const path of new Set(posts.map((p) => p.path))) {
    const res = await fetch(`${SITE}${path}`, { redirect: 'manual' })
    if (res.status !== 200) problems.push(`${path}: live site returned ${res.status}`)
  }
}
console.log(problems.join('\n') || `${posts.length} posts OK, ${new Set(posts.map((p) => p.path)).size} pages linked`)
process.exitCode = problems.length ? 1 : 0
