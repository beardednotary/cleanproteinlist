#!/usr/bin/env node
/*
 * Pre-render the brand table in brand-database.html from includes/brands-data.js.
 *
 * The page's script re-renders the table on load (search, filters, sorting),
 * but crawlers that don't run JS would otherwise see an empty <tbody>.
 * Rows are written between the markers inside <tbody id="dbBody">, using the
 * same markup and default sort (rating, then name) as the page's render().
 *
 * Run after every change to includes/brands-data.js:
 *   node scripts/brand_db_prerender.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'includes', 'brands-data.js');
const PAGE = path.join(ROOT, 'brand-database.html');
const START = '<!-- brands:start -->';
const END = '<!-- brands:end -->';

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(DATA, 'utf8'), sandbox);
const BRANDS = sandbox.window.CPL_BRANDS;
const META = sandbox.window.CPL_BRANDS_META;

function priceTierHtml(p) {
  if (p == null) return '<span class="price-tier muted">—</span>';
  const full = p < 1 ? '$' : p <= 2 ? '$$' : '$$$';
  const faded = '$$$'.slice(full.length);
  return `<span class="price-tier">${full}<span class="muted">${faded}</span></span> <span style="font-size:11px;color:#aaa">~$${p.toFixed(2)}</span>`;
}

const rows = BRANDS.slice()
  .sort((a, b) => (META.ratings[a.rating].rank - META.ratings[b.rating].rank) || a.name.localeCompare(b.name))
  .map(b => {
    const rm = META.ratings[b.rating];
    const info = b.url
      ? `<a class="db-link" href="${b.url}">Read analysis →</a>`
      : `<a class="db-link alt" href="${b.alt.url}">No published result — try ${b.alt.name} →</a>`;
    return `<tr><td class="rating-cell" title="${b.rating}">${rm.sym}</td>` +
      `<td><span class="brand-name">${b.name}</span>${b.cert ? `<span class="brand-kw">${b.cert}</span>` : ''}</td>` +
      `<td><span class="type-tag ${b.type.toLowerCase()}">${b.type}</span></td>` +
      `<td><span class="lead-band ${META.leadClass[b.lead]}">${b.lead}</span></td>` +
      `<td>${priceTierHtml(b.price)}</td><td>${info}</td></tr>`;
  });

let html = fs.readFileSync(PAGE, 'utf8');
const block = `${START}\n${rows.join('\n')}\n${END}`;
if (html.includes(START)) {
  html = html.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block);
} else if (html.includes('<tbody id="dbBody"></tbody>')) {
  html = html.replace('<tbody id="dbBody"></tbody>', () => `<tbody id="dbBody">\n${block}\n</tbody>`);
} else {
  throw new Error('No <tbody id="dbBody"> or markers found in brand-database.html');
}
fs.writeFileSync(PAGE, html);
console.log(`brand-database.html: ${rows.length} rows pre-rendered`);
