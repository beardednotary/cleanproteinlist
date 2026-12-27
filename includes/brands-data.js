/* =========================================================================
   CLEAN PROTEIN LIST — SHARED BRAND DATASET  (single source of truth)
   -------------------------------------------------------------------------
   Loaded by brand-database.html (brand-finder.html now redirects there).
   After editing, run: node scripts/brand_db_prerender.js
   Every product must match one brand in CPL_BRAND_ALIASES (bottom of file).
   All 28 CR products and all 16 CLP Clean Sixteen products must be listed: the
   "no result" message on brand-database.html says a missing brand is on neither.
   Update brands in ONE place here.

   Paths are relative to the site ROOT (brand-finder.html & brand-database.html
   both live at root), so article links use the "blog/..." prefix.

   Field reference:
     name    display name — name the tested product/flavor, not just the brand
     type    Whey | Plant | RTD | Collagen | Meal | Beef
     rating  safe | caution | avoid | untested
     lead    Non-detect | Low | Moderate | High | Very high | — | Not yet tested
     price   per-serving number (approx) or null
     cert    short status/certification note (or '')
     url     article path, or null when there's no page yet
     alt     {name,url} shown when url is null (the "try this instead" pick)
     kw      extra search keywords

   Sources: Consumer Reports figures come from cpl-data.json (canonical).
   CR figures are "% of CR's level of concern" (0.5 µg/day) — never "% over"
   and never a Prop 65 multiple. Clean Label Project (CLP) Clean Sixteen
   results are non-detect for lead/cadmium/mercury/arsenic for ONE listed
   flavor only (CLP one-sheet, 06/11/25). CLP's Purity Award is a separate
   certification. Informed Sport/Choice and NSF Certified for Sport test for
   banned substances — they are not a lead result.

   Rating / lead-band mapping:
     CR "Better for daily"          → safe,    Low (Non-detect only if CR said "lead not detected")
     CR "Okay occasionally"         → caution, Moderate
     CR "Limit to once a week"      → avoid,   High
     CR "Avoid"                     → avoid,   Very high
     CLP Clean Sixteen (not CR)     → safe,    Non-detect — listed flavor named in `name`
     CLP Purity Award (no figure)   → untested, —
     CLP tested, not on the 16, no published figure → untested, —
     No CR or CLP lead data         → untested, Not yet tested
   ========================================================================= */

window.CPL_BRANDS_META = {
  ratings: {
    safe:     { sym: '✅', label: 'Safe',           rank: 1 },
    caution:  { sym: '⚠️', label: 'Caution',        rank: 2 },
    avoid:    { sym: '❌', label: 'Avoid',          rank: 3 },
    untested: { sym: '❓', label: 'Not yet tested', rank: 4 }
  },
  leadRank:  { 'Non-detect':1,'Low':2,'Moderate':3,'High':4,'Very high':5,'—':6,'Not yet tested':7 },
  leadClass: { 'Non-detect':'lb-nd','Low':'lb-low','Moderate':'lb-mod','High':'lb-high','Very high':'lb-vhigh','—':'lb-none','Not yet tested':'lb-none' },
  // Not CR-tested; CLP Clean Sixteen lists Gourmet Vanilla only (non-detect, CLP one-sheet)
  altWhey:  { name: 'Dymatize ISO100 (Gourmet Vanilla)',  url: 'blog/dymatize-iso-100-safety-analysis.html' },
  // CR Jan 2026: Chocolate, 93% of CR's level of concern, "Better for daily"
  altPlant: { name: 'Truvani Plant Protein (Chocolate)', url: 'blog/truvani-protein-lead-testing-results-2026.html' },
  // CR Oct 2025: Chocolate RTD, 88% of CR's level of concern, "Better for daily"
  // (distinct product line from OWYN powders — never transfer results between them)
  altRTD:   { name: 'OWYN Pro Elite RTD (Chocolate)',  url: 'blog/owyn-pro-elite-protein-powder-safety-only-safe-plant-protein-2025.html' }
};

(function () {
  var ALT_WHEY  = window.CPL_BRANDS_META.altWhey;
  var ALT_PLANT = window.CPL_BRANDS_META.altPlant;

  window.CPL_BRANDS = [
    // ---- SAFE — CR "Better for daily" ----
    { name:'MuscleTech 100% Mass Gainer', type:'Whey', rating:'safe', lead:'Non-detect', price:0.94, cert:'CR Oct 2025: lead not detected (Vanilla Milkshake) · the only non-detect of 23', url:'blog/muscletech-mass-gainer-safety.html', kw:'mass gainer muscle tech' },
    { name:'Optimum Nutrition Gold Standard 100% Whey (powder)', type:'Whey', rating:'safe', lead:'Low', price:0.75, cert:'CR Oct 2025: 56% of CR\'s level of concern (Chocolate) · CLP Clean Sixteen: Vanilla Ice Cream · NSF Certified for Sport', url:'blog/optimum-nutrition-gold-standard-whey-lead-testing-results-2025.html', kw:'on optimum gold standard' },
    { name:'OWYN Pro Elite (RTD)', type:'RTD', rating:'safe', lead:'Low', price:1.33, cert:'CR Oct 2025: 88% of CR\'s level of concern (Chocolate) · Better for daily · lowest plant-based product tested', url:'blog/owyn-pro-elite-protein-powder-safety-only-safe-plant-protein-2025.html', kw:'owyn vegan pea plant rtd shake' },
    { name:'Momentous Whey Protein Isolate (discontinued version)', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Oct 2025: 30% of CR\'s level of concern (Vanilla) · discontinued, per Momentous · the current version is listed separately', url:'blog/momentous-protein-safety-analysis.html', kw:'momentous grass fed whey old' },
    { name:'BSN Syntha-6', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Oct 2025: 46% of CR\'s level of concern (Vanilla Ice Cream) · Better for daily', url:'blog/bsn-syntha-6-safety-analysis.html', kw:'syntha 6' },
    { name:'Clean Simple Eats Protein Powder', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 42% of CR\'s level of concern (Chocolate Brownie Batter) · lowest of the 5 in that round', url:'blog/consumer-reports-new-protein-powder-tests-january-2026.html', kw:'cse simple eats' },
    { name:'Premier Protein Powder', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 77% of CR\'s level of concern (Chocolate Milkshake) · CLP Clean Sixteen: Vanilla Milkshake · powder only', url:'blog/premier-protein-lead-testing.html', kw:'premier protein powder 100% whey costco' },
    { name:'Truvani Plant Protein', type:'Plant', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 93% of CR\'s level of concern (Chocolate) · Better for daily', url:'blog/truvani-protein-lead-testing-results-2026.html', kw:'truvani vani plant powder' },
    { name:'Dymatize Super Mass Gainer', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Oct 2025: 25% of CR\'s level of concern (Gourmet Vanilla) · Better for daily', url:'blog/safest-mass-gainer-lead-tested-ranked-2026.html', kw:'dymatize mass gainer' },
    { name:'Transparent Labs Mass Gainer', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Oct 2025: 87% of CR\'s level of concern (Sweet Vanilla) · Better for daily', url:'blog/safest-mass-gainer-lead-tested-ranked-2026.html', kw:'transparent labs gainer' },
    { name:'Equate Whey Protein Powder', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 55% of CR\'s level of concern (Rich Chocolate) · Better for daily', url:'blog/consumer-reports-new-protein-powder-tests-january-2026.html', kw:'equate walmart store brand' },

    // ---- SAFE — Clean Label Project (not CR-tested) ----
    { name:'Dymatize ISO100 (Gourmet Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:1.09, cert:'Not CR-tested · CLP Clean Sixteen: non-detect lead, cadmium, mercury, arsenic (Gourmet Vanilla only) · Informed Choice', url:'blog/dymatize-iso-100-safety-analysis.html', kw:'dymatize iso100 iso 100 isolate' },
    { name:'Body Fortress Super Advanced Whey (Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:0.67, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Vanilla only)', url:'blog/body-fortress-protein-powder-lead-testing-budget-clean-2025.html', kw:'body fortress budget' },
    { name:'Isopure Zero Carb (Unflavored)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Unflavored only)', url:'blog/isopure-protein-powder-lead-testing-safety-2025.html', kw:'isopure zero carb isolate' },
    { name:'RYSE Loaded Protein (Jet-Puffed Marshmallow)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Jet-Puffed Marshmallow only)', url:'blog/ryse-protein-powder-lead-testing-2025.html', kw:'ryse loaded skippy' },
    { name:'Vital Proteins Collagen Peptides (Unflavored)', type:'Collagen', rating:'safe', lead:'Non-detect', price:null, cert:'Collagen, not a complete protein · CLP Clean Sixteen: non-detect (Unflavored only)', url:'blog/lead-free-protein-brands-ranked-2025.html', kw:'vital proteins collagen' },
    { name:'BulkSupplements Whey Protein Isolate', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (this product only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'bulk supplements bulksupplements' },
    { name:'Cellucor Whey Sport (Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Vanilla only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'cellucor c4 whey protein' },
    { name:'Garden of Life Certified Grass Fed Whey (Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Vanilla only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'gol garden of life grass fed whey' },
    { name:'GNC Pro Performance 100% Whey (Banana Cream)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Banana Cream only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'gnc pro performance' },
    { name:'Nutrabox 100% Whey (Mango)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Mango only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'nutrabox' },
    { name:'Puori PW1 (Bourbon Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Bourbon Vanilla only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'puori pw1 whey' },
    { name:'Ritual Essential Protein Pregnancy & Postpartum', type:'Plant', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (this product only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'ritual pregnancy postpartum prenatal' },
    { name:'Wellbeing Nutrition Whey Protein Isolate (Unflavored)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Unflavored only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'wellbeing nutrition' },
    { name:'Wicked Protein Clear Whey Isolate (Cherry Limeade)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Cherry Limeade only)', url:'blog/heavy-metals-protein-shakes-brands-2025-report.html', kw:'wicked clear whey' },

    // ---- CAUTION — CR "Okay occasionally" ----
    { name:'Jocko Fuel Mölk Protein Shake (RTD, Chocolate)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 199% of CR\'s level of concern · Okay occasionally · class actions filed 2026', url:'blog/jocko-protein-lawsuit-lead-contamination-2026.html', kw:'jocko molk clean fuel' },
    { name:'Vega Premium Sport Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 185% of CR\'s level of concern (Chocolate) · Okay occasionally · also high cadmium', url:'blog/owyn-vs-vega-orgain-garden-of-life-safe-plant-protein-2025.html', kw:'vega sport protein recovery' },
    { name:'Quest Protein Shake (RTD)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 161% of CR\'s level of concern (Chocolate) · Okay occasionally · Prop 65 notice + class action', url:'blog/quest-protein-shake-lawsuit-lead-prop65-2026.html', kw:'quest milkshake rtd' },
    { name:'Orgain Organic Plant-Based Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 143% of CR\'s level of concern (Vanilla Bean) · Okay occasionally · class actions filed 2026', url:'blog/costco-orgain-protein-powder-lawsuit-heavy-metals-2026.html', kw:'orgain organic costco' },
    { name:'Ensure Plant-Based Protein Shake', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 132% of CR\'s level of concern (Chocolate) · Okay occasionally', url:'blog/ensure-protein-shakes-safety-lead-testing-2025.html', kw:'ensure plant based vegan' },
    { name:'Muscle Milk Pro Advanced Nutrition Shake (RTD)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 128% of CR\'s level of concern (Chocolate) · Okay occasionally', url:'blog/muscle-milk-lead-testing-safety-analysis-2025.html', kw:'musclemilk' },
    { name:'Ritual Essential Protein Daily Shake', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Jan 2026: 107% of CR\'s level of concern (Chocolate) · Okay occasionally · Prop 65 notice 2026', url:'blog/consumer-reports-new-protein-powder-tests-january-2026.html', kw:'ritual daily shake' },
    { name:'MuscleMeds Carnivor Mass', type:'Beef', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 247% of CR\'s level of concern (Chocolate Peanut Butter) · Okay occasionally', url:'blog/safest-mass-gainer-lead-tested-ranked-2026.html', kw:'musclemeds muscle meds carnivor beef mass gainer' },
    { name:'Optimum Nutrition Serious Mass', type:'Whey', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 0.61 µg lead per serving, above CR\'s 0.5 µg level of concern (Vanilla) · Okay occasionally · inorganic arsenic at 202%', url:'blog/safest-mass-gainer-lead-tested-ranked-2026.html', kw:'on optimum serious mass gainer' },
    { name:'Optimum Nutrition Gold Standard Protein Shake (RTD)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 150% of CR\'s level of concern (Chocolate) · Okay occasionally · the powder is a different result', url:'blog/lead-in-protein-powder-list.html', kw:'on optimum gold standard shake rtd' },
    { name:'Equip Foods Prime Protein', type:'Beef', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 144% of CR\'s level of concern (Chocolate) · Okay occasionally', url:'blog/lead-in-protein-powder-list.html', kw:'equip prime beef protein' },
    { name:'PlantFusion Complete Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 140% of CR\'s level of concern (Creamy Vanilla Bean) · Okay occasionally', url:'blog/lead-in-protein-powder-list.html', kw:'plantfusion plant fusion' },
    { name:'KOS Organic Superfood Plant Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 112% of CR\'s level of concern (Vanilla) · Okay occasionally', url:'blog/lead-in-protein-powder-list.html', kw:'kos organic plant protein' },

    // ---- AVOID — CR "Limit to once a week" / "Avoid" ----
    { name:'Naked Nutrition Vegan Mass Gainer', type:'Plant', rating:'avoid', lead:'Very high', price:null, cert:'CR Oct 2025: 1,572% of CR\'s level of concern (Vanilla) · Avoid · highest of 23', url:'blog/naked-nutrition-vegan-mass-gainer-lead.html', kw:'naked gainer' },
    { name:'Huel Black Edition', type:'Plant', rating:'avoid', lead:'Very high', price:null, cert:'CR Oct 2025: 1,288% of CR\'s level of concern (Chocolate) · Avoid · also high cadmium', url:'blog/huel-black-edition-lead-content.html', kw:'huel meal replacement' },
    { name:'Garden of Life Sport Organic Plant-Based Protein', type:'Plant', rating:'avoid', lead:'High', price:null, cert:'CR Oct 2025: 564% of CR\'s level of concern (Vanilla) · Limit to once a week · class action filed', url:'blog/garden-of-life-lawsuit-lead-contamination-class-action-2025.html', kw:'gol garden of life organic' },
    { name:'Momentous 100% Plant Protein', type:'Plant', rating:'avoid', lead:'High', price:null, cert:'CR Oct 2025: 476% of CR\'s level of concern (Chocolate) · Limit to once a week · discontinued, per Momentous', url:'blog/lead-in-protein-powder-list.html', kw:'momentous plant vegan' },

    // ---- HAS PAGE, no CR or Clean Sixteen result ----
    { name:'Levels Grass-Fed Whey', type:'Whey', rating:'untested', lead:'—', price:0.75, cert:'Not CR-tested · CLP Purity Award (certificate issued May 2026) · no lead figure published', url:'blog/levels-protein-powder-lead-testing-safety-2026.html', kw:'levels grass fed' },
    { name:'Premier Protein Shakes (RTD)', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Never tested by CR or CLP — powder results don\'t apply', url:'blog/premier-protein-lead-testing.html', kw:'premier protein shake costco' },
    { name:'Fairlife Core Power', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/fairlife-protein-shakes-safety-lead-testing-2025.html', kw:'core power elite' },
    { name:'Ensure (other formulas)', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Only the Plant-Based shake was CR-tested', url:'blog/ensure-protein-shakes-safety-lead-testing-2025.html', kw:'ensure max protein medical' },
    { name:'Momentous Whey Protein Isolate (current version)', type:'Whey', rating:'untested', lead:'—', price:2.80, cert:'Newer formula, not tested by CR · NSF Certified for Sport · company lab reports: under 0.5 µg of lead per scoop in 23 of 24 chocolate lots made in 2026, 0.94 µg in one', url:'blog/momentous-protein-safety-analysis.html', kw:'momentous essential grass fed whey new' },
    { name:'Transparent Labs Whey Isolate', type:'Whey', rating:'untested', lead:'—', price:1.80, cert:'CLP tested, not on Clean Sixteen (no figure published) · Informed Choice + NSF Certified for Sport (banned substances) · brand publishes COAs', url:'blog/transparent-labs-whey-protein-lead-testing-safety-2026.html', kw:'transparent labs grass fed isolate' },
    { name:'NOW Sports Whey Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.15, cert:'Not tested by CR or CLP · Informed Sport (banned substances)', url:'blog/now-sports-whey-protein-lead-testing-safety-2026.html', kw:'now foods sports isolate' },
    { name:'MyProtein Impact Whey Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.10, cert:'Not tested by CR or CLP · Informed Choice (banned substances) · 2020 Prop 65 settlement (lead/cadmium)', url:'blog/myprotein-impact-whey-lead-testing-safety-2026.html', kw:'my protein impact isolate' },
    { name:'Nutricost Whey', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.40, cert:'Not tested by CR or CLP', url:'blog/nutricost-whey-protein-lead-testing-safety-2026.html', kw:'nutricost whey isolate' },
    { name:'Sunwarrior', type:'Plant', rating:'untested', lead:'—', price:null, cert:'CLP tested (Warrior Blend Vanilla), not on Clean Sixteen · no published figure', url:'blog/sunwarrior-protein-powder-lead-testing-safety-2026.html', kw:'sun warrior warrior blend classic' },
    { name:'Thorne Whey Protein Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'NSF Certified for Sport (banned substances) · no CR or CLP lead result', url:'blog/thorne-whey-protein-isolate-nsf-certified-safety-2026.html', kw:'thorne' },
    { name:'Ascent Native Fuel', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested (Chocolate), not on Clean Sixteen · no published figure', url:'blog/ascent-protein-powder-lead-testing-safety-2025.html', kw:'native fuel' },
    { name:'Six Star Pro Nutrition', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested 3 products, none on Clean Sixteen · no published figure', url:'blog/six-star-protein-powder-lead-testing-safety-2025.html', kw:'six star' },
    { name:'Ghost Protein', type:'Whey', rating:'untested', lead:'—', price:null, cert:'Whey not tested by CR or CLP · CLP tested Ghost Vegan, not on Clean Sixteen', url:'blog/ghost-protein-powder-lead-testing-2025.html', kw:'oreo chips ahoy' },
    { name:'Nurri Ultra-Filtered', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/nurri-protein-shake-lead-testing-safety-2026.html', kw:'viral milkshake' },
    { name:'Boost', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/boost-protein-shakes-safety-lead-testing-2025.html', kw:'boost nestle' },
    { name:'Kirkland Signature', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/kirkland-vs-elevation-protein-lead-testing.html', kw:'costco' },
    { name:'Elevation (Aldi)', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/kirkland-vs-elevation-protein-lead-testing.html', kw:'aldi' },

    // ---- NOT YET TESTED — high demand from finder data (→ alternative) ----
    { name:'Designer Whey', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'designer' },
    { name:"Tera's Whey", type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'teras tera' },
    { name:'Legion Whey+', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested, not on Clean Sixteen · no published figure', url:null, alt:ALT_WHEY, kw:'legion' },
    { name:'Promix', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'promix grass fed' },
    { name:'Pure Protein', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested 100% Whey, not on Clean Sixteen · no published figure', url:null, alt:ALT_WHEY, kw:'pure protein' },
    { name:'FlavCity', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'flavcity bobby' },
    { name:"Ka'Chava", type:'Meal', rating:'untested', lead:'—', price:null, cert:'CLP tested, not on Clean Sixteen · no published figure', url:null, alt:ALT_PLANT, kw:'kachava meal' },
    { name:'Just Ingredients', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'just ingredients' },
    { name:'EarthChimp', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'earth chimp' }
  ];
})();

/* =========================================================================
   BRAND SEARCH — cplFindBrands(query) returns { rows, how }
     how 'match'   the query is in a product's name or keywords
     how 'brand'   the brand is known but that exact product isn't listed, so
                   rows are the brand's other products (e.g. "naked whey")
     how 'none'    nothing found
   Keys are the start of each product's `name`.
   ========================================================================= */
window.CPL_BRAND_ALIASES = {
  'Ascent': ['ascent'], 'BSN': ['bsn', 'syntha 6'], 'Body Fortress': ['body fortress'], 'Boost': ['boost'],
  'BulkSupplements': ['bulksupplements', 'bulk supplements'], 'Cellucor': ['cellucor'],
  'Clean Simple Eats': ['clean simple eats', 'cse'], 'Designer Whey': ['designer whey', 'designer protein'],
  'Dymatize': ['dymatize', 'iso100', 'iso 100'], 'EarthChimp': ['earthchimp', 'earth chimp'], 'Elevation': ['elevation', 'aldi'],
  'Ensure': ['ensure'], 'Equate': ['equate', 'walmart'], 'Equip': ['equip'], 'Fairlife': ['fairlife', 'core power'],
  'FlavCity': ['flavcity', 'flav city'], 'GNC': ['gnc'], 'Garden of Life': ['garden of life', 'gol'], 'Ghost': ['ghost'],
  'Huel': ['huel'], 'Isopure': ['isopure'], 'Jocko': ['jocko'], 'Just Ingredients': ['just ingredients'],
  "Ka'Chava": ['kachava'], 'KOS': ['kos'], 'Kirkland': ['kirkland', 'costco'], 'Legion': ['legion'], 'Levels': ['levels'],
  'Momentous': ['momentous'], 'Muscle Milk': ['muscle milk'], 'MuscleMeds': ['musclemeds', 'carnivor'], 'MuscleTech': ['muscletech', 'nitro tech'],
  'MyProtein': ['myprotein'], 'NOW Sports': ['now', 'now sports', 'now foods'], 'Naked Nutrition': ['naked', 'naked nutrition'],
  'Nurri': ['nurri'], 'Nutrabox': ['nutrabox'], 'Nutricost': ['nutricost'], 'OWYN': ['owyn'],
  'Optimum Nutrition': ['optimum nutrition', 'optimum', 'gold standard', 'on'], 'Orgain': ['orgain'],
  'PlantFusion': ['plantfusion'], 'Premier Protein': ['premier', 'premier protein'], 'Promix': ['promix'], 'Puori': ['puori'],
  'Pure Protein': ['pure protein'], 'Quest': ['quest'], 'RYSE': ['ryse'], 'Ritual': ['ritual'], 'Six Star': ['six star'],
  'Sunwarrior': ['sunwarrior'], "Tera's": ['teras'], 'Thorne': ['thorne'], 'Transparent Labs': ['transparent labs', 'transparent'],
  'Truvani': ['truvani'], 'Vega': ['vega'], 'Vital Proteins': ['vital proteins'], 'Wellbeing': ['wellbeing nutrition', 'wellbeing'],
  'Wicked': ['wicked protein', 'wicked']
};

window.cplFindBrands = (function () {
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['\u2018\u2019`.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function squash(s) { return s.replace(/ /g, ''); }
  // True when a and b differ by at most one typo (add, drop, change or swap a letter)
  function oneTypo(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0; while (i < a.length && a[i] === b[i]) i++;
    if (a.length === b.length) {
      return a.slice(i + 1) === b.slice(i + 1) ||
        (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    }
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  }
  function hasAlias(words, alias) {
    var target = squash(alias);
    for (var i = 0; i < words.length; i++) {
      if (i > 0 && target.length < 4) break;             // short names only count at the start
      for (var n = 1; n <= 3 && i + n <= words.length; n++) {
        var chunk = words.slice(i, i + n).join('');
        if (chunk === target) return true;
        if (i === 0 && target.length >= 5 && oneTypo(chunk, target)) return true;
      }
    }
    return false;
  }
  return function (query) {
    var q = norm(query), all = window.CPL_BRANDS;
    if (!q) return { rows: all.slice(), how: 'match' };
    var direct = all.filter(function (b) {
      var hay = norm(b.name + ' ' + (b.kw || '') + ' ' + b.type);
      return (' ' + hay).indexOf(' ' + q) !== -1 ||
        (squash(q).length >= 5 && squash(norm(b.name)).indexOf(squash(q)) === 0);
    });
    if (direct.length) return { rows: direct, how: 'match' };
    var words = q.split(' '), aliases = window.CPL_BRAND_ALIASES;
    var keys = Object.keys(aliases).filter(function (k) {
      return aliases[k].some(function (a) { return hasAlias(words, a); });
    });
    var rows = all.filter(function (b) { return keys.some(function (k) { return b.name.indexOf(k) === 0; }); });
    return { rows: rows, how: rows.length ? 'brand' : 'none' };
  };
})();
