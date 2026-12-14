/* =========================================================================
   CLEAN PROTEIN LIST — SHARED BRAND DATASET  (single source of truth)
   -------------------------------------------------------------------------
   Loaded by brand-database.html (brand-finder.html now redirects there).
   After editing, run: node scripts/brand_db_prerender.js
   Update brands in ONE place here.

   Paths are relative to the site ROOT (brand-finder.html & brand-database.html
   both live at root), so article links use the "blog/..." prefix.

   Field reference:
     name    display name — name the tested product/flavor, not just the brand
     type    Whey | Plant | RTD | Collagen | Meal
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
     CLP Purity Award (no figure)   → safe,    —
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
    { name:'Momentous Whey Protein Isolate', type:'Whey', rating:'safe', lead:'Low', price:2.50, cert:'CR Oct 2025: 30% of CR\'s level of concern (Vanilla) · NSF Certified for Sport (Essential Grass-Fed Whey)', url:'blog/momentous-protein-safety-analysis.html', kw:'momentous grass fed whey' },
    { name:'BSN Syntha-6', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Oct 2025: 46% of CR\'s level of concern (Vanilla Ice Cream) · Better for daily', url:'blog/bsn-syntha-6-safety-analysis.html', kw:'syntha 6' },
    { name:'Clean Simple Eats Protein Powder', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 42% of CR\'s level of concern (Chocolate Brownie Batter) · lowest of the 5 in that round', url:'blog/consumer-reports-new-protein-powder-tests-january-2026.html', kw:'cse simple eats' },
    { name:'Premier Protein Powder', type:'Whey', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 77% of CR\'s level of concern (Chocolate Milkshake) · CLP Clean Sixteen: Vanilla Milkshake · powder only', url:'blog/premier-protein-lead-testing.html', kw:'premier protein powder 100% whey costco' },
    { name:'Truvani Plant Protein', type:'Plant', rating:'safe', lead:'Low', price:null, cert:'CR Jan 2026: 93% of CR\'s level of concern (Chocolate) · Better for daily', url:'blog/truvani-protein-lead-testing-results-2026.html', kw:'truvani vani plant powder' },

    // ---- SAFE — Clean Label Project (not CR-tested) ----
    { name:'Dymatize ISO100 (Gourmet Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:1.09, cert:'Not CR-tested · CLP Clean Sixteen: non-detect lead, cadmium, mercury, arsenic (Gourmet Vanilla only) · Informed Choice', url:'blog/dymatize-iso-100-safety-analysis.html', kw:'dymatize iso100 iso 100 isolate' },
    { name:'Body Fortress Super Advanced Whey (Vanilla)', type:'Whey', rating:'safe', lead:'Non-detect', price:0.67, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Vanilla only)', url:'blog/body-fortress-protein-powder-lead-testing-budget-clean-2025.html', kw:'body fortress budget walmart' },
    { name:'Isopure Zero Carb (Unflavored)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Unflavored only)', url:'blog/isopure-protein-powder-lead-testing-safety-2025.html', kw:'isopure zero carb isolate' },
    { name:'RYSE Loaded Protein (Jet-Puffed Marshmallow)', type:'Whey', rating:'safe', lead:'Non-detect', price:null, cert:'Not CR-tested · CLP Clean Sixteen: non-detect (Jet-Puffed Marshmallow only)', url:'blog/ryse-protein-powder-lead-testing-2025.html', kw:'ryse loaded skippy' },
    { name:'Vital Proteins Collagen Peptides (Unflavored)', type:'Collagen', rating:'safe', lead:'Non-detect', price:null, cert:'Collagen, not a complete protein · CLP Clean Sixteen: non-detect (Unflavored only)', url:'blog/lead-free-protein-brands-ranked-2025.html', kw:'vital proteins collagen' },
    { name:'Levels Grass-Fed Whey', type:'Whey', rating:'safe', lead:'—', price:0.75, cert:'Not CR-tested · CLP Purity Award (no lead figure published)', url:'blog/levels-protein-powder-lead-testing-safety-2026.html', kw:'levels grass fed' },

    // ---- CAUTION — CR "Okay occasionally" ----
    { name:'Jocko Fuel Mölk Protein Shake (RTD, Chocolate)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 199% of CR\'s level of concern · Okay occasionally · class actions filed 2026', url:'blog/jocko-protein-lawsuit-lead-contamination-2026.html', kw:'jocko molk clean fuel' },
    { name:'Vega Premium Sport Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 185% of CR\'s level of concern (Chocolate) · Okay occasionally · also high cadmium', url:'blog/owyn-vs-vega-orgain-garden-of-life-safe-plant-protein-2025.html', kw:'vega sport protein recovery' },
    { name:'Quest Protein Shake (RTD)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 161% of CR\'s level of concern (Chocolate) · Okay occasionally · Prop 65 notice + class action', url:'blog/quest-protein-shake-lawsuit-lead-prop65-2026.html', kw:'quest milkshake rtd' },
    { name:'Orgain Organic Plant-Based Protein', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 143% of CR\'s level of concern (Vanilla Bean) · Okay occasionally · class actions filed 2026', url:'blog/costco-orgain-protein-powder-lawsuit-heavy-metals-2026.html', kw:'orgain organic costco' },
    { name:'Ensure Plant-Based Protein Shake', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 132% of CR\'s level of concern (Chocolate) · Okay occasionally', url:'blog/ensure-protein-shakes-safety-lead-testing-2025.html', kw:'ensure plant based vegan' },
    { name:'Muscle Milk Pro Advanced Nutrition Shake (RTD)', type:'RTD', rating:'caution', lead:'Moderate', price:null, cert:'CR Oct 2025: 128% of CR\'s level of concern (Chocolate) · Okay occasionally', url:'blog/muscle-milk-lead-testing-safety-analysis-2025.html', kw:'musclemilk' },
    { name:'Ritual Essential Protein Daily Shake', type:'Plant', rating:'caution', lead:'Moderate', price:null, cert:'CR Jan 2026: 107% of CR\'s level of concern (Chocolate) · Okay occasionally · Prop 65 notice 2026', url:'blog/consumer-reports-new-protein-powder-tests-january-2026.html', kw:'ritual daily shake' },

    // ---- AVOID — CR "Limit to once a week" / "Avoid" ----
    { name:'Naked Nutrition Vegan Mass Gainer', type:'Plant', rating:'avoid', lead:'Very high', price:null, cert:'CR Oct 2025: 1,572% of CR\'s level of concern (Vanilla) · Avoid · highest of 23', url:'blog/naked-nutrition-vegan-mass-gainer-lead.html', kw:'naked gainer' },
    { name:'Huel Black Edition', type:'Plant', rating:'avoid', lead:'Very high', price:null, cert:'CR Oct 2025: 1,288% of CR\'s level of concern (Chocolate) · Avoid · also high cadmium', url:'blog/huel-black-edition-lead-content.html', kw:'huel meal replacement' },
    { name:'Garden of Life Sport Organic Plant-Based Protein', type:'Plant', rating:'avoid', lead:'High', price:null, cert:'CR Oct 2025: 564% of CR\'s level of concern (Vanilla) · Limit to once a week · class action filed', url:'blog/garden-of-life-lawsuit-lead-contamination-class-action-2025.html', kw:'gol garden of life organic' },

    // ---- HAS PAGE, no CR or Clean Sixteen result ----
    { name:'Premier Protein Shakes (RTD)', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Never tested by CR or CLP — powder results don\'t apply', url:'blog/premier-protein-lead-testing.html', kw:'premier protein shake costco' },
    { name:'Fairlife Core Power', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Not tested by CR or CLP', url:'blog/fairlife-protein-shakes-safety-lead-testing-2025.html', kw:'core power elite' },
    { name:'Ensure (other formulas)', type:'RTD', rating:'untested', lead:'Not yet tested', price:null, cert:'Only the Plant-Based shake was CR-tested', url:'blog/ensure-protein-shakes-safety-lead-testing-2025.html', kw:'ensure max protein medical' },
    { name:'Transparent Labs Whey Isolate', type:'Whey', rating:'untested', lead:'—', price:1.80, cert:'CLP tested, not on Clean Sixteen (no figure published) · Informed Choice + NSF Certified for Sport (banned substances) · brand publishes COAs', url:'blog/transparent-labs-whey-protein-lead-testing-safety-2026.html', kw:'transparent labs grass fed isolate' },
    { name:'NOW Sports Whey Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.15, cert:'Not tested by CR or CLP · Informed Sport (banned substances)', url:'blog/now-sports-whey-protein-lead-testing-safety-2026.html', kw:'now foods sports isolate' },
    { name:'MyProtein Impact Whey Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.10, cert:'Not tested by CR or CLP · Informed Choice (banned substances) · 2020 Prop 65 settlement (lead/cadmium)', url:'blog/myprotein-impact-whey-lead-testing-safety-2026.html', kw:'my protein impact isolate' },
    { name:'Nutricost Whey', type:'Whey', rating:'untested', lead:'Not yet tested', price:1.40, cert:'Not tested by CR or CLP', url:'blog/nutricost-whey-protein-lead-testing-safety-2026.html', kw:'nutricost whey isolate' },
    { name:'Sunwarrior', type:'Plant', rating:'untested', lead:'—', price:null, cert:'CLP tested (Warrior Blend Vanilla), not on Clean Sixteen · no published figure', url:'blog/sunwarrior-protein-powder-lead-testing-safety-2026.html', kw:'sun warrior warrior blend classic' },
    { name:'Thorne Whey Protein Isolate', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'NSF Certified for Sport (banned substances) · no CR or CLP lead result', url:'blog/thorne-whey-protein-isolate-nsf-certified-safety-2026.html', kw:'thorne' },
    { name:'Ascent Native Fuel', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested (Chocolate), not on Clean Sixteen · no published figure', url:'blog/ascent-protein-powder-lead-testing-safety-2025.html', kw:'native fuel' },
    { name:'Six Star Pro Nutrition', type:'Whey', rating:'untested', lead:'—', price:null, cert:'CLP tested 3 products, none on Clean Sixteen · no published figure', url:'blog/six-star-protein-powder-lead-testing-safety-2025.html', kw:'six star' },
    { name:'Ghost Protein', type:'Whey', rating:'untested', lead:'—', price:null, cert:'Not tested by CR · CLP tested Ghost Vegan only', url:'blog/ghost-protein-powder-lead-testing-2025.html', kw:'oreo chips ahoy' },
    { name:'Nurri Ultra-Filtered', type:'RTD', rating:'untested', lead:'—', price:null, cert:'Analysis available', url:'blog/nurri-protein-shake-lead-testing-safety-2026.html', kw:'viral milkshake' },
    { name:'Boost', type:'RTD', rating:'untested', lead:'—', price:null, cert:'Analysis available', url:'blog/boost-protein-shakes-safety-lead-testing-2025.html', kw:'boost nestle' },
    { name:'Kirkland Signature', type:'Whey', rating:'untested', lead:'—', price:null, cert:'See Kirkland vs Elevation', url:'blog/kirkland-vs-elevation-protein-lead-testing.html', kw:'costco' },
    { name:'Elevation (Aldi)', type:'Whey', rating:'untested', lead:'—', price:null, cert:'See Kirkland vs Elevation', url:'blog/kirkland-vs-elevation-protein-lead-testing.html', kw:'aldi' },

    // ---- NOT YET TESTED — high demand from finder data (→ alternative) ----
    { name:'Designer Whey', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'designer' },
    { name:"Tera's Whey", type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'teras tera' },
    { name:'Legion Whey+', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'legion' },
    { name:'Promix', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'promix grass fed' },
    { name:'Pure Protein', type:'Whey', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_WHEY, kw:'pure protein' },
    { name:'FlavCity', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'flavcity bobby' },
    { name:"Ka'Chava", type:'Meal', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'kachava meal' },
    { name:'Just Ingredients', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'just ingredients' },
    { name:'EarthChimp', type:'Plant', rating:'untested', lead:'Not yet tested', price:null, cert:'', url:null, alt:ALT_PLANT, kw:'earth chimp' }
  ];
})();
