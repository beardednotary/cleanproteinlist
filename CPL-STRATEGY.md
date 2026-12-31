# SEO/Fact Strategy Log — cleanproteinlist.com

Rolling log the audit loop (`CPL-AUDIT-LOOP.md`) reads before every run and
appends to after every run. Newest entry on top. Don't delete old entries —
future runs need to see what was already tried, rejected, or fixed.

---

## 2026-12-27 — Unsourced medical claims and prices that disagreed (batch 6)

Twenty-eight articles, plus `brands-data.js` and `brand-database.html`. No titles or URLs changed. One FAQ
heading changed ("Is MuscleTech worth $5 to $6 per serving?") because it had the old price in it.

**Medical claims**
- `boost-…`: "Doubled Risk", "faster progression to kidney failure", the cinnamon tip, "prescribed by doctors" and the
  notes telling clinicians what to document are gone. No American Diabetes Association page called "Lead Exposure and
  Diabetes Complications" was found; removed. Lead and diabetes now rests on NIDDK, ATSDR, NIOSH and Tsaih 2004 (448 men,
  only about 6% with diabetes, so call it a clue, not proof).
- `best-protein-ozempic-glp1-…`: "1.0-1.2g/kg goal weight" and "25-40% from muscle" replaced with the 2025 joint GLP-1
  advisory (1.2-1.6 g/kg proposed during active weight loss; or 80-120 g a day; STEP 1: 38% of loss was lean mass).
  Removed "60-70% slower", the stomach acid claim, "pre-digested is easier" and "$900-1500 a month".
- `lead-in-protein-powder-list`: symptom list now follows ATSDR and says many people have none.
- `safe-protein-powder-pregnancy-…`: 60-70/70-80/80-100 g replaced with 46 g (first trimester) and 71 g (second and
  third). No source for a twins figure; removed.
- Creatine: "completely safe" is out. ISSN 2017, Antonio 2021, Smith-Ryan 2021 and Lak 2025 are linked. The 2009 DHT
  study had 16 finishers, not 20.

**Prices: use these figures everywhere** (checked December 2026)

| Product | Price a serving | Where it came from |
|---|---|---|
| OWYN Pro Elite | $2.33 | Target, $27.99 for 12 (read live) |
| Dymatize Super Mass Gainer | $6-7.50 | Vitamin Shoppe, $59.99 for 8 (read live); 12 lb $96.99 for 16 (search result) |
| RYSE Loaded Protein | $1.85-2.05 | Target $49.99 and Vitamin Shoppe $54.99 for 27 (read live) |
| BSN Syntha-6 5 lb | $1.50 | $1.33 Walmart to $1.61 iHerb (search results) |
| MuscleTech 100% Mass Gainer | $5-6 | $35.92 to $42.99 for 7 (search results) |
| Transparent Labs Mass Gainer | $5.33 | Vitamin Shoppe, $79.99 for 15 (search result) |
| ON Serious Mass | $5.60-7.50 | Walmart $89.99, Vitamin Shoppe $119.99 for 16 (search results) |
| MuscleMeds Carnivor Mass | about $4 | $50.78 to $59.99 for 14 (search results) |

A mass gainer serving is 6 or so scoops. The old $0.85 to $3 figures look like a price per scoop or a guess.

**Needs a pass:** ON Gold Standard is $0.75 on about 33 pages but $1.55 to $1.69 at GNC and Vitamin Shoppe. Body Fortress
($0.67, 26 pages) and ISO100 ($1.09 to $1.50) weren't rechecked. "Best value" lines depend on all three. The
"Health Cost Avoidance" list on the OWYN page has no source.

---

## 2026-12-26 — Out-of-date statements, product mix-ups and two labels (batch 3 of 3)

Fourteen articles, plus `brand-database.html`, `tools.html` and one homepage line. Same rules as
batches 1 and 2. URLs and titles unchanged, except the Jocko title, which was false.

**Lawsuits and recalls**
- **Garden of Life suit is over:** DeHerrera v. Garden of Life (C.D. Cal., 5:25-cv-03118) dismissed
  with prejudice May 26, 2026, judgment June 2. The one-year, Costco, Quest and recalls pages said
  pending. No source for a "$1.8M settlement"; removed where found.
- `protein-powder-recalls-2025`: openFDA rechecked. Added the ongoing Slate Cookies & Cream recall
  and the ended New Spirit and Orgain ones. No recall found over heavy metals. Tracker gained the
  Naked, OWYN and second Jocko (cadmium) suits.
- `genepro-…`: 37 states, terminated July 29, 2026. Reasons for the recall were guesses; removed.
- `jocko-…`: the lawsuit is about the **powder** (1.326 µg alleged, 2.65x Prop 65's 0.5 µg). CR tested
  the **shake** (0.98 µg, 199% of its level of concern). Title, H1 and meta said "nearly 2x over".
- `quest-…`: 580% is "of" the Prop 65 level and is the complaint's figure. CR's own is 161%.
- `california-sb-1033-…`: did not become law (held May 14; session ended Nov 30, 2026). It covered every
  product, with no lead limit, so the "Would require disclosure?" column was wrong. "Every batch"
  is a representative sample of each lot; QR codes are in the baby-food law, not this bill. The
  "500+ users" survey numbers were removed.

**Product mix-ups**
- `premier-…`, `fairlife-…`, `ensure-…`, `dymatize-…`: CR never tested Premier's shake, fairlife, regular
  Ensure or ISO100. ISO100 has no Purity Award we can find; only Gourmet Vanilla is on the Clean Sixteen.
- `consumer-reports-new-…-january-2026`: CR's PDFs list micrograms for every product, not two. The top-10
  list mixed two CR rounds and a different lab; now listed by round.
- `ebt-…`: SNAP goes by the panel. Nutrition Facts is generally eligible, Supplement Facts isn't.
  Checked on USDA's own retailer notice in a browser on 2026-12-26: "Do not accept SNAP benefits for any
  product with a Supplement Facts Label."
- `best-cheap-…`: NOW Sports Labdoor certificate can't be found; row and source removed. CLP did test
  three Six Star flavors and published no figure.
- `brands-data.js`: Levels safe → untested (Purity Award, no figure). Mapping comment updated. Database
  is now 25 safe, 13 caution, 4 avoid, 27 no published result (69, with the current Momentous whey).
- `tools.html` brand checker groups now name the CR round and tier, and the flavor tested. Homepage
  numbers strip: "Products had more lead than CR's level of concern".

**Left alone:** every Momentous line except one table row and FAQ answer on the SB 1033 page; the rest is
on branch `momentous-whey-discontinued`.

**Not done, needs a pass:** `tools.html` calculators use old lead values (ON 0.15, should be 0.27; Dymatize
0.1, should be 0.12) and "Failed brand" wording; `now-sports-…` and `myprotein-…` still lean on Labdoor
certificates; `levels-…` page wording; the "$1.8M" line on the Ozempic/GLP-1 page; Huel suits aren't on the
tracker; `cpl-data.json` README and Rule 7 still say CR doesn't publish micrograms.

---

## 2026-12-26 — Momentous whey: CR's result is for a discontinued version; Amazon buttons removed

**This replaces the 2026-11-18 (c) rule "do not re-propose dropping Momentous WPI as discontinued".**
Owner approved it on 2026-12-26. Both facts are true, which is how the log went back and forth:

- A "Whey Protein Isolate" is still sold (Amazon B0F144K892, $69.99 / 25 servings).
- The version CR tested is not. CR's October 2025 PDF puts the same footnote on the whey and the plant
  powder: Momentous told CR both "have been discontinued". Momentous says it overhauled both in 2024
  (response to CR, Oct 16, 2025; upgraded whey announced Oct 21, 2024). CR hasn't tested the new one.

**Rules now**
- Label the 30% / 0.15 µg / #3 result "(discontinued version)" wherever it appears. Don't use it to
  recommend the whey sold now, and don't put a buy button next to it.
- The quiz still shows the result to people who use Momentous, with a note, but never recommends it
  (`discontinued: true` in `results.html`).
- `brands-data.js` has two whey rows: discontinued (CR result) and current (untested). 69 products now.
- Put the link back only if CR or Clean Label Project publishes a result for the current version.

**Current version, company data only** (read 2026-12-26 at livemomentous.com/pages/coa-page): of 24
chocolate lots made in 2026, 23 had under 0.5 µg of lead per scoop (most 0.28–0.41). Lot 0014A6 had
0.936. Five vanilla lots read: all <0.25. Light Labs' page for Momentous shows chocolate at 0.94 (that
same lot), Fudge and Mint 0.5, Spiced Chai 0.3, the rest below detection. Don't quote the 0.94 alone.

**Drug-tested athletes:** ON Gold Standard 100% Whey is now the pick. NSF's directory lists Double Rich
Chocolate (id 1256427) and Vanilla Ice Cream (id 1484223), and CR tested the chocolate (56%). The top 10
page said it wasn't NSF certified, which was wrong.

**Also fixed:** `momentous-protein-safety-analysis` rewritten (it said CR never tested the plant protein,
that the plant protein isn't NSF certified, and "keep using it confidently"); CR's plant figure is 2.33 µg,
not 2.38; top 10 page #4 is now Clean Simple Eats (that page requires a published result); GLP-1 page
listed Momentous at "0.64" with no source.

**Not changed here:** the SB 1033 page's Momentous table row and JSON-LD (batch 3 has them). Same GLP-1
table still has unsourced figures for Ascent (0.66), Orgain (1.96) and Garden of Life.
- `safe-protein-powder-pregnancy-2025` still says "only 3 protein powders verified safe for pregnancy". CR
  and CLP don't rate powders for pregnancy. The teen page made the same kind of claim ("only 7"); its
  counts are fixed here, but other "verified safe" wording on it isn't.
- Table headers are in capitals, which turns "µg" into something that reads as "MG". Fixed on the
  Momentous page only (wrap the unit in `text-transform: none`). Same problem on `beyond-lead-…`,
  `consumer-reports-new-…`, `how-to-test-…`, `jocko-…`, `orgain-organic-…` and `quest-protein-shake-…`.

---

## 2026-12-26 (b) — Homepage hook replaced with a brand search; brand database completed

- **Homepage hero** (owner picked the hook): "Has your protein powder been tested for lead?" with a
  search box that opens `brand-database.html?q=...`. The one-year CR article is still the featured
  article lower down. Title and meta description unchanged.
- **"Check Your Brand" card:** the dropdown labeled whole brands "verified safe" (ON, OWYN) or
  "unsafe" (Naked, Garden of Life) from one tested product each. Replaced with the same search. The
  exposure card now names the three products instead of the brands.
- **`includes/brands-data.js`: 49 → 68 products.** Added the 10 CR products it was missing (Equate, KOS,
  Equip, PlantFusion, MuscleMeds, Serious Mass, ON shake, Momentous Plant, Transparent Labs and
  Dymatize mass gainers) and 9 Clean Sixteen products. Figures checked against CR's two articles and
  results PDF, and CLP's tested-products page and one-sheet. Legion Whey+, Ka'Chava and Pure Protein
  said "not yet tested"; CLP did test them and published no figure.
- **Keep all 28 CR and all 16 Clean Sixteen products listed.** The "no result" message says a brand
  that isn't found is on neither list.
- **Search:** `cplFindBrands()` handles typos, spacing and product names. On 3,893 real poll entries
  it finds a listed brand for 71%, up from 46%. When only the brand matches, the page says so.
- The search text is now escaped. Before this, a crafted `?q=` link could run script on the page.
- Still open: `tools.html#brand-checker` has the same whole-brand "Verified Safe / Dangerous" labels, and
  the homepage numbers strip says brands "exceeded safe lead limits".

---

## 2026-12-26 — Factual errors that could mislead on safety (batch 1 of 3)

Found while setting up the Facebook Page posts (PR 3): many pages had errors, so no post links to
them. Batch 1 is the pages that could mislead someone about safety. Batches 2 (unsourced numbers)
and 3 (out of date or small) wait for the owner's go-ahead.

**Pages:** `owyn-pro-elite-…`, `how-to-test-protein-powder-for-lead-2025`, `optimum-nutrition-gold-standard-…`,
`bsn-syntha-6-…`, `body-fortress-…`, `truvani-…`, `best-protein-powder-2025`, `quiz.html`, `results.html`,
plus four message strings in `includes/protein-poll.js`. URLs and `<title>`s unchanged.

**Main fixes:**
- OWYN: "no restrictions" and the pregnancy/children recommendation → CR's limit of 1 a day, ask a doctor
  first. Removed Product schema with an invented 5.0 rating and a 5-star "review" credited to CR.
- How to test: "sell or donate" a failing tub → don't; get a refund, report it to FDA. NSF tests each lot for
  banned substances; heavy metals are part of certification, not a per-lot result. "Under 1 ppm is safe" removed.
- ON: "completely safe" and "Serious Mass wasn't tested" → CR tested three ON products: whey 56%, Gold Standard
  shake 150%, Serious Mass 202% for inorganic arsenic. Removed the invented 5.0 / 125-review rating.
- BSN: "too low to measure" → 0.23 µg (46%). "100x less" → about 33x less than Naked, 27x less than Huel.
- Body Fortress: not a Walmart house brand (owned by 1440 Foods). Claims of identical testing and factories removed.
- Truvani: "verified safe" / "passes Prop 65" → 93%, 1 a day, chocolate only; cadmium 3.27 µg (about 80% of 4.1).
- Best protein powder: "1 of 23 plant proteins" → 1 of 10. GoL Sport and Momentous plant moved out of "avoid"
  (CR: about once a week). The made-up "Dymatize Super Mass Gainer Isolate" → ISO100 (Clean Sixteen, Gourmet
  Vanilla). #10 Ascent ("certified clean", but no published result) → Premier Protein powder.
- Quiz results: brand matching was broken. "Naked Nutrition Vegan Mass Gainer" and "Huel Black Edition" (typed)
  returned ON Gold Standard, "better for daily", because "on" matched inside the names. Quest, Premier, Muscle Milk and Body Fortress
  (menu choices) were called untested. Now whole-word matching, all 28 CR results and the Clean Sixteen, flavor
  and limit shown, and "we don't have a published result" instead of "not tested".

**Correction to an older assumption:** CR *does* publish micrograms for every product, in the methodology and
results PDFs (Oct 2025 and Jan 2026), not only for Naked and Huel. `cpl-data.json` (`ug_source: NOT PUBLISHED
BY CR`), its README note 1 and Rule 7 still say otherwise. Left as they are for the owner to decide. Until they
change, `cpl-audit.py` shows 3 new "conflicts" (22 total, was 19 on main): the PDF figures on these pages against
older derived ones elsewhere (OWYN 0.43 vs ~0.44, Orgain 0.70 vs 0.72), and BSN's 0.20 µg *arsenic* read as lead.

**Not done:** batches 2 and 3; the old "Benchmark: Prop 65" methodology block on about 20 other pages; prices that
differ between pages (Momentous whey $2.50 vs $2.75); IndexNow for the 8 sitemap URLs (after merge).

---

## 2026-12-26 — Brand Safety Search Index: December edition

- `research/protein-brand-safety-index.html` updated from the live poll, data through 2026-12-25:
  3,950 raw / 3,886 naming a brand / 3,409 deduplicated. `cpl-poll-index.py` reproduced the
  October edition exactly (3,677 / 3,613 / 3,150) before the new run. Baseline for "Move" is
  the October 14 edition, same method, ties share a rank.
- Top five unchanged. Ascent #13 → T-10, Nutricost #8 → T-6 (8 and 9 new submissions, so small).
  No cause attributed. No November edition was published, and the page says so.
- `cpl-poll-index.py`: the API call now sends its own User-Agent. Formspree's Cloudflare returned
  403 (error 1010) to Python's default one.
- Only 259 new deduplicated responses in about ten weeks. The page still promises monthly
  updates; the September and November editions were missed.

---

## 2026-12-26 — Invented or unsourced numbers (batch 2 of 3)

Eleven pages. Each figure was traced to its source; where none was found it was removed, not
replaced. Same rules as batch 1: CR percentages are "of CR's level of concern", the October 2025 and
January 2026 rounds stay separate, and a result covers only the product and flavor tested. URLs,
titles, H1s and section IDs are unchanged.

- `stats.html`: 47% is Clean Label Project's share of 160 products over at least one safety level,
  not CR's and not lead only. CR's own count is 16 of 23 over 0.5 µg. "14 of 15" plant proteins and
  "450%" have no source. 57 sourced stats now. Ray's quote lost its "134+ brands" line.
- `chocolate-…`: averages by flavor were invented. CR tested 12 chocolate products (10 over) and 11
  vanilla (6 over). Two chocolate plant products are within CR's daily limit, so not "NEVER safe".
- `orgain-…`: CR tested **Vanilla Bean**. Symptom timeline, rating schema and Black Friday box removed.
- `nutricost-…`, `sunwarrior-…`: no public independent result, so "Untested". Dymatize Super Mass
  Gainer isn't NSF certified. Sunwarrior has three Prop 65 settlements; none covers its protein powder.
- `myprotein-…`: **"Verified Safe" → "Untested".** No public Labdoor certificate. The Prop 65
  settlement names five Impact Whey flavors and carries no admission. Myprotein and NOW Sports Amazon
  links removed from that page.
- `prop-65-…`: CR says no Prop 65 judgments can be made from its findings. A warning is about
  exposure, not a safety ruling. Extreme health claims removed.
- `muscletech-…-review`: label numbers corrected, 4.5 rating schema removed, vanilla milkshake only.
- `premier-…-vs-muscle-milk`: CR tested Muscle Milk's **shake** (Oct 2025) and Premier's **powder**
  (Jan 2026), never Premier's shake. No winner between the shakes. Muscle Milk Pro has about 32 g of
  protein, not 25 g. "Consumer consensus" quotes, scores and prices removed.
- `huel-…`: Huel **did** respond (LADbible, Oct 16, 2025, and its own page: 1.5-2.2 µg by its own
  tests, no lab reports linked). Black Edition isn't oat-based. Cadmium result (9.21 µg) added.
- `creapure-vs-regular-…`: step-by-step process claims for AlzChem and for "China/India" makers had no
  source. Price table removed. **Muscle Feast IS on creapure.com/en/buy-here (checked 12-26); the
  12-13 note says it isn't.** Myprotein isn't on it. BulkSupplements unflavored (NSF listing 1796571)
  and Bare Performance (1675505) are NSF Certified for Sport.

**Not done, needs a pass:** `creapure-creatine-brands-complete-list` still says Muscle Feast isn't on
the partner page and still has "110+"; "134+ brands" and "21 verified-safe" on other pages;
`cpl-data.json` README/Rule 7 say CR doesn't publish micrograms (it does, in the PDF).

---

## 2026-12-26 — Wrong figures left on other pages (batch 4)

What was still wrong after batches 1 to 3, plus the notes that caused some of it. Same rules as
before. URLs and section IDs are unchanged. Three H1s and one title changed because they were false.

- **Micrograms: CR publishes them for every product, in its results PDFs.** The README in
  `cpl-data.json` and Rule 7 said it didn't, so people worked figures out from the percentage. All 28
  products now have CR's own figure there. Garden of Life Sport is **2.76 µg**, not 2.82.
- Six Garden of Life pages (`lead-free-…-ranked`, `heavy-metals-…-report`, `best-protein-ozempic-…`,
  `owyn-vs-vega-…`, `naked-nutrition-…`, `muscletech-…-ranking-analysis`): CR's figures and serving
  limits, products named by flavor. Removed the "$1.8M settlement" (no source; DeHerrera v. Garden of
  Life was dismissed with prejudice May 26, 2026), "average lead by type", symptom timelines and a
  fake CR review schema. "14 of 15 plant proteins" is 9 of 10.
- `tools.html`: the calculators used 0.15 µg for ON Gold Standard (CR: 0.27) and 0.1 for Dymatize Super
  Mass Gainer (0.12). "Failed brand" and "over the California Prop 65" wording removed.
- `now-sports-…`: the Labdoor certificate **is** public, hosted by Forbes Health (lot 336100, late
  2024). One lot, judged against USP's 5 µg a day. Page no longer says "Verified Safe" or "no
  measurable lead at all". `legion-…`: tested Aug-Sep 2025, released March 6, 2026; the page had the
  release date as the test date.
- `creapure-…-complete-list`: "110+ verified" had no source. The page has 118 brands and **37 are on
  Creapure's partner page** (all 118 checked December 26; it lists 217 products). Each card now says which. Muscle
  Feast is on it. Optimum Nutrition, NOW Sports, Jarrow, BodyTech and Maximuscle aren't.
- `levels-…`: a Purity Award with no published figure isn't a lead result. "Cleared" is now "no
  published lead result". CLP's certificate for Levels is linked.
- `muscletech-mass-gainer-safety`: the label is 1,330 calories and 44 g of protein as powder (1,500 and
  60 g with skim milk), not 1,400 and 80 g. ON Serious Mass had 0.61 µg of lead as well as the arsenic
  result. Naked's vegan gainer costs about $5 to $6 a serving, not $2.50.
- "134+ brands" and "21 verified-safe brands" removed from every page, including the homepage card.
  The sourced count is **25 products with a low published result**: 11 in CR's daily tier plus 16 on
  the Clean Sixteen, less 2 on both.

**Not done here:** the old methodology box, "verified safe" wording and Naked's $2.50 price on other
pages. Fixed in batch 5, below.

---

## 2026-12-27 — "Verified safe" wording and test counts (batch 5)

42 pages. Same rules as before: say what was tested, in which flavor, and what the result was. URLs
and section IDs are unchanged. One title changed because it was false (Isopure, "Clean Label
Certified").

- **Methodology box:** "130+ proteins tested, Clean 16 certification" was on 6 pages, not the "about
  20" batch 4 noted. Clean Label Project (CLP) tested 160 powders for its January 2025 report, and the
  Clean Sixteen is a list, not a certification. CLP's web list of tested products says 165.
- **CLP's own list of tested products** (cleanlabelproject.org) shows products that did *not* make the
  Clean Sixteen: Six Star 100% Whey (3 flavors), Ghost Vegan (2), Muscle Milk Genuine powder (2),
  Isopure (4 more), MuscleTech Nitro-Tech (1). It gives no figures for them. Pages said some of these
  were never tested. No entry for Boost, BSN, Thorne, Myprotein, Naked or Equate.
- **Isopure:** no Purity Award found. Zero Carb Unflavored is on the Clean Sixteen; nothing else is.
- **Dymatize:** four pages gave CR's Super Mass Gainer result to a lean "hydrolyzed isolate". That's
  ISO100, which CR hasn't tested. Super Mass Gainer is 52 g and 1,280 calories. No ISO100 Amazon link
  exists on the site; `amzn.to/3Wl18B2` goes to the Super Mass Gainer.
- **Six Star:** the page had Equate's result as 42% and "#1 safest chocolate". It's 55%. 42% is Clean
  Simple Eats. "Budget brands have more lead" had no source and doesn't match the results.
- **Pregnancy, teen and weight-loss pages:** no product is called safe for pregnancy or teens. Health
  claims now cite CDC, ATSDR or FDA, or were removed ("teens absorb 4-5x more", "20-30%", a CDC quote
  CDC didn't write, Prop 65 annual-limit math). CR's level is for adults.
- **Boost:** the "low-carb" recipe used MuscleTech Mass Gainer, which is mostly carbohydrate. It now
  uses ON Gold Standard.
- **Main ranking list:** "over California's safe limit" is now "of CR's level of concern"; "all 5
  January additions passed" is 4 of 5 (Ritual 107%); "9 of 11 plant" is 9 of 10 (October).
- **Costco guide:** ON and Body Fortress don't hold a Purity Award that we can show. They're on the
  Clean Sixteen (Vanilla Ice Cream; Vanilla). Levels does hold one.
- **Creatine guides:** "verified safe" is now the certification itself (NSF Certified for Sport or
  Informed Choice). NSF doesn't publish a lead figure.
- **Naked Vegan Mass Gainer** is about $5 to $6 a serving on every page (8 lb tub, 11 servings, $56 to
  $70 at nakednutrition.com and Walmart).
- **"MG" headers:** the CSS uppercases `th`, which turned µg into MG on six pages. The unit is wrapped
  in `text-transform: none`. Three rank badges had the same problem (Ascent, RYSE). Do that for any new
  µg header or badge.
- **Phone tables:** wide tables on five of the edited pages (Boost, Ghost, Isopure, ON Gold Standard,
  Transparent Labs) now scroll inside `overflow-x: auto` instead of widening the page.
- **Unsourced quotes removed:** Six Star "packaging" quotes, CR's supposed selection rules and a "we
  contacted customer support" line on the Ghost page.
- One teen-page Amazon link (`amzn.to/4fR6tLm`) went to a promo page with someone else's tag. Replaced.

**Left alone:** the weight-loss page's title and H1 ("Tested Safe") and Truvani's title ("Is It
Verified Safe?"); the survey report, which quotes its own question; the comment in `protein-poll.js`.

---

## 2026-12-13 — Indexing checklist (Opus desktop CSV) run under Rule 11; Bing-safe merges; sitewide fact fixes

**Input:** an Opus desktop chat's 40-row "CPL indexing cleanup checklist" CSV, built from GSC
only. Checked against the repo, the 11-13 GSC inspection snapshot and the 11-19 Bing
PageTrafficReport before acting. `git fetch`: 3 Prop 65 tracker commits fast-forwarded first.
`cpl-gsc-index.py` produced no new snapshot (token likely expired), so status data is 11-13.

**Owner decision: "Bing-safe merges only" ("I don't want to mess with Bing").** Kept as-is per
Rule 11: `nsf-certified-creatine-athletes-guide` (Bing #7), `consumer-reports-new-…-january-2026`,
`momentous-creatine…`, and the 11-18 brand Q&A keeps (Ryse, Ghost, Boost, NOW, Isopure, Jocko,
chocolate, Kirkland, EBT, Ascent). **Do not re-propose these from GSC-only lists.**

**Checklist rows that were wrong or stale:** `/index.html` links, Body Fortress vs ON, Vega vs
Orgain, Costco vs Sam's and new-year were already done; Amazon Orgain, RTD guide, Transparent Labs,
Garden of Life, brand-finder and brand-database were *indexed* on 11-13 (sheet said not). OWYN's
leftover "ONLY safe" line was inside a commented-out placeholder VideoObject (deleted anyway).
"301" isn't possible on GitHub Pages — meta-refresh + canonical stubs, as before.

**Merged (stub + canonical, links repointed, removed from sitemap; 0 Google clicks each in 8 wks):**
- `amazon-orgain-…` → `costco-orgain-…#amazon-lawsuit` (Cada v. Amazon, W.D. Wash. 2:26-cv-02704,
  verified against the complaint PDF). Costco kept as target: 822 Bing impr vs 3.
- `rtd-protein-shakes-safety-guide-2025` → `heavy-metals-protein-shakes-…#rtd-daily-drinkers`
  (guide was mostly wrong: "8 RTDs" → 6, Ensure "not tested" → 132%, Premier RTD CLP claim, etc.).
- `thorne-creatine-nsf-certified-safety-2026` → `thorne-creatine-vs-bulksupplements…#nsf-certified-for-sport`
  (NSF listing 1495542 verified; "every lot tested for heavy metals" → NSF says annual).
- `brand-finder.html` → `brand-database.html` (same dataset, no H1, 0 Bing).

**Improved (byline Ray Rothwell, sources, dateModified 2026-12-13):**
- `beyond-lead-…`: **canonical pointed at the `beyond-lead-heavy-metals-protein-powders` stub, whose
  canonical pointed back — a loop; likely the crawled-not-indexed cause.** Now self-canonical.
  Rewritten on CR's Oct 2025 methodology/results PDF (per-metal µg for all 23 products).
- `dcd-…`: **"DCD converts to cyanide in your stomach" has no source** (HK CFS: "low toxicity";
  NIHS NOEL 1,000 mg/kg/day). "40%+ of generic creatine" → Moret 2011 (~15%). H1 changed.
- `garden-of-life-lawsuit-…`: **DeHerrera v. Garden of Life (5:25-cv-03118, C.D. Cal.) dismissed with
  prejudice 2026-05-26, judgment 06-02** (PACER Monitor). Filed Nov 19 2025, not Dec 16. Title/H1 updated.
- `transparent-labs-…`: CR tested the Mass Gainer (87%), not the isolate; TL **is** NSF Certified
  for Sport (listing 1756598) and CLP-tested (not in the 16) — page said neither.
- `safest-mass-gainer-…`: hub links to every gainer page; "all 28" → 23 (Rule 2).
- `ensure-…`: whole page said CR never tested Ensure; CR tested Ensure Plant-Based (Choc) 132%.

**Sitewide DCD/DHT claims fixed** (sentence-level; no title/H1/meta changes on the top page or the
NSF guide): `best-clean-creatine-…`, `creapure-creatine-brands-complete-list`, `creapure-vs-regular-…`,
`nsf-certified-creatine-athletes-guide`, blog.html card, stats.html (4 quotable "stats" incl.
"40%+" and "HCN" → Moret 2011 / CFS / NIHS with citations). "EFSA 3 mg/kg DHT" and "110 mg/kg /
35×" untraceable → removed. "99.99%" → AlzChem's "at least 99.9%", attributed. **Muscle Feast, MTS,
Xendurance are not on creapure.com/en/buy-here (checked 12-13); Momentous no longer uses Creapure.**
Not yet fixed: ~50 unsourced "Creapure verified" cards and "110+ verified" on the Creapure list;
Momentous-as-Creapure lines on the top page; NSF "270+" → 290; NSF guide's Correction box (Rule 3);
stats.html stats sourced only to "Clean Protein List"; two broken stats.html copy buttons (`\"` in onclick).

**Data file fix — `includes/brands-data.js`:** OWYN lead "Non-detect" (it's 88%); Huel, BSN, Ensure
marked untested (all CR-tested); Ritual "passed" (107%); "% over" figures; Dymatize ISO100 rated on
CR (never tested; it's CLP Clean Sixteen Gourmet Vanilla); Premier and Ensure split powder/RTD.
Mapping now: CR guidance tier → rating; CLP Clean Sixteen → safe/Non-detect with flavor named.
`node scripts/brand_db_prerender.js` writes the rows into brand-database.html's HTML (run it after
every data edit). **OWYN is not NSF Certified for Sport** (not in NSF's directory; not on OWYN's
site) — removed where found. Dymatize Super Mass Gainer NSF also unverified.

**Links:** Prop 65 hub now has a static "Brand pages" list (generator change; ON/Quest/Muscle
Milk etc. were JS-only). Truvani ← list + both CR posts; cheap ← list + Body Fortress; EBT ←
Costco + cheap; Ozempic ← list. tools.html got a canonical. Sitewide canonical audit: no other loops.

**Owner actions:** re-auth and run `py cpl-gsc-index.py --sitemap` (Prop 65 brand recheck was due
~12-05); Request Indexing for beyond-lead, DCD, how-to-test, Truvani, Ozempic, cheap, EBT, Costco
Orgain, brand-database; resubmit sitemap in GSC and Bing; IndexNow for the changed URLs.

**Open decision:** Rule 7 says CR published raw µg for only a few products — CR's methodology PDF
gives per-metal µg for all 23 Oct 2025 products (its lead µg differ slightly from cpl-data's %,
e.g. Naked 7.70 µg vs 1,572%). Record the PDF in cpl-data.json / amend Rule 7, or strip µg from
beyond-lead's table.

**Backlog surfaced (not touched):** `lead-in-protein-powder-list` "All 28 Products" heading (Rule 2),
"9 of 11 plant proteins", "verified-safe" copy; Thorne comparison "We surveyed lifters" quotes look
invented, plus unsourced "Mayo Clinic / Olympic teams" and "NCAA requires NSF"; `jocko-…` "265% over
safe limit" and RTD figure applied to a powder; `dymatize-iso-100-…` and the shakes report call CLP
Clean Sixteen listings "Purity Award"; NOW Sports / MyProtein pages rely on Labdoor COAs that can't
be found; MuscleTech pages disagree on calories/protein; Amazon `B099HXNRKK` labelled both Super
Mass Gainer and ISO100; sitewide `images/logo.png` in Organization schema doesn't exist.

**GSC index snapshot 12-13 (`gsc_reports/index-2026-12-13.csv`, run after the push; every last-crawl
date predates today's edits, so this is the baseline, not a result):** 65 indexed / 28 discovered /
9 crawled-not / 9 unknown of 111. **Newly indexed since 11-13:** `lead-poisoning-…` (the rewrite
model worked), `owyn-pro-elite-…` (after the 11-18 fix), `costco-orgain-…` (this run's merge
target), and `isopure`, `ryse`, `jocko` — three of the 11-18 "keep" pages, supporting that call.
**Dropped out since 11-13:** `garden-of-life-…`, `safest-mass-gainer-…`, `transparent-labs-…` (all
three rewritten today). Prop 65 brand pages: 2 of 26 indexed (Orgain, Premier) after 5.5 weeks; 19
discovered, 5 unknown → recheck ~2027-01-10 now that the hub links them statically; if still out,
apply the 11-18 plan (raise `MIN_BRAND_NOTICES` / noindex single-notice brands).
`cpl-gsc-index.py` now retries dropped connections (the first run died at URL 43 and saved nothing).

**New standing rule candidate:** after any merge, grep for canonicals pointing at stubs — a stub's
canonical plus a live page canonicalizing to the stub makes a loop Google won't index.

---

## 2026-11-18 (c) — Amazon link audit: dead short links, Momentous NOT discontinued, Thorne relink, Black Friday

From the owner's Amazon Linked Product report (Aug 21 – Nov 18) audit.

**Momentous Whey Protein Isolate is still sold — the "discontinued" note was wrong.**
Owner confirmed it's on Amazon (B0F144K892, `link.amazon/B0egYTAuw`, $69.99 /
25 servings). Momentous's own help center says the product it discontinued
(not sold since March 2025) is the **v1 100% Plant Protein**, which CR tested at
476%. `cpl-data.json` had attached "DISCONTINUED per Momentous" to the whey
isolate as well. Fixed the data note, removed "since discontinued" on
`lead-poisoning-protein-powder-symptoms` (visible + FAQ JSON-LD), and added a
Momentous card (CR Oct 2025 · 30%) to `ascent-…`'s whey list, which had left it
out as discontinued. **Do not re-propose dropping Momentous WPI as discontinued.**
The earlier "dropped discontinued Momentous WPI as top pick" decisions in
this log were based on that wrong note. Whether to restore it as a top pick
on those pages is open. Caveat: Momentous has announced an "upgraded" whey
isolate. CR's 30% applies to the formulation CR tested.

**Links.** All 21 `B09F21D98X` (old Momentous listing, 82 clicks / 4 orders)
→ `link.amazon/B0egYTAuw`. Every old Thorne creatine link (`B0DVWTMTPX` and
`amzn.to/3Lp8elV`, 76 clicks / 0 sales) → `link.amazon/B0dRx3XYB` (B07978VPPH,
owner-supplied). 8 dead short links (each redirects to the Amazon homepage
with no tag) replaced with the working link for the same product:
3ZqVwKm / 4hZQ9kD / 3D4pO0t → 3JopAi3 (MuscleTech MG); 4fVE8h8 / 4fGqj3G →
3Wl18B2 (Dymatize SMG), with 4fGqj3G's ON row → B0015R3AH2; bodyfortress →
42WDFd4; golwhey → 4qJMy46; 4i2D8Hm → 49hvX0U (TL Mass Gainer). nutrabox and
wicked are also dead but only inside HTML comments.
`affiliate-tracker.js` now recognizes `link.amazon` hosts (they were
untracked).

**Black Friday Week (Nov 19–30).** `prime-day-protein-deals.html` (same URL),
`prime-day-banner.js` and the Orgain swap box now show Black Friday copy. The
banner has a `PRIME_ONLY` flag. Set it back to true for Prime Day.

**New standing rule candidate:** before calling a product discontinued, check
which product the brand actually discontinued. Here a note about one Momentous
product spread to a different Momentous product.

---

## 2026-11-18 (b) — CNAME check; orphan page linked + cleaned; OWYN process claims removed; Costco vs Sam's merged

**CNAME (owner asked):** git shows 7 delete/create cycles of `CNAME`
9/15–9/17 (each one drops the GitHub Pages custom domain). Bing CTR broke 9/18,
impressions 9/25. Checked live 11-18: http→https, www→apex, and
`beardednotary.github.io/cleanproteinlist/` all 301 to `https://cleanproteinlist.com/`;
Let's Encrypt cert valid (SAN apex + www, renewed 11-16); apex A records =
GitHub's 4 IPs; `www` CNAME → `beardednotary.github.io`. Nothing is still
broken. Owner actions (outside the repo): Bing Webmaster crawl errors for
9/15–9/20 + resubmit sitemap; GitHub "verified domain" (TXT record) so the
domain can't be claimed during a future drop; optional apex AAAA records;
never toggle the CNAME/custom-domain setting to troubleshoot again.

**Shipped (owner: "hit up 1-3"):**
1. `how-to-test-protein-powder-for-lead-2025` — had 0 inbound links. Before
   linking it, fixed: sample lab-report table called 0.18 ppm "✅ Safe" via
   0.18 × 0.03 = 0.0054 µg while the worked example below computed the same
   0.18 ppm as 5.4 µg / "10.8x over" (table now 0.01 ppm → 0.3 µg); "<1 ppm safe
   limit" (unsourced) → 0.5 µg/day ≈ 0.017 ppm for a 30 g scoop; "7 ppm" vs
   "7 µg per serving" unit mix-up; arsenic "<10 µg/day" removed; "ON verified
   safe by CR and CLP" → 56% + Vanilla Ice Cream on Clean Sixteen; Clean
   Sixteen "non-detectable levels of all contaminants" → CLP's own wording
   (lead, cadmium, mercury, arsenic; one flavor each); Body Fortress → Vanilla
   only; **Informed Choice described as testing heavy metals — it's banned
   substances only**; OWYN "Informed Choice" removed (not found on Informed
   Choice; Dymatize SMG and Momentous NSF verified and kept); ~35×
   "verified-safe" → "independently tested" / "cleared for daily use".
   Linked from blog.html (+ cards for symptoms, Beyond Lead and the NSF
   creatine guide — Bing's #7 page — none were on the index), the lead list,
   the Prop 65 warning page, and the symptoms page.
2. **Merge review — 1 of 11 merged.** `costco-vs-sams-club-protein-powder-2026`
   (0 clicks on both engines, 3 months old, overlaps the Costco guide, and full
   of known errors: ON "Purity Award", "only safe plant", Dymatize SMG as
   "hydrolyzed whey ~110 cal") → stub + canonical to
   `best-protein-powder-costco-2025#costco-vs-sams` (new section: neither
   house brand is in CR's data; choose by product). Removed from sitemap,
   blog.html and the Kirkland page. **Kept:** `kirkland-vs-elevation` (the
   Costco guide links it as the "full breakdown" — Rule 11), and the brand
   Q&A pages (Ryse, Ghost, Boost, NOW Sports, Isopure, Jocko) plus EBT,
   chocolate and best-cheap: each is the site's only answer to its query and
   several earn Bing long-tail ("ryze protein lead", "jocko molk prop 65",
   "does isopure protein have lead"). Merging wouldn't move Google indexing.
3. OWYN page — removed the invented process sections (premium sourcing,
   3-stage testing, "submits to CR" — CR buys at retail, the "We test for
   heavy metals and pass" quote, "OWYN's testing protocols cover…" FAQ, OWYN
   "testing protocols" source). OWYN publishes none of it (searched 11-18).
   Replaced with what's known (one CR result, Chocolate; ask for a COA).
   Marketing-slogan table (unverified quotes attributed to Naked/Huel/GoL/Vega)
   → CR numbers only. "Contaminated" labels on named brands → "higher lead".
   CLP organic claim corrected to the Jan 2025 report (organic ≈ 3× non-organic
   across 160 products, not "organic plant vs conventional plant"). Prop 65
   "10 µg arsenic" removed. Visible FAQ "9 of the 11" → 10 of 12. Restored the
   TOC's dead `#why-only-safe` anchor.

**Backlog surfaced (not touched):**
- `lead-in-protein-powder-list` (Bing #1): Informed Choice presented as a
  heavy-metal certification; ON "Clean Label certified"; "assume it's unsafe".
- `best-protein-powder-costco-2025`: 10× "Purity Award" — check ON/Levels
  claims against CLP's sheet.
- Site-wide "verified-safe" framing (CR "cleared for daily use"; nobody verified).

---

## 2026-11-18 — Index-coverage triage: `/index.html` links fixed, Prop 65 template wording; outside merge plan checked against data

**Context:** The owner brought a video/AI-citation strategy from an Opus
desktop chat that put a "Phase 1 site cleanup" first, based on the GSC
Indexing report (39 discovered / 14 crawled-not-indexed / 4 redirect / 1
canonical). Its claims were checked against the repo and a fresh 90-day GSC
query×page pull (08-17 → 11-15) before acting:

- **Confirmed, fixed:** 382 internal links in 121 files pointed home at
  `index.html` / `../index.html` / `../../index.html` → the GSC canonical
  issue. All now `href="/"`, including `includes/` and `scripts/prop65_build.py`
  (so the weekly build doesn't reintroduce them). GitHub Pages can't 301, so
  links + the existing canonical are the fix. No `dateModified`/`lastmod`
  bumps — nav-only change, not content.
- **Confirmed, fixed:** Prop 65 brand-page template — single-notice brands
  read "between Jul 21, 2025 and Jul 21, 2025", "alleging lead (1)",
  "0 of them show a settlement and 0 more…", "1 … notice have named",
  "Premier Protein protein supplements". `fmt_date` used glibc-only `%-d`
  (build crashed on Windows) → portable. Rebuilt; hub's rolling 12-month
  count moved 141 → 136 (date-relative, correct). Build must run with
  `python -X utf8` on Windows (`-I` ignores `PYTHONUTF8`; cp1252 output otherwise).
- **Wrong — already handled:** "orphans" `vega-vs-orgain…`,
  `body-fortress-vs-optimum-nutrition…`, `new-year-fitness-guide…` are
  meta-refresh + canonical stubs with no inbound links (that's the 4 "redirect" rows).
- **Not supported by data:** "five list pages compete." GA's five list titles
  are one URL (`lead-in-protein-powder-list`) retitled 7× — stop retitling it.
  GSC query×page: only 10 of 349 queries hit >1 page, none meaningfully
  (Premier page pos 3.9 vs heavy-metals report pos 73). Premier Prop 65 page
  has zero impressions — not competing with the Premier article.
- **Premature:** merging the 24 unindexed Prop 65 brand pages. Live since
  11-05 (13 days); Discovered-not-indexed is normal at that age. Re-check ~12-05.
  They are thin (~590 words, ~80% boilerplate) — if still unindexed, consider
  raising `MIN_BRAND_NOTICES` or noindexing single-notice brands at the generator.
- **Blocked by Rule 11:** the outside plan's merge list includes
  `costco-orgain-…-lawsuit…` — the exact page Rule 11 was written for (285 Bing
  clicks/6 mo). No merges of crawled-not-indexed pages without the latest Bing
  PageTrafficReport.

**Shipped (owner approved):** `owyn-pro-elite-…` — "the ONLY safe plant
protein" (~20 instances across body, FAQ, Product/Review/Article schema, CTA,
sources) was false since CR's Jan 2026 round: Truvani Plant-Based Protein =
"Better for daily" (93%). Rewritten to the true, narrower claim: the only
plant-based **RTD** CR cleared; 1 of **10** plant products under CR's level of
concern in Oct 2025 (page said "1 of 15", "all 14", "9 out of 11" — all
wrong). Also: back-calculated µg for Orgain/Vega/Momentous/GoL labelled
"(derived)" (README note 1); Vega 186% → 185%; "CR / Prop 65 benchmark" →
CR level of concern (note 2); "All Plant Proteins Tested" table → "Selected…"
with the missing KOS/Ensure/PlantFusion/Truvani/Ritual named; unsourced
"OWYN tests every batch / proprietary sourcing" FAQ answer replaced with CR
facts; visible date + `dateModified` + sitemap `lastmod` → 2026-11-18.
**Still on the page, not touched (next run):** the "OWYN Difference" /
sourcing sections assert OWYN's internal QC process with no source (Rule 12),
and several "contaminated" labels on named competitors.

**Bing (PageTrafficReport + Overview, 11-19 export, ~8/19–11/16):**
- Bing clicks/day: 46 (8/19–9/17) → 30 → 29. CTR broke 9/18, impressions
  fell 9/25 (874 → 518/day) and have been flat since. ~17 clicks/day lost —
  several times all of Google. This, not Google indexing, is the biggest open loss.
- Rule 11 applied to every Google-unindexed page. **Keep (earns on Bing):**
  `nsf-certified-creatine-athletes-guide` (2,157 impr / 47 clicks — Bing's #7
  page, Google "discovered"), `costco-orgain-…lawsuit` (822/25),
  `consumer-reports-new-…-january-2026` (257/8), `beyond-lead` (162/3),
  `dcd-…` (154/5), `lead-poisoning-…symptoms` (10/5), `momentous-creatine…` (120/1).
  All already have 5–14 internal links, so linking isn't their problem.
- **Zero/near-zero on both engines** (merge candidates, not yet approved):
  `ryse`, `ghost`, `boost`, `best-cheap-…`, `kirkland-vs-elevation`, `ebt-…`,
  `chocolate-…` (0 Bing clicks); `now-sports-whey`, `isopure`, `jocko` (≤1);
  `costco-vs-sams` (109 impr, 0 clicks). Not thin by word count (1.5–5k words).
- `how-to-test-protein-powder-for-lead-2025` has **0 inbound internal links**
  — orphaned; link it before judging its content.
- Google's #1 page (`premier-protein-lead-testing`) gets 25 impressions on
  Bing — the two engines rank different pages; plan video/anchor content per engine.

---

## 2026-11-13 (b) — CLP Clean Sixteen one-sheet: "non-detect" IS sourced (flavor-specific); Premier Prop 65 line reworded

**Context:** The owner supplied CLP's Clean Sixteen one-sheet
(`cleanlabelproject.org/wp-content/uploads/CLPSweet-16OneSheeter_061125.pdf`,
dated 06/11/25): "These 16 protein powders stood out as **non-detect (ND) for
Lead, Cadmium, Mercury & Arsenic**," one flavor each (Body Fortress Super
Advanced Vanilla, Premier 100% Whey Vanilla Milkshake, GoL Certified Grass Fed
Whey Vanilla, ON GS Vanilla Ice Cream, Dymatize ISO 100 Gourmet Vanilla, etc.).
It also says CLP tested 160 powders from 70 brands and that 47% exceeded
California Prop 65 limits in one serving (so the heavy-metals report's "47%"
stat is CLP-sourced). **Entry (a) below was wrong** where it said CLP publishes
"no per-metal results, no 'non-detect' language" — that was read off the study
web page only.

**Shipped (same day):**
- Premier page: the upstream line "California Prop 65 limit: 0.5 µg/day — the
  powder's 0.38 µg is below it" → "Consumer Reports' level of concern: 0.5
  µg/day — the powder's 0.38 µg is 77% of it" (owner-approved).
- Reversed the over-correction from (a), keeping flavor + CLP attribution:
  heavy-metals CLP table cells → "Non-detect (ND), all 4 metals — <flavor>",
  intro rewritten and linked to the sheet; Premier page (direct answer,
  bullet, two tables, "What Clean Sixteen Means", FAQ, Body Fortress card and
  decision card) now says Vanilla Milkshake is non-detect per CLP and removes
  every "CLP publishes no per-metal figures / not a non-detect result"
  sentence; Levels and heavy-metals Body Fortress mentions restored to
  "Clean Sixteen, non-detect (Vanilla)". The flavor/format limits from (a)
  stand: Chocolate Milkshake (CR's 77%) was not listed; no RTD was tested.

**Item 5 (Body Fortress page) — re-scoped and shipped (owner: "yes"):** the
page's non-detect claims are sourced for **Super Advanced Whey Vanilla** only.
Shipped: Vanilla named in the meta/JSON-LD descriptions, direct answer, stat
boxes, quick answer, results intro, FAQs (visible + JSON-LD) and conclusion;
"Clean Label certified / Purity Award / Clean 16 certification" → Clean
Sixteen listing (the sheet shows no Purity Award badge on Body Fortress); the
sheet and CLP's tested-products list cited. **Same-class errors fixed on the
page:** "Clean Label tested the chocolate flavor specifically" (CLP listed
Vanilla; Chocolate was tested and not listed); fabricated Clean Sixteen
criteria (BPA, pesticides, multiple batches) → CLP's own wording; "joins
MuscleTech, Dymatize Super Mass Gainer, Momentous" → the real Clean Sixteen
names; product-line table said other Body Fortress products weren't tested →
five were tested and not listed; Dymatize SMG "✅ Clean 16" → no (ISO 100 is
listed); "ONLY budget protein verified by CLP" → BulkSupplements WPI is also
on it, Equate measured 55% in CR; **"EAS ranked #17, 245%"** (EAS is not in
CR's data; CR #17 is Jocko Fuel 199%) removed; "infinitely safer" ×2,
"essentially zero", "zero fetal exposure risk" reworded; "12.9x over safe
limit" → 1,288% of CR's level of concern; broken image `alt` (unescaped
quotes) fixed. Homepage card → "Vanilla flavor is on CLP's Clean Sixteen".
`dateModified` / visible date / sitemap `lastmod` → 2026-11-13; all JSON-LD
parses; `cpl-audit.py` unchanged (14 known flags, otherwise clean).
Still open on this page: unverified prices ($0.67, "$20–25 / 2 lb"), the
Dymatize SMG "hydrolyzed isolate" line (SMG backlog), and "equally safe as
Momentous" (compares a CLP non-detect to a CR percentage).

**Backlog added:** RYSE page (10-21 rewrite) says CLP "doesn't publish
individual results" and avoids "non-detect" — the sheet lists Jet-Puffed
Marshmallow as ND; update. `rtd-protein-shakes-safety-guide-2025` says Premier
"earned their Purity Award" (not shown on the sheet). Rule 13 corollary
rewritten in `CPL-AUDIT-LOOP.md`.

---

## 2026-11-13 — Fifth loop run: GSC via API; Premier RTD inversion and CLP "non-detect" fixed on the top pages

> **Correction — see (b) above:** CLP's Clean Sixteen one-sheet does state
> non-detect for all four metals for the 16 listed flavors. The "no per-metal
> results" statements below were wrong and the affected page text was
> reverted to flavor-specific "non-detect" the same day.

**Context:** First run with Search Console pulled directly (new
`cpl-gsc-perf.py`, read-only; the 10-21 refresh token had expired and the
owner re-authorized in the browser). The run started **4 commits behind
`origin/main`** — a Prop 65 tracker (`/prop65/`, 27 URLs) and a Premier RTD
fix (#1, 11-05) had been pushed from another machine — caught only because
the live sitemap had 116 URLs vs 89 locally. Fast-forwarded and re-audited
(→ Rule 13). Site owner approved "follow your reco exactly": items 1, 2, 3, 4,
6, 7, 8; item 5 held.

**Search data (Step 3):**
- Google (API, final data through 11-10): 90 clicks Oct 14–Nov 10 vs 66
  prior 28d (+36%) — the owner's "slight uptick". Impressions flat (1,370 →
  1,318), so it's CTR, not visibility. Drivers: Levels page 0 → 16 clicks
  (impr 10 → 218, pos 20 → 4.5, "levels protein powder lead" queries),
  homepage 1 → 13 (brand query "clean protein list"), Fairlife +5. Premier
  −11 (34 → 23; position held, demand fell).
- Bing (pasted 11-14 export, window 8/14–11/11): 828 clicks Oct 15–Nov 11 vs
  863 prior (−4%); impressions 17,699 → 14,737 (−17%), still sliding since
  the Sept CNAME drop. ~9× Google. Bing's top pages differ from Google's:
  lead-in-protein-powder-list 501, best-clean-creatine 421, heavy-metals
  report 385, lead-free-ranked 205, creapure list 196, stats 185, recalls
  183, orgain-CR 169. The Google risers are small on Bing now (fairlife 19,
  homepage 13, levels 5, premier 3 in 90d vs 84/108/64/68 in the 6-month
  10-16 export — different windows, but a steep fall; unexplained).
- Index (`cpl-gsc-index.py --sitemap`, snapshot `gsc_reports/index-2026-11-13.csv`):
  non-prop65 URLs 62 indexed / 12 crawled-not-indexed / 11 discovered / 4
  unknown (10-21: 63/14/13/3). The 10-21 creatine hub-linking fix worked —
  BulkSupplements, Muscle Feast, Myprotein and NOW creatine reviews all went
  Discovered → Indexed. **Five pages dropped Indexed → Crawled-not-indexed:**
  `dcd-dicyandiamide-creatine-contamination`, `how-to-test-protein-powder-for-lead-2025`,
  `isopure-…`, `jocko-…`, `owyn-pro-elite-…-only-safe-plant-protein-2025`.
  `/prop65/`: 3 of 27 indexed (8 days old). Truvani and privacy went to
  "unknown"; Kirkland went Crawled → Discovered after its 10-21 rewrite.

**Step 1–2:** `cpl-audit.py` — the same 14 known flags (Rule 9 / legit splits);
schema/links/structure clean. `cpl-fix-data.py`: 0 safe swaps.
`cpl-repair.py`: unsafe to `--apply` (52 Rule-8 rewrites + two more misfiring
rules → Rule 8 extended). Real bugs were in the printed context and in the
pages earning traffic, verified against `cpl-data.json` and CLP's protein study
page (read 11-13: flavor-specific Clean Sixteen marker, **no per-metal results,
no "non-detect" language**; Levels not on it; Premier Chocolate Milkshake and
five Body Fortress flavors tested and not listed).

**Shipped (6 pages + tooling), commit `6151676`:**
1. `heavy-metals-protein-shakes-brands-2025-report` (Bing #4) — the source of
   the propagated myths. It said "Premier Protein RTD shakes do NOT contain
   detectable lead (Clean Label certified). Premier Protein powder has not been
   tested" — inverted. Rewrote the RTD-vs-powder section, the "RTD Exception"
   box (now OWYN Pro Elite, the only RTD CR cleared, 88%, 1/day), the Premier
   Deep-Dive (cards, FAQ, bottom line), the visible + JSON-LD FAQ, red-flag,
   learned-points and quick-pick boxes. 7 "switch to Premier Protein RTD"
   links (ASIN B008JGIZNQ = the RTD 12-pack) → OWYN (B0764GPB51). CLP table:
   14 "Non-detect" → "Clean Sixteen — <listed flavor>"; Premier row "100% Whey
   RTD / RTD Shake" → 100% Whey Protein Powder (tag-only search link, no
   verified flavor ASIN). "OWYN only safe plant" ×6 → OWYN + Truvani.
2. `premier-protein-lead-testing` (Google #1) — on top of the 11-05 upstream
   fix: 15 "zero lead" for OWYN/ON → 88%/56%; **OWYN shown as "CR #7 — 56%"
   → 88%**; Muscle Milk "#17" → #9 and dropped the unsupported "2.1× less
   lead"; a second RTD-tested table row and the "we now have a direct answer
   / data for both" sentences the upstream fix missed; "Premier RTD is fine …
   CR rated it safe for daily use" recommendation; CLP "non-detectable /
   unlimited / Purity Award" (incl. the upstream-written direct answer) →
   flavor-specific Clean Sixteen; "7 brands … zero detectable lead" → only
   MuscleTech; "28 tested" → 23 + 5.
3. `fairlife-protein-shakes-safety-lead-testing-2025` (Google #2) — "Stay RTD —
   Verified Safe: Switch to Premier Protein RTD" → OWYN; table row "Premier RTD
   ✅ Safe 1/day" → untested; OWYN "zero lead / unlimited" → 88%, 1/day; ON
   "verified zero lead" → 56%; garbled + non-detect FAQ answers (visible and
   JSON-LD); recommendation no longer calls Premier RTD "verified safer".
4. `levels-protein-powder-lead-testing-safety-2026` (Google riser) — Ascent
   NSF → Informed Sport, $2.50–3.00 → ~$0.60–1.40, "one-quarter the price" /
   "dramatically cheaper" removed, Ascent CLP row → tested, not on Clean
   Sixteen; CR "Prop 65 benchmarks" → CR's level of concern, two rounds;
   "14 of 15 plant" → 9 of 10 (Oct round); dropped unsourced "fewer than 30%
   of brands" (×6) and "organic 3× more lead"; Body Fortress "non-detect" ×4
   → Clean Sixteen (Vanilla) and "CR: ✅" → not tested; **also fixed in the
   same table (beyond the proposal, same class): Equate "#10 ranked" (merged-
   round rank, Rule 2) → Jan 2026 round; Dymatize Super Mass Gainer "Purity
   Award" → not listed (CLP lists ISO100); ON → Clean Sixteen (Vanilla Ice
   Cream)**; "Five additional products … all passed" → Ritual 107% okay
   occasionally. Levels' own Purity Award kept (retailer badges; CLP's
   certification database not checked).
6. `index.html` — Naked card "15.4× over safe limit" → 1,572% of CR's level
   of concern.
7. `chocolate-protein-powder-lead-contamination-2025` — "Grass Fed Whey
   Chocolate: SAFE (Clean Label certified)" (×2) → Vanilla is on the Clean
   Sixteen, no Chocolate result. `cpl-audit.py` hint "Garden of Life WHEY =
   non-detect" → "CLP Clean Sixteen (Vanilla), not CR-tested". Closes 10-16
   item 8.
8. Tooling/docs — `cpl-gsc-perf.py` (new; snapshots to `gsc_reports/`);
   `cpl-audit.py` skips meta-refresh stubs in the Article-schema and
   monetization checks and no longer matches `blog.html` by substring (10
   recurring false lines gone); `CPL-AUDIT-LOOP.md` Step 3 rewritten for the
   API, Rule 8 extended, Rule 13 added.
- Housekeeping: `dateModified`, visible Updated/Last Updated text and
  `sitemap.xml` `lastmod` → 2026-11-13 on the 6 pages (homepage has no
  visible date). All JSON-LD blocks parse; sitemap parses. Post-fix
  `cpl-audit.py`: same 14 known data/rank flags, 0 schema / link / structure /
  monetization issues.
- Deployed (GitHub Pages live ~45 s after push; verified on the live pages),
  then IndexNow HTTP 200 for 12 URLs: the 6 above plus the six 10-21 (c)
  pages whose IndexNow was never logged (lead-poisoning, NOW Sports, CR
  Jan-2026, Ascent, RYSE, Kirkland/Elevation).

**Held / not shipped:**
- **Item 5 — Body Fortress page premise** (39 "non-detect for all four
  metals" claims + homepage card). CLP lists only Super Advanced Whey Vanilla
  and publishes no per-metal results. Held until the owner confirms there's
  no CLP certificate/COA showing non-detect. If none, rewrite to the
  flavor-specific Clean Sixteen framing used on the other pages this run.
- **Premier page line written upstream 11-05:** "California Prop 65 limit:
  0.5 µg/day — the powder's 0.38 µg is below it." Compares a CR figure to
  Prop 65 (`_README` note 2); left for the owner since they just wrote it.

**Backlog surfaced this run (not fixed — next run):**
- Same claims on other pages: Body Fortress "non-detect" on ~11 more files;
  "zero lead" on 12; `lead-free-protein-brands-ranked` (Bing 205) has 23
  "non-detect"; `lead-in-protein-powder-list` (Bing 501) has 5 "only safe
  plant" + 6 "28 tested".
- Heavy-metals report still: Dymatize Super Mass Gainer card described as a
  "99% pure hydrolyzed isolate, dual verified CR + Clean Label, $1.25" (ISO100's
  description — the 10-21 SMG backlog); "21 verified-safe brands" framing;
  "47%/53% safe", "organic 3× more lead", "searches spiked 500%" related card;
  danger cards' "15.7x safe limit" (Prop 65 groups).
- Chocolate page lists Garden of Life Sport Organic Plant as "Chocolate, 2.82
  µg"; `cpl-data.json` says CR tested **Vanilla** and published no µg (Rules
  5, 7).
- Watch: the 5 pages that fell out of Google's index (above), and why the four
  Google-riser pages collapsed on Bing.
- Carried from earlier runs, unchanged: methodology template on 22 pages,
  Super Mass Gainer pricing/description, discontinued Momentous WPI, "OWYN
  only safe" on ~32 files, Prop-65 groups 2–5, `prop-65-warning` premise.

**New standing rule:** Rule 13 (see `CPL-AUDIT-LOOP.md`); Rule 8 extended.

---

## 2026-10-21 (c) — Open items from (a)/(b): lead-poisoning rewrite + 4 refreshes

**Context:** Worked the items held over in (b). The "light refreshes" turned
out not to be light: 3 of the 4 pages had fabricated or wrong claims beyond
date drift. Verified third-party claims at the source this time (CLP's live
protein study page, Informed Sport database, FDA/CDC pages, retail prices)
instead of trusting the site's own copy. Bing check (Rule 11): Ascent 17
clicks (pos 3.2), Jan-2026 CR 14, lead-poisoning 5, RYSE 3, NOW 0. All
URLs kept; no merges.

**Shipped (5 pages + sitemap):**
1. `lead-poisoning-protein-powder-symptoms` — full rewrite. Removed: Prop 65
   framing ("15x California's safe limit", "Naked and Huel clearly violate
   Prop 65"), fabricated "searches spiked 500%", outdated BLL bands, chelation
   at ">25 µg/dL", hydration/fiber "detox", self-diagnosis symptom checklist +
   risk-tier table, unlabeled derived µg (Vega 0.93, ON 0.28, OWYN 0.44),
   OWYN mislabeled as a powder, Muscle Milk "5 servings/week". Added: FDA
   interim reference levels (2.2 / 8.8 µg/day) as health context next to
   CR's 0.5 benchmark; CDC/NIOSH 3.5 µg/dL reference value; "most low-level
   exposure has no symptoms → blood test is the only way to know"; who should
   ask a doctor; Poison Control; chelation = specialist decision. Byline is
   now Person "Ray Rothwell" with an explicit "not a physician, not medically
   reviewed" note (no reviewer invented). Sources linked (CR, FDA, CDC/NIOSH,
   ATSDR, MedlinePlus). Fixed broken `tools.html#lead-calculator` relative link.
2. `now-sports-whey…` — 2 "Prop 65" → CR level of concern; TL 87% row
   credited to "CLP" → CR #6 *Mass Gainer*; "14 of 15 plant proteins" →
   "9 of the 10 plant-based products in CR's October round" (counted from
   `cpl-data.json`).
3. `consumer-reports-new-protein-powder-tests-january-2026` — 42 edits.
   Rule 2 violations ("#9 overall of 28", "top half of all 28", "safer than
   17 of 23"); **inverted fact** "Truvani (93%) cleaner than OWYN (88%), 23%
   less lead"; Premier powder "35% cleaner than the RTD" (RTD never tested);
   OWYN card "120% of CR limit"; comparison table had % text in the µg column
   and "0%" in the % column for 4 October rows; "% of limit" → CR's level of
   concern; "74%" → CR's own "more than two-thirds"; BREAKING banner removed.
4. `ascent-…` — body rewrite. Page said NSF Certified for Sport (and in one
   box, not certified); **actual cert is Informed Sport** (listing since
   2017; no NSF record found). Page said CLP never tested Ascent; **CLP did**
   (Native Fuel Whey Chocolate + Plant Protein Vanilla Bean, neither on
   Clean Sixteen). Price "$2.50–3.00/serving" → actual ~$0.60–1.40 (58
   scoops/4.25 lb; Costco carries it), which voided the page's whole
   "premium for unverified purity" argument. Alternatives rebuilt from
   `cpl-data.json` (ON GS 56%, BSN 46%, Clean Simple Eats 0.21 µg, Equate
   0.27 µg); dropped discontinued Momentous WPI as top pick, the "TL isolate
   = CR #6" transfer, the ISO-100-described-as-Super-Mass-Gainer card, the
   fabricated "native whey concentrates lead" math, GoL Sport Plant called
   "grass-fed", and the placeholder "16 3 tested proteins (70%)".
5. `ryse-…` — body rewrite. Premise is real: RYSE Loaded **Jet-Puffed
   Marshmallow** is on CLP's Clean Sixteen (verified on CLP's page, which
   marks 16 of 165). Fixed: it's flavor-specific (Chocolate Cookie Blast was
   tested and *not* listed), it's a study ranking not a "certification", no
   "non-detectable" / "unlimited daily use" claims, Body Fortress is not
   CR-tested (page called it "double verified"), CR does not publish "full µg
   for all 28" or rank "#1–28". Real dual-listed brands are ON GS and
   Premier powder — each for different flavors in CLP vs CR.
- Housekeeping: dateModified / visible Updated / sitemap `lastmod` →
  2026-10-21 on the 5 pages. `cpl-audit.py` schema / links / structure: 0.
  No new data-check flags from these pages (reworded the FDA cells on the
  lead-poisoning table so "8.8 µg" doesn't read as a product figure).
- **Not yet done:** commit, deploy, IndexNow for the 5 URLs.

**CLP Clean Sixteen — protein (verified 2026-10-21, `cleanlabelproject.org/protein-powder-v2-category-tested-products/`):**
Body Fortress Super Advanced Whey Vanilla; BulkSupplements WPI; Cellucor
Whey Sport Vanilla; Dymatize ISO100 Gourmet Vanilla; Garden of Life Grass
Fed Whey Vanilla; GNC Pro Performance 100% Whey Banana Cream; Isopure Zero
Carb Unflavored; Nutrabox 100% Whey Mango; ON Gold Standard 100% Whey
Vanilla Ice Cream; Premier Protein 100% Whey Powder Vanilla Milkshake; Puori
PW1 Bourbon Vanilla; Ritual Essential Protein Pregnancy & Postpartum; RYSE
Loaded Jet-Puffed Marshmallow; Vital Proteins Collagen Peptides Unflavored;
Wellbeing Nutrition WPI Unflavored; Wicked Protein Cherry Limeade Clear WPI.
Use this list (flavor included) before repeating any "Clean 16" claim.

**Sitewide backlog surfaced (NOT fixed — next audit run):**
- "14 of 15 plant proteins exceeded" — 7 more pages + `stats.html`. Not
  supported by `cpl-data.json` (9 of 10 plant-based products over 100%).
- Dymatize Super Mass Gainer priced at "$1.00–1.30" / "$1.25" and described
  as a hydrolyzed isolate with Informed Choice on several pages. Real price
  ~$6–8/serving (8 servings / 6 lb, ~1,280 kcal). It's ISO 100's
  description again (Rule 8 territory). 51 pages mention Super Mass Gainer.
- Methodology template ("Benchmark: California Prop 65 safe harbor", "28
  proteins tested", "Clean 16 certification") on 23 pages — fixed only on
  Ascent and RYSE.
- Momentous Whey Isolate (discontinued) still recommended as a buy on
  multiple pages.

**Kirkland/Elevation — decided: rewrite in place, no merge.** Site owner
picked rewrite over merge. `kirkland-vs-elevation-protein-lead-testing`
is now a store-brand page (Kirkland, Elevation, Member's Mark, Equate) so
it no longer duplicates the Costco page's Kirkland section; Equate (CR Jan
2026, 0.27 µg) is the one store brand with a published result. Removed
the unsourced "Elevation uses fillers/creatine to boost nitrogen counts"
and "budget brands fail cadmium tests" claims and the Body Fortress
"Clean 16 certification" wording. Added mobile-menu script + overlay
(were missing). URL unchanged, so `brands-data.js`, `protein-poll.js`
and the Costco "full breakdown" link need no repointing; `blog.html`
card retitled. Shipped separately from the 5 pages above.

**New standing rule:** Rule 12 (see `CPL-AUDIT-LOOP.md`).

---

## 2026-10-21 (b) — Crawled-not-indexed triage: 4 pages stubbed, 4 held

**Context:** Of the 14 Crawled - not indexed pages from entry (a), 8 were
proposed for merge/retire on Google data (GSC clicks before the Dec 2025
core update vs last 90 days: these 14 had 2 clicks combined). Site owner
approved "1-8". Before shipping, checked Bing (`PageTrafficReport_10_16_2026`,
window 2026-04-16 → 10-14) per Rule 10 — it changed three of the eight.

**Shipped — meta-refresh + canonical stubs (no content moved):**
1. `vega-vs-orgain-protein-powder-lead-testing-2025` → `owyn-vs-vega-orgain-garden-of-life-safe-plant-protein-2025` (Bing 0 clicks; target covers Vega Premium Sport). Repointed 2 links in `lead-in-protein-powder-list` and the Vega Sport entry in `includes/brands-data.js`.
2. `body-fortress-vs-optimum-nutrition-whey-protein-comparison-2025` → `body-fortress-protein-powder-lead-testing-budget-clean-2025` (Bing 3; target already has the ON comparison table and was NOT edited — it's the site's #1 Google page). Removed its related cards on `best-cheap-protein-powder-low-heavy-metals` and `six-star-…` (both already link the target).
3. `new-year-fitness-guide-2026-safe-protein-home-gym` → `best-protein-powder-2025` (Bing 0, seasonal; 65 affiliate links but no traffic on either engine). Removed its related cards on `best-clean-creatine-2026-nsf-tested-brands` and `thorne-creatine-vs-bulksupplements-comparison`.
4. `protein-pancakes-lead-free-safe-protein-powder-2025` → `lead-free-protein-brands-ranked-2025` (no Bing data, no inbound links).
- `blog.html`: removed the Vega-vs-Orgain and BF-vs-ON cards.
- Stubs removed from `sitemap.xml`; `dateModified` / visible updated text /
  `lastmod` bumped to 2026-10-21 on the 6 edited pages (also fixed a stale
  second "Updated February 14, 2026" header on best-clean-creatine missed in
  entry (a)). `cpl-audit.py` schema / links / structure: 0 issues.

**Held — don't re-propose without new data:**
- `costco-orgain-protein-powder-lawsuit-heavy-metals-2026` — **Bing 285
  clicks / 6,114 impr**, vs 4 for the proposed target (`amazon-orgain-…`).
  If these two ever merge, it's Amazon → Costco, not the reverse.
- `truvani-protein-lead-testing-results-2026` — Bing 23 clicks (brand query).
- `beyond-lead-arsenic-cadmium-mercury-protein-powder-2025` — Bing 24
  clicks. Note: `beyond-lead-heavy-metals-protein-powders.html` is already a
  stub pointing at it; if it's ever stubbed, repoint the old stub straight to
  the final target (no redirect chains).
- `kirkland-vs-elevation-protein-lead-testing` — low traffic (Bing 2), but
  it's the only real coverage of Aldi's Elevation and is wired into
  `brands-data.js` (Kirkland + Elevation) and `protein-poll.js`; the Costco
  page links to it as the "full breakdown". Needs an editorial call on where
  Elevation coverage lives before any merge.

**Still open from (a):** rewrite `lead-poisoning-protein-powder-symptoms`
(medical sourcing); light refreshes of `now-sports-whey` (GSC pos 4.9),
`consumer-reports-new-tests-january-2026`, `ascent`, `ryse`.

**New standing rule:** Rule 11 (see `CPL-AUDIT-LOOP.md`).

---

## 2026-10-21 — First Google index check; internal-linking + sitemap fixes

**Context:** New `cpl-gsc-index.py` (Search Console URL Inspection API,
read-only) gives the loop a Google-side lever it didn't have — the earlier
"no IndexNow-equivalent for GSC" note still holds for *submitting*, but
index status is now checkable per URL. First run over the 94-URL sitemap
(snapshot `gsc_reports/index-2026-10-21.csv`, gitignored):
63 indexed, 14 Crawled - not indexed, 13 Discovered - not indexed,
3 Unknown, 1 Alternate (`/index.html`).

**Diagnosis — two different problems:**
- **Discovered - not indexed (13): links.** 8 of 13 were creatine posts.
  The indexed creatine hubs linked only to Thorne / NSF guide / Momentous;
  BulkSupplements, Myprotein, Muscle Feast and NOW reviews had zero hub
  links (even `thorne-creatine-vs-bulksupplements-comparison` didn't link
  the BulkSupplements review). Ghost, EBT and Boost posts weren't on
  `blog.html` at all (Ghost and EBT had 0 internal links).
- **Crawled - not indexed (14): quality/overlap, not links** (median 4
  internal links vs 7 for indexed). Most overlap an indexed page:
  vega-vs-orgain ↔ owyn-vs-vega-orgain-garden-of-life; costco-orgain ↔
  amazon-orgain lawsuit; consumer-reports-new-tests-jan-2026 ↔ CR one-year
  retrospective; kirkland-vs-elevation ↔ best-protein-powder-costco; plus
  single-brand lead-testing posts (Ascent, Ryse, NOW Sports, Truvani).

**Shipped (7 files):**
1. "Creatine Brand Reviews" related-card block (all 7 creatine review /
   guide spokes, card text from each post's own meta description) added to
   the 5 indexed hubs: `best-clean-creatine-2026-nsf-tested-brands`,
   `creapure-creatine-brands-complete-list`,
   `thorne-creatine-vs-bulksupplements-comparison`,
   `creapure-vs-regular-creatine-comparison`,
   `dcd-dicyandiamide-creatine-contamination`.
2. `blog.html`: cards for Ghost and Boost (Protein Powder Safety) and EBT
   (Life-Stage Safety Guides).
3. `sitemap.xml`: removed `/index.html` (Google treats it as an alternate
   of `/`).
4. Step 6 housekeeping: `dateModified`, visible "Last Updated" text and
   `sitemap.xml` `lastmod` bumped to 2026-10-21 on the 6 changed pages
   only. `cpl-audit.py` schema / links / structure: 0 issues.
   IndexNow submitted after deploy (HTTP 200, 7 URLs).

**Not shipped / next:** the 14 Crawled - not indexed pages need a
merge-or-rewrite decision per page (meta-refresh + canonical stub pattern
for merges, since GitHub Pages can't 301). `contact.html` has zero internal
links — left as-is. Re-run `py cpl-gsc-index.py --sitemap` ~2026-11-04 and
compare against the 10-21 snapshot.

---

## 2026-10-16 — Fourth loop run: 6 fact fixes; Bing identified as the live channel

**Context:** First loop run since 2026-08-27. `cpl-audit.py` output was the
same 15 already-diagnosed flags (7 data / 8 rank conflicts, all Rule 9 false
positives or legit different-product splits; schema/links/structure clean;
2 deliberately unmonetized pages). Reading the printed context around those
flags surfaced 6 real bugs the tool's conflict logic doesn't isolate, plus a
32-file stale claim. Site owner approved items 1-6 ("1-6").

**Shipped (6 files):**
1. `chocolate-protein-powder-lead-contamination-2025.html` — Momentous Whey
   Isolate "Below detection (#3)" → 30% of CR's level of concern (#3), per
   `cpl-data.json` (which explicitly notes NOT below detection).
2. `ebt-protein-powder-complete-guide-2025.html` — "Vega products (#16-19 -
   all contaminated)" (the fabricated Vega range Rule 4 warns about) → "Vega
   Premium Sport (#16 - 185%)", the only Vega product CR tested.
3. `body-fortress-protein-powder-lead-testing-budget-clean-2025.html` — ON
   Gold Standard Whey and Momentous Whey Isolate were labeled "Non-detect"
   for lead (comparison table, macro table "Heavy metals" row, prose, FAQ
   visible + JSON-LD). Rewrote to 56% / 30% / Dymatize Super Mass Gainer 25%
   per `cpl-data.json`; Body Fortress's own Clean Label Project non-detect
   claims left untouched (outside CR data, CLP-sourced). Bulk Supplements'
   CLP "Non-detect" row also left untouched (not in `cpl-data.json`).
4. `lead-in-protein-powder-list.html` — Vega Sport "1.86× the safe limit" →
   "185% of CR's level of concern" (Prop 65 framing, `_README` note 2).
5. `stats.html` — Truvani "92% of limit" → "93% of CR's level of concern"
   (`cpl-data.json` says 93).
6. `consumer-reports-new-protein-powder-tests-january-2026.html` — "of limit"
   → "of CR's level of concern" (Truvani 93%; the 42-93% range, visible +
   JSON-LD FAQ).

All 6 files: JSON-LD re-parsed OK, `dateModified` / visible updated text /
`sitemap.xml` `lastmod` bumped to 2026-10-16, IndexNow HTTP 200. Post-fix
`cpl-audit.py`: same 15 known flags, no regressions. (`stats.html` has no
visible "Last Updated" date to bump — only its JSON-LD.)

**Proposed, not approved this run (re-propose, don't re-derive):**
- **Item 7 — stale "OWYN is the only safe plant protein" claim on 32 files**
  (`grep -l -i -E "only safe plant|only plant protein safe|only plant
  protein (verified|cleared)"`). False since Jan 2026: Truvani Plant-Based
  (93%, "Better for daily") also cleared. Needs per-instance reading, not a
  blind replace. Suggested first batch: top 5 Bing-traffic pages.
- **Item 8 — unverifiable Garden of Life Grass Fed Whey "SAFE (Clean Label
  certified)"** on `chocolate-...:547`, and `cpl-audit.py`'s own hard-coded
  hint "Garden of Life WHEY = non-detect". Neither is in `cpl-data.json`;
  left for the owner.
- Groups 2-5 of the 08-27 Prop-65 backlog and the
  `prop-65-warning-protein-powder.html` premise rewrite remain open.

**Search data (Step 3):** The pasted `cleanproteinlist.com_*_10_16_2026.csv`
files are **Bing Webmaster** exports, not GSC. `Pages.csv`/`Queries.csv` are
GSC but appear to be an old (pre-Dec-2025, "premier protein lead" at pos ~4)
window — not used for trend. Bing clicks: ~60/day Apr-Aug → 1,272 in
Aug 20-Sep 16 → 863 in Sep 17-Oct 14 (-32%). The drop starts Sep 18, the day
after the Sep 15-17 CNAME delete/create churn: CTR fell first (~5% → 2.65%,
impressions flat), then impressions fell from Sep 25. Looks like a crawl/
availability hit, not an algorithmic verdict. Google is ~73 clicks/28d
(owner-reported 10/14). Recommended to the owner: check Bing Webmaster crawl
errors for Sep 15-20 and resubmit the sitemap in Bing.

**Strategic question raised (not a loop item):** owner asked whether to
trim/combine pages. Recommendation given: consolidate duplicated CR-table
pages (5 pages restate the same 23-row table) and near-duplicate pairs
(MuscleTech vanilla review → mass-gainer safety; vega-vs-orgain →
owyn-vs-vega-orgain-gol; body-fortress-vs-ON → Body Fortress page), mainly
to shrink the fact-drift surface, not for Google. GitHub Pages has no 301s —
merges need meta-refresh + canonical stubs (pattern:
`beyond-lead-heavy-metals-protein-powders.html`). Don't delete low-traffic
monetized pages on traffic alone. Left as a separate proposal.

**New standing rule:** Rule 10 (see `CPL-AUDIT-LOOP.md`).

---

## 2026-08-29 — New page: Protein Brand Safety Search Index (living, monthly-updated)

**Context:** Not part of the standing audit loop. Built at the user's request
following an outreach-kit spec (written by a separate Claude Opus session)
for a permanently-updated, no-year-slug page designed to be citable by
journalists: a ranked index of which protein brands site visitors are
researching for heavy-metal safety, sourced from the site's own embedded
poll (Formspree form `xeopynkp`), explicitly excluding quiz data per the
user's instruction.

**Shipped:**
- New page: `research/protein-brand-safety-index.html`. Reuses the design
  system from `research/protein-safety-consumer-survey-2026.html` (CSS vars,
  component classes) rather than the standard blog template, for visual
  consistency between the two research pages.
- Data pipeline: built a fresh Python normalization/dedup pass directly
  against the raw Formspree export
  (`formspree_xeopynkp_2026-08-29T20_56_59_export.json`, 3,407 raw
  submissions), independent of the outreach kit's own stated numbers — the
  kit claimed 3,409 raw submissions; my direct count was 3,407, so I used my
  own verified number throughout rather than the kit's.
  - Canonical brand matching: ~90 ordered regex rules, `\b` word-boundary
    disciplined (verified `\bsprout\b` does not false-match "Sprouts" the
    grocery retailer; verified `\bvega\b(?!n\b)` does not false-match
    "Vegan").
  - Dedup: consecutive same-brand submissions within a 6-minute window
    collapsed to one — same method already established on the July 2026
    survey page, for methodological consistency.
  - Result: 2,881 unique, brand-identifiable respondents (3,343 raw
    brand-answered submissions; 3,407 total raw poll submissions overall).
  - Rank-change column computed against the site's own previously-published
    July 14, 2026 baseline (top 15, n≈2,669).
- Page includes every section the outreach kit's spec required: above-the-
  fold summary sentence with period/total/top-3, a top-20 ranked table with
  movement indicators (▲/▼/NEW), a "What Moved" narrative, a method note
  kept above the fold-equivalent position (right after the table, not
  buried at the bottom), a copy-pasteable citation block, an email opt-in
  (`mailto:` link — no live-form backend exists for this yet, see below),
  a stated monthly-cadence policy, and a one-line no-pay-to-play neutrality
  rule.
- "What Moved" narrative: reported all rank/count movement factually. Only
  attached a causal explanation where one is actually verifiable —
  Orgain's continued #1 position and growth is noted alongside the real,
  already-covered-on-this-site Amazon and Costco class actions filed
  July 31, 2026. Did NOT invent a cause for Garden of Life's #7→#5 rise or
  Fairlife's #15→#11 rise — reported as real, measured movement with no
  attributed reason, since no corroborating event was found.
- Added `research/protein-brand-safety-index.html` to `sitemap.xml`
  (priority 0.95, matching the survey page). Bumped the survey page's own
  `lastmod` since it was edited (see below).
- Added a reciprocal link: a one-line callout on
  `research/protein-safety-consumer-survey-2026.html`'s hero pointing to
  the new index, so the two research pages cross-link. Did NOT touch the
  site-wide nav (`includes/header-blog.html` / `includes/header-root.html`)
  — that currently has a single "Research" link to the survey page; adding
  a second nav item is an IA decision I left for the user rather than
  deciding unilaterally.
- Ran IndexNow on both changed URLs (index page + survey page). HTTP 200.

**Not shipped / open questions for the user:**
- **Email opt-in has no real backend.** The page currently uses a
  `mailto:research@cleanproteinlist.com` link, not a working signup form.
  If a real "notify me" list is wanted, it needs either a new Formspree
  form (separate from the poll's `xeopynkp` endpoint, to avoid mixing
  signup data with poll data) or another list tool — not yet set up.
- **CSV twin not cross-checked.** A same-export CSV
  (`formspree_xeopynkp_2026-08-29T20_58_28_export.csv`) exists in
  Downloads alongside the JSON used; not yet diffed against it as a sanity
  check.
- **Nav/blog.html linking** — the new page isn't linked from `blog.html` or
  the site-wide nav yet; flagged above, left for the user's call.
- Monthly cadence is stated as site policy copy only — nothing automated
  will actually regenerate this page on a schedule; it's a manual audit-
  loop-style task for next month.

**Follow-up same day (2026-08-29, later):**
- **Garden of Life "what moved" cause upgraded from unattributed to real.**
  User flagged there's an existing Garden of Life lawsuit on the site.
  Found it: *DeHerrera v. Garden of Life* (C.D. Cal., No. 5:25-cv-03118),
  filed Dec 16, 2025 over undisclosed lead in Organic Plant-Based Protein,
  logged as "Pending" on `blog/protein-powder-recalls-2025.html`'s lawsuit
  tracker as of Aug 1, 2026, full breakdown at
  `blog/garden-of-life-lawsuit-lead-contamination-class-action-2025.html`.
  Rewrote the index page's Garden of Life paragraph to cite this real,
  verifiable case (noting it's not new this period, just still active) and
  linked both the tracker and the full breakdown article in-page.
- **Nav updated site-wide** to add an "Index" link next to "Research," per
  the user (blog.html link explicitly declined as unnecessary). The
  `includes/header-*.html` files turned out NOT to be live-included
  anywhere (no fetch/SSI reference found) — they're reference copies only.
  The real nav lives hard-coded in each page's own `<header>`; only 5 live
  pages actually carry the full nav with a "Research" link:
  `index.html`, `about.html`, `stats.html`, `tools.html`,
  `blog/lead-free-protein-brands-ranked-2025.html`. Updated all 5, plus
  both `includes/header-*.html` reference files for consistency. Most
  blog posts use a shorter header without "Research" at all, so they were
  left untouched.
- **Formspree opt-in endpoint received: `https://formspree.io/f/mrpgboog`.**
  Wired up a real form on the index page replacing the `mailto:` placeholder
  — email field (required) + optional "brand you're watching" field,
  honeypot (`_gotcha`) anti-spam field, `_subject`/`source` hidden fields,
  and a `_next` redirect back to the page with `?subscribed=1`, which a
  small inline script detects to swap the form for a thank-you message.
  This is a separate Formspree form ID from the poll's `xeopynkp` endpoint,
  so signup data won't mix with poll submissions.

---

## 2026-08-27 — Third full loop run: avoid-list restatements fixed, larger Prop-65 backlog sized

**Context:** One week after the 2026-08-21 run. Fresh `cpl-audit.py` output
was byte-for-byte identical to that run's post-fix state (7 data conflicts,
8 rank conflicts, 0 schema, 0 links, 2 monetization gaps) — nothing new
broke, every flagged item already diagnosed under Standing Rule 9 or the
legitimate-different-product splits log. Re-grepped the deferred "over the
safe/Prop 65 limit" backlog per the 08-21 entry's instruction and read
context on every match; it turned out larger than the ~34-file/~100-instance
estimate implied (~19 files with real violations once the legitimate
"LIMIT USE" tier-badge false positives were excluded). Presented a 5-group,
19-file proposal; site owner approved group 1 only ("Ship 1").

**Shipped (group 1 — avoid-list restatements, 6 files):** replaced "X.Yx
over (safe/the) limit" with "X% of CR's level of concern" (per Rule 0 /
`cpl-data.json` `_README` note 2) on `naked-nutrition-vegan-mass-gainer-
lead.html`, `new-year-fitness-guide-2026-safe-protein-home-gym.html` (×2),
`owyn-pro-elite-protein-powder-safety-only-safe-plant-protein-2025.html`,
`owyn-vs-vega-orgain-garden-of-life-safe-plant-protein-2025.html`,
`safest-mass-gainer-lead-tested-ranked-2026.html`, and
`safe-protein-powder-pregnancy-2025.html` (its full "Avoid List" — 10
products — plus 2 shorter recap lists, ~13 instances on that one file
alone). Values taken directly from `cpl-data.json` `pct_of_concern`
(Naked 1572%, Huel 1288%, Garden of Life Sport Organic 564%, Momentous
Plant 476%, MuscleMeds 247%, ON Serious Mass 202%/arsenic, Jocko Fuel 199%,
Vega Premium Sport 185%, Quest Protein Shake 161%, ON Gold Standard RTD
150%). Verified JSON-LD (all blocks parse) and div balance on all 6 files
before shipping. Bumped `dateModified`, visible "Last Updated" text, and
`sitemap.xml` `lastmod` to 2026-08-27 on all 6; submitted to IndexNow
(HTTP 200, accepted). Post-fix `cpl-audit.py` re-run: still 15 total flagged
items, all already-diagnosed/deferred — no regressions.

**Not shipped this run (groups 2-5 from the proposal, left for a future
run):**
- **Group 2 — the "Dymatize 25%/ON 56% mislabeled as Prop 65" template
  block**, found copy-pasted onto 4 more files beyond the one already fixed
  on 08-21: `lead-free-protein-brands-ranked-2025.html`,
  `muscletech-mass-gainer-safety.html` (3 instances total on that file),
  `muscletech-mass-gainer-vanilla-milkshake-review.html`,
  `muscletech-protein-powder-ranking-analysis.html`.
- **Group 3 — cumulative-exposure calculation boxes** needing the
  "×California's Prop 65 annualized threshold (182.5 µg/year)" framing
  (same pattern as the 08-21 teens-page fix): `huel-black-edition-lead-
  content.html` (a 3-scenario box where scenario 1 was already
  half-fixed to a label that doesn't actually match its own math — flagged
  for a careful fix, not a blind find/replace), `safe-protein-powder-
  pregnancy-2025.html` line ~494 (a separate pregnancy-specific calc, not
  touched today since it wasn't part of the approved group), `vega-vs-
  orgain-protein-powder-lead-testing-2025.html` (4 instances).
- **Group 4 — table row headers literally labeled "Times over safe
  limit"**: `naked-nutrition-vegan-mass-gainer-lead.html` line 413,
  `orgain-organic-protein-powder-lead-levels-consumer-reports-2025.html`
  line 425.
- **Group 5 — misc single instances**: `heavy-metals-protein-shakes-
  brands-2025-report.html`, `body-fortress-protein-powder-lead-testing-
  budget-clean-2025.html`, `ghost-protein-powder-lead-testing-2025.html`
  (×3), `consumer-reports-new-protein-powder-tests-january-2026.html`
  (×2, Jan-round Truvani/Ritual figures), `orgain-organic-protein-powder-
  lead-levels-consumer-reports-2025.html` (×1 more beyond its group-4
  header).
- **`prop-65-warning-protein-powder.html` — flagged as a separate,
  bigger problem, not part of any group.** This page's core framing
  conflates CR's "level of concern" benchmark with an actual Prop 65
  legal-warning-requirement determination ("16 out of 23 exceeded this
  limit," "if your protein has a Prop 65 warning, it contains lead above
  0.5 µg per day") — CR explicitly disclaims making that judgment. This
  needs a real rewrite of the page's premise, not a phrasing substitution.
  Recommend its own dedicated pass.

**GSC/Bing:** traffic flat week-over-week (~55/day avg both weeks) — one
week is too short to expect movement from precision-only fixes, no
red flags. Indexing status unchanged from 08-21: still 10 "Discovered —
not indexed" / 13 "Crawled — not indexed," same page lists.
`best-cheap-protein-powder-low-heavy-metals.html` is still stuck in
"Discovered — not indexed" a full week after being flagged for manual GSC
Request Indexing — Legion/Thorne (flagged the same day) cleared it, so this
one specifically may not have been manually requested yet. Flagged to site
owner again.

---

## 2026-08-21 — Second full loop run: Prop-65 phrasing, precision cleanup, new-page monetization, tool false-positives diagnosed

**Context:** First loop run since 2026-08-10, and since two off-loop sessions
that shipped `best-cheap-protein-powder-low-heavy-metals.html`,
`legion-whey-protein-lead-testing-safety-2026.html`, and
`thorne-whey-protein-isolate-nsf-certified-safety-2026.html`, plus a language
fix on `safe-protein-powder-teenagers-kids-2025.html`. Ran Steps 1-4 fresh
against the current 92-file site plus pasted GSC/Bing exports. Approved in
full by the site owner ("all").

**Shipped:**

- **Sitewide "X over the safe/Prop 65 limit" phrasing** — CR explicitly
  states no Prop 65 judgment can be made from its findings (`cpl-data.json`
  `_README` note 2); this phrasing implies one anyway. Fixed on the 6 files
  directly verified this run: `lead-in-protein-powder-list.html` (the site's
  #1-trafficked page — "25% of the Prop 65 limit" → "25% of CR's level of
  concern," plus a "safe annual limit" rewrite in the Naked Nutrition FAQ),
  `best-protein-powder-2025.html` (4 instances in the AVOID box),
  `best-protein-powder-weight-loss-2025.html`, `ascent-protein-powder-lead-
  testing-safety-2025.html` (2 instances), `bsn-syntha-6-safety-analysis.html`,
  `momentous-protein-safety-analysis.html`. A broader grep found this pattern
  in ~129 instances across ~40 live files total — **not fully swept this
  run**, see "Not shipped" below.
- **Vague `<0.5µg` precision replaced with real derived figures** — the item
  flagged "not shipped" on 2026-08-10, now located and fixed: ON Gold
  Standard (→ 0.28µg/56%) and Momentous Whey Isolate (→ 0.15µg/30% derived)
  on `lead-poisoning-protein-powder-symptoms.html` and
  `momentous-protein-safety-analysis.html`; OWYN Pro Elite (→ 0.44µg/88%) on
  `lead-poisoning-protein-powder-symptoms.html`; Truvani (→ 0.46µg/93%) on
  `lead-free-protein-brands-ranked-2025.html`. **Correction to the original
  proposal**: I'd initially misattributed the Momentous/Huel instances to
  `bsn-syntha-6-safety-analysis.html` — they're actually on
  `momentous-protein-safety-analysis.html`; caught and fixed on the correct
  file before shipping.
- **3 monetization gaps fixed** on pages shipped in the prior off-loop
  session: `best-cheap-protein-powder-low-heavy-metals.html` got real Amazon
  buy buttons for Body Fortress and ON Gold Standard (reusing the exact
  verified links from their own dedicated pages — no new ASINs invented).
  `legion-whey-protein-lead-testing-safety-2026.html` and `thorne-whey-
  protein-isolate-nsf-certified-safety-2026.html` got generic
  tag-only Amazon search links (the same pattern already used on the NOW
  Sports page) since no verified product-specific ASIN exists for either —
  deliberately not guessing one. Re-run of `cpl-audit.py`'s monetization
  check confirms all 3 no longer flagged; only the 2 already-documented
  correctly-unmonetized pages remain.
- **Diagnosed, not content bugs**: re-verified every one of the 8 `check_data()`
  "conflicts" and all 8 `check_ranks()` "conflicts" from this run's `cpl-
  audit.py` output against `cpl-data.json` and the live pages. Confirmed:
  Garden of Life 2.76/2.82µg and Naked Nutrition 15.4/7.7µg were already
  correctly explained (legit lawsuit citation; legit 2-serving/day
  calculation). Quest's 0.65/2.90µg lawsuit figures are a real, separate,
  correctly-attributed Nov-2025 ISO-lab source distinct from CR's own 161%
  — not conflated on the page, no fix needed. Vega/Quest's other flagged
  conflicts, and **all 8 rank conflicts**, are `cpl-audit.py` false
  positives (substring brand matching, and `check_ranks()` not requiring
  brand+rank in the same cell) — full diagnosis and a rebuilt canonical
  rank table (23 Oct-2025-round products sorted by `pct_of_concern`,
  cross-checked against `lead-in-protein-powder-list.html`'s own table,
  100% match) written up as new Standing Rule 9 in `CPL-AUDIT-LOOP.md` so
  future runs don't re-chase these.
- **GSC/Bing review**: pasted exports show two different windows — an older
  one still dominated by "premier protein lead" brand queries, and a current
  (8/21/2026) one showing the traffic mix has shifted to
  `lead-in-protein-powder-list.html` (now #1 by far, 1,658 clicks/14,503
  impressions) plus the creatine cluster and `best-protein-powder-
  costco-2025.html`. `SearchPerformanceOverview` shows daily clicks
  recovering from the ~10/day Dec-2025 trough to a ~50-80/day range through
  August (with a 430-click spike on 7/10 that predates this loop's work) —
  real but partial recovery, still well below the ~3k/month Dec-2025 peak.
  Indexing status: 67 indexed, 13 "Crawled — not indexed" (a Google quality
  signal, no mechanical fix identified, logged as a watch item), 10
  "Discovered — not indexed" including the 3 pages from the prior off-loop
  session — flagged to the site owner that IndexNow never reaches Google
  (Bing/Yandex/Seznam/Naver only, per Step 6) and those 3 need a manual GSC
  URL Inspection → Request Indexing if faster Google indexing is wanted.
- **Step 6 housekeeping:** bumped `dateModified`, visible "Last Updated" /
  "📅 Updated" text, and `sitemap.xml` `lastmod` on all 11 changed pages;
  re-ran `cpl-audit.py` full + `--only schema` + `--only links` post-fix
  (0 schema issues, 0 link issues, data conflicts down from 8 to 7 brands
  with the resolved ones gone, monetization gap down from 5 to 2 pages);
  submitted all 11 URLs to IndexNow (HTTP 200, accepted).

**Not shipped / deferred:**

- **~34 files / ~100 remaining instances** of the "over the safe/Prop 65
  limit" phrasing pattern (item 1 above covered 6 files as a first
  verified batch). Full file list from `grep -lE "over (the )?safe limit|
  over limit|x over|% of the (Prop 65 )?limit" blog/*.html` (excluding
  `.bak`) is in this run's working notes, not reproduced here — re-grep at
  the start of the next run rather than trusting this count to still be
  accurate. Some fraction of any re-grep's hits will be false positives
  (the site's own "LIMIT USE" risk-tier badge language is legitimate and
  must not be rewritten) — read context per-instance, same as this run.
- **13 "Crawled — currently not indexed" GSC pages** — no mechanical fix
  identified; flagged as a quality/content-depth question for a future
  content-focused pass, not a data-accuracy issue this loop is built to
  catch.
- **`cpl-audit.py` script tightening** (word-boundary brand matching in
  `check_data()`, same-cell requirement in `check_ranks()`) — diagnosed and
  documented (Standing Rule 9) but not implemented; the false positives are
  now known and don't need re-chasing, so this is lower urgency than
  content fixes.

**New standing rule added to `CPL-AUDIT-LOOP.md`:**
- Rule 9 (new): `cpl-audit.py`'s `check_data()` substring-matching and
  `check_ranks()` same-row-not-same-cell false positives, with the full
  diagnosis and the verified canonical rank table.

---

## 2026-08-10 — First full loop run: 43-item backlog triaged, ~50 files shipped

**Context:** First complete run of Steps 1–6 against the backlog `CPL-
STRATEGY.md`'s 2026-08-09 entry logged. Started from a 15-item Step 4
proposal; every item expanded significantly once actually fixed, because
each fix surfaced adjacent instances of the same bug that the original
mechanical audit hadn't isolated (either because it doesn't do cross-page
prose analysis, or because of audit-tool bugs found and fixed mid-run — see
below). Approved in full by the site owner ("I agree with all assessments.
Let's tackle in priority order. No need to ask permission.").

**Shipped (grouped by root cause, not by original item number):**

- **Fabricated Vega One / Vega Protein & Greens data removed.** Neither
  product was ever tested by CR — confirmed against the real CR source
  article. Only "Vega Premium Sport" (185%, #16) is real. Fixed 2 files
  (`owyn-pro-elite-...`, `orgain-organic-...`). This also **overturned an
  existing Standing Rule 4 example** in `CPL-AUDIT-LOOP.md` that had cited
  the three-Vega split as a legitimate different-SKU case — it wasn't;
  two of the three products don't exist in CR's data at all. Rule 4
  rewritten with the correction and a warning to verify "different SKU"
  claims against real testing, not just real product existence.
- **`consumer-reports-new-protein-powder-tests-january-2026.html` had a
  structural Rule-0 violation**: a table titled "All 28 Protein Powders
  Tested" merging the two CR rounds into one fake continuous ranking,
  plus two entirely fabricated products inserted into it (Body Fortress
  Whey "#7, non-detect" and "Pure Protein Shake #8, 0.68µg/136%" — neither
  was CR-tested). Rewrote the table to present the two rounds separately
  with a "Round" column instead of merged rank numbers, removed both fake
  rows. The same page also had a 3-way copy-paste corruption in an
  unrelated list: ON Gold Standard's real 56% had been duplicated onto
  Body Fortress (fabricated) and onto Dymatize Super Mass Gainer (real
  figure is 25%, not 56%), while Momentous got mislabeled 25% (its real
  figure is 30%). All four corrected against `cpl-data.json`.
- **Muscle Milk Pro Advanced's real figure (128% / #9 / ~0.64µg derived)
  was replaced sitewide with a phantom "1.25µg / #17 / 250%" figure.**
  Traced and fixed across 10 files (not the 3 originally scoped):
  `rtd-protein-shakes-safety-guide-2025.html` (11 instances incl. a
  duplicate JSON-LD FAQ block), `stats.html` (also reordered the table row
  — it was physically out of ascending-% order), `new-year-fitness-guide-
  2026-...html`, `premier-protein-lead-testing.html`,
  `ensure-protein-shakes-safety-lead-testing-2025.html`,
  `boost-protein-shakes-safety-lead-testing-2025.html`, and removed a
  "Correction" box on `premier-protein-vs-muscle-milk-comparison-2025.html`
  that violated Standing Rule 3 (the facts were already stated plainly
  right above it).
- **OWYN's real CR rank (#7) had been written as #3** on 2 files
  (`genepro-whey-protein-fda-recall-...`, `protein-powder-recalls-
  2025.html`); fixed. Also fixed one instance of ambiguous "#1" phrasing
  for OWYN (meant "#1 plant option," read like a CR rank) on the
  January-2026 page.
- **`optimum-nutrition-gold-standard-whey-lead-testing-results-2025.html`
  was internally self-contradictory and needed a real rewrite, not a
  value swap**: the entire page asserted "below detection / <0.1µg /
  unlimited daily use" for ON Gold Standard, which is exclusively
  MuscleTech's status per Rule 0. Real figure is 56% of CR's level of
  concern (~0.28µg derived), cleared for ~1.75 servings/day, not
  unlimited. Rewrote ~15 instances across the FAQ, JSON-LD, comparison
  tables, and body copy. Also caught a mislabeled Momentous row inside
  this same page's comparison table ("below detection" → its real 30%).
  Same false "below detection" pattern for ON also fixed on 2 more pages
  (`naked-nutrition-vegan-mass-gainer-lead.html`,
  `heavy-metals-protein-shakes-brands-2025-report.html`).
- **Garden of Life's real 2.82µg had been written as 2.76µg** on
  `stats.html` — fixed. **Correction to the original Step 4 proposal:**
  `protein-powder-recalls-2025.html` was also flagged for this, but its
  2.76µg figure is a legitimate citation from the DeHerrera v. Garden of
  Life lawsuit filing (its own number, not CR's) — left untouched.
- **OWYN's 88%/derived-µg self-contradiction** (`<0.1µg` next to `88%
  of CR's level of concern` — 88% of 0.5µg is 0.44µg, not <0.1µg) fixed
  on `lead-free-protein-brands-ranked-2025.html`.
- **Invalid JSON-LD on `muscletech-protein-powder-ranking-analysis.html`**
  fixed — unescaped `"low"` inside a description string. Verified all 4
  blocks on the page now parse.
- **7 untagged Amazon links** on `ebt-protein-powder-complete-guide-
  2025.html` (wrong tag `cleanprotein-20`) retagged to `beardednotary-20`.
- **Two files had a "duplicate related-articles block" corruption** —
  `heavy-metals-protein-shakes-brands-2025-report.html` and `prop-65-
  warning-protein-powder.html` each had a second `<h3>Related Articles</h3>
  <div class="related-grid">` pasted mid-section without closing the
  first, silently leaving one `<div>` permanently unclosed. Same bad-
  find-replace signature as the original fabrication incident. Fixed by
  removing the duplicate header/div-open and keeping all cards under the
  original div. `ensure-protein-shakes-safety-lead-testing-2025.html`'s
  unbalanced `<a>` was a different bug — a broken Quiz footer link
  missing its text and closing tag.
- **FAQPage schema added to 8 pages** that had a real, visible FAQ section
  and no schema for it: `about.html`, `best-protein-powder-2025.html`,
  `creapure-vs-regular-creatine-comparison.html`, `dcd-dicyandiamide-
  creatine-contamination.html`, `huel-black-edition-lead-content.html`,
  `lead-poisoning-protein-powder-symptoms.html`, `momentous-protein-
  safety-analysis.html`, `nsf-certified-creatine-athletes-guide.html`.
  While adding schema to the Momentous page, found and fixed one more
  false "below detection" claim about Momentous buried in an FAQ answer
  (real figure: 30% of CR's level of concern).
- **4 genuine monetization gaps fixed** of the original 6 flagged
  zero-affiliate-link pages: `huel-black-edition-lead-content.html`,
  `lead-poisoning-protein-powder-symptoms.html`, `momentous-protein-
  safety-analysis.html`, `protein-pancakes-lead-free-safe-protein-powder-
  2025.html` — all repeatedly recommended specific safe products (OWYN,
  ON Gold Standard, Body Fortress) with zero links to them, including one
  page whose affiliate disclosure claimed links existed that didn't. Added
  real Amazon links using the same ASINs already verified elsewhere on the
  site. The other 2 (`blog.html`, `beyond-lead-heavy-metals-protein-
  powders.html`) are correctly unmonetized — an index page and a redirect
  stub, respectively.
- **Transparent Labs Mass Gainer's real rank (#6) had been written as
  #3** in 5 places on its own dedicated article
  (`transparent-labs-whey-protein-lead-testing-safety-2026.html`) — found
  during the post-fix re-audit, not the original Step 1 pass. #3 is
  actually Momentous Whey Isolate (30%); Transparent Labs is 87%.
- **Step 6 housekeeping:** bumped `dateModified` (JSON-LD) and visible
  "Last Updated" text on all 29 changed pages, bumped `sitemap.xml`
  `lastmod` for the same 29 URLs, submitted all 29 to IndexNow (HTTP 200,
  accepted).

**Not shipped / deferred:**

- **Vague `<0.5µg` precision** (OWYN, Momentous, Truvani, ON Gold
  Standard in a handful of pages) — not incorrect, just imprecise (every
  instance checked is genuinely under 0.5µg). Lower priority than the
  fabrication-class bugs above; left for a future "safe wins" pass.
- Several sitewide grep hits on `cpl-repair.py`'s "% over" and "arsenic"
  rules were not individually re-verified this run — they weren't part of
  the approved 15, and `cpl-repair.py --apply` was never run (see below).

**Tooling fixes made mid-run (not site content, but load-bearing for every
future run):**

1. **`cpl-repair.py`'s rule 5 (Dymatize ISO 100 → Super Mass Gainer) is
   now stale and unsafe to `--apply`.** Its regex matches the literal
   product name with no context check. The site has since been hand-
   corrected (`dymatize-iso-100-safety-analysis.html` and others now
   correctly explain ISO 100 was never CR-tested) — re-running this rule
   would rewrite dozens of already-accurate sentences into false ones.
   Verified by grep: every live "Dymatize ISO 100" mention sitewide is
   already correct. Documented as Standing Rule 8 in `CPL-AUDIT-LOOP.md`.
   Did not run `cpl-repair.py --apply` at all this run as a result —
   every fix above was hand-applied with full context instead.
2. **`cpl-audit.py`'s schema checker had three false-positive bugs**,
   fixed in place (not just worked around):
   - It only read the top-level `@type` of each JSON-LD block, so any
     page using a `@graph` array (common on this site) was always
     flagged as missing FAQPage/Article schema even when it had both.
   - Its "is this a blog page" check for the Article-schema rule was
     `"blog" in f`, a substring match that also caught `blog.html` (the
     index page, not an article).
   - It didn't recognize `NewsArticle` (a valid Article subtype) as
     satisfying the Article-schema check.
   Combined, these inflated the real schema backlog from **8 genuine
   gaps to a reported 29** (13 FAQPage + 16 Article). After the fix, the
   Article-schema list dropped to zero real gaps and FAQPage dropped to 8
   — which is what actually got shipped. Re-run `cpl-audit.py --only
   schema` on any future run should show these lower, correct counts.

**New standing rules added to `CPL-AUDIT-LOOP.md`:**
- Rule 4 corrected: verify a "different SKU" claim against real CR
  testing data, not just real product existence, before treating a
  same-brand numeric split as legitimate.
- Rule 8 (new): don't `--apply` `cpl-repair.py`'s Dymatize ISO 100 rule;
  it's stale as of 2026-08-10.

---

## 2026-08-09 — Loop bootstrapped; mechanical audit surfaces 43 open items

**Context:** Google's December 2025 core update collapsed CPL's traffic from
~3k clicks/month (Dec 2025) to ~10/day. Diagnosis (via live web search,
matching the exact date range of the traffic cliff) pointed at the core
update itself, not an indexing or crawl problem. Separately, and the bigger
finding: a prior attempt to merge Consumer Reports' two separate testing
rounds (Oct 2025, 23 products; Jan 2026, 5 products) into one fabricated
"#1–28" ranking had corrupted numbers across the site — wrong products
attributed to real percentages, fabricated ranks, inverted "% over" vs "% of"
language, and "Correction" boxes that admitted an error while leaving it live
elsewhere on the same page.

**What happened before this entry (multi-session, not itemized here in
full):** hand-audited ~49 blog files against CR's two real source articles,
fixed the pattern above across roughly 30 files, removed all "Correction"
boxes per site-owner instruction (state the fact plainly instead), fixed the
Consumer Reports vs. Clean Label Project misattributions, bumped
`dateModified`/sitemap `lastmod` for every touched page, and pushed IndexNow
after each batch.

**This entry:** built the actual loop infrastructure (`CPL-AUDIT-LOOP.md`,
this file, `.claude/commands/cpl-audit.md`) so future runs don't re-derive
the ground truth from scratch. In the process, discovered this repo already
had a mature toolchain from an earlier round of work that wasn't referenced
in the hand-audit above: `cpl-data.json` (the canonical CR dataset),
`cpl-audit.py` (mechanical conflict/schema/link checker), `cpl-repair.py`
and `cpl-fix-data.py` (safe auto-fixers for unambiguous number swaps).
Running `cpl-audit.py` cold confirmed the hand-audit's conclusions — **zero
conflicts** with `cpl-data.json` across everything fixed so far — and
surfaced additional items the hand-audit's file list didn't cover:

- **43 total items** across data conflicts, rank conflicts, invalid JSON-LD,
  missing FAQPage/Article schema, untagged Amazon links, and unbalanced tags.
- Confirmed real bug, not yet fixed: `optimum-nutrition-gold-standard-whey-
  lead-testing-results-2025.html` itself still says "56% of CR's level of
  concern (<0.1 µg/serving)" — self-contradictory; ON Gold Standard is not
  "below detection" (only MuscleTech 100% Mass Gainer is), the real derived
  figure is 0.28 µg.
- One invalid JSON-LD block: `muscletech-protein-powder-ranking-analysis.
  html` (parse error at line 6, silently dropping schema from Google/Bing).
- Several flagged "conflicts" are legitimate different-product splits (Vega
  One vs. Vega Premium Sport vs. Vega Protein & Greens; Garden of Life Whey
  vs. Sport Organic Plant) — not bugs, don't touch.
- 16 blog pages missing `Article` schema, 13 pages with a visible FAQ but no
  `FAQPage` schema — pure upside, no risk, good candidate for a future
  "safe wins" batch.
- 6 untagged/dead Amazon links, all on `ebt-protein-powder-complete-guide-
  2025.html` — earning $0 on paid traffic.

**Not shipped this entry** — these are logged as the loop's first real
backlog, not fixed ad hoc tonight. Next run should triage the 43 items
through Steps 1–4 of `CPL-AUDIT-LOOP.md` and bring a proposal.

---
