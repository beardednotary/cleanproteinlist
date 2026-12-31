# Video 1 slides — Claude Design

**How to use:** paste everything inside the big code block below into Claude Design as one prompt. It asks for a 27-slide 16:9 deck and a separate thumbnail. If the deck comes back too busy, regenerate a slide on its own using its block.

**Syncing:** each slide lists the narration file it goes with (VO-01 to VO-10, from `01-premier-narration-elevenlabs.md`) and the spoken words it should appear on. Cut on those words in your editor. Each slide stays up until the next one's cue.

**Swap-ins (optional):** slides 1, 17 and 24 stand in for B-roll from the original script (the fridge case, a bottle, a doctor's office). Use stock footage there instead if you have it.

**Real product photos:** the prompt asks for generic bottle and tub illustrations, not brand packaging. To show real Premier products, drop your own photos in afterward.

**Source slides** (6, 7, 11, 14) are clean "source cards" that quote the publication and date. They replace screenshots, which avoids showing paywalled CR pages and stays readable on a phone.

**Check before export:** slide 16's "as of" date. Set it to the day you check the AG database.

---

```
Create a 16:9 slide deck (1920×1080) for a faceless YouTube explainer video titled "Is Premier Protein Safe? What the Lead Tests Actually Say." The slides are shown full-screen behind a voiceover, so they must be readable on a phone in under 3 seconds.

STYLE
- Background: warm cream #f8f5ef. Text: near-black #1a1a18. Secondary text: #6b7167.
- Color meaning, used consistently:
  - Green #2d6a4f = tested / under the limit / good. Light green #95d5b2 for fills.
  - Orange #e07a2f = unknown / not tested / caution.
  - Red #c0392b = over the limit. Use only for values above 100%.
- Headlines: DM Serif Display. Everything else: DM Sans.
- Minimum body text 44px; headlines 80–120px. No more than about 12 words of main text per slide.
- Lots of empty space. Flat, simple illustrations, no stock-photo look, no clip art, no emojis.
- Products are drawn as generic silhouettes: a "shake bottle" (tall rounded bottle) and a "powder tub" (wide tub with a scoop). Do not draw real brand logos or packaging; label them with plain text instead.
- Small "cleanproteinlist.com" in the bottom-right corner of every slide, in #6b7167.
- Data slides get a one-line source footer in 24px #6b7167 at bottom-left.
- Keep the bottom 12% of every slide free of important content (YouTube's player bar covers it).
- Tone: calm and factual, never alarmist. No skulls, hazard symbols, "WARNING", or all-caps shouting.

SLIDES

1. [VO-01, on "If you drink Premier Protein shakes"] A shake bottle silhouette, centered and large, labelled "Premier Protein shakes". A big orange "?" beside it.

2. [VO-01, on "Nobody has published a lead test"] Headline: "No published lead test on the shakes." Below, two rows with orange ✗ marks: "Consumer Reports ✗" and "Clean Label Project ✗".

3. [VO-01, on "The powder is a different story"] A powder tub silhouette labelled "Premier Protein powder", with a green check mark. Headline: "The powder was tested."

4. [VO-01, on "In the next eight minutes"] Title: "What we'll cover". Four numbered lines: 1 What was tested · 2 What wasn't · 3 The Prop 65 notice · 4 What I'd do. Small line at the bottom: "All sources linked in the description."

5. [VO-02, on "Those are two different products"] Split screen with a thin vertical divider. Left, with the bottle silhouette: "SHAKES: ready-to-drink · stabilizers & emulsifiers · ultra-high-temp processed". Right, with the tub silhouette: "POWDER: dried whey · fewer ingredients". Headline across the top: "Two different products".

6. [VO-03, on "In October twenty twenty-five"] Source card: a large rounded card reading "Consumer Reports · October 14, 2025", then "23 protein powders & shakes tested for lead". Below the card, an orange tag: "Premier Protein: not included".

7. [VO-03, on "In January twenty twenty-six"] Source card: "Consumer Reports · January 8, 2026", then "5 more products", then a quoted line in large italics: "no premade shakes". Below, a green highlighted row: "Premier Protein powder, Chocolate Milkshake ✓ tested".

8. [VO-03, on "The result was zero point three eight"] A single horizontal bar gauge. A vertical dashed line marks "0.5 µg/day = CR level of concern". The green bar fills to 77% of that line, labelled "0.38 µg · 77%". Underneath: "OK for daily use: up to ~1⅓ servings/day". Footer: "Source: Consumer Reports, Jan 8, 2026".

9. [VO-03, on "That's not lead-free"] Text only, centered: "Not lead-free." Next line, in green: "But a solid result."

10. [VO-03, on "For context"] Horizontal bar chart titled "Lead, as % of Consumer Reports' level of concern". A vertical dashed line at 100% labelled "level of concern". Bars, top to bottom:
    - Premier powder (Chocolate Milkshake): 77%, green
    - Muscle Milk Pro Advanced: 128%, red
    - Orgain Organic Plant-Based: 143%, red
    - Naked Nutrition Vegan: 1,572% (7.7 µg), red. This bar runs off the right edge with a break mark, because it is far longer than the others.
    Footer: "Source: Consumer Reports, Oct 14, 2025 & Jan 8, 2026".

11. [VO-04, on "There's a second independent tester"] Source card: "Clean Label Project", then a simple flow: "~160 powders · 70 brands" → arrow → "16 named the 'Clean Sixteen'". Under it, four small chips: Lead · Cadmium · Mercury · Arsenic, with the label "non-detect for all four".

12. [VO-04, on "Here's the catch"] Two flavor cards side by side. Left card, green border: "Vanilla Milkshake ✓ On the Clean Sixteen". Right card, neutral grey border: "Chocolate Milkshake: tested, not listed" with a small line "(CR: 77%)". Headline: "Same brand. Different flavor. Different result." Footer: "Source: Clean Label Project, Clean Sixteen".

13. [VO-04, on "So if you buy Premier powder"] A takeaway card with a green left edge: "Buying the powder? Vanilla Milkshake has the cleanest published result."

14. [VO-05, on "You may also have seen"] Source card styled like an official document: "California Prop 65 · 60-Day Notice 2025-04211", "Dated: October 13, 2025", "Alleges: lead, without the required warning". Small label: "Sent by a private enforcer".

15. [VO-05, on "A sixty-day notice is an allegation"] Headline: "A notice is an allegation." Three lines with plain ✗ marks: "Not a lab result" · "Not a recall" · "Not a finding that it's unsafe".

16. [VO-05, on "As of the last update to my tracker"] Two status rows: "Court complaint: none filed" and "Settlement: none". Footer: "Source: California AG 60-day notice database, as of [DATE]". Lower-third banner: "Prop 65 protein tracker, updated weekly. Link below."

17. [VO-06, on "Now, back to the bottles"] The shake bottle silhouette again, with the big orange "?". Headline: "The shakes: no published lead result".

18. [VO-06, on "What I can tell you"] Headline: "Only ready-to-drink shake CR cleared for daily use". A single green row: "OWYN Pro Elite · 88%". Footer: "Source: Consumer Reports, Oct 14, 2025".

19. [VO-07, on "One. You love the shakes"] Title "What I'd do", with a 2×2 grid of four cards: "1 · You drink one a day or less" · "2 · You want a tested shake" · "3 · You want a known number + to save money" · "4 · Pregnant or buying for a kid". Card 1 is highlighted, with its body text: "No data either way. An open question, not a known answer." The other three are faded.

20. [VO-07, on "Two. You want a shake"] Same grid, card 2 highlighted: "OWYN Pro Elite: only RTD shake CR cleared for daily use."

21. [VO-07, on "Three. You want a known number"] Same grid, card 3 highlighted: "Make your own shake from a tested powder: Premier powder, or ON Gold Standard (CR: 56%)."

22. [VO-07, on "At the prices I saw"] Cost comparison: two large price blocks. Left: bottle silhouette, "Bottled shake ~$2–2.50". Right: tub silhouette, green, "Tested powder ~$0.60–0.75". Under them: "One a day = hundreds of dollars a year". Small print: "Prices at time of recording; check current prices."

23. [VO-07, on "Four. You're pregnant"] Same grid, card 4 highlighted: "Stick to products with a published low result. Talk to your doctor."

24. [VO-08, start] Calm, simple illustration: a single blood-sample tube or a stethoscope, soft green. Headline: "Worried about years of shakes?" Subline: "Ask your doctor about a blood lead test."

25. [VO-09, on "Quick recap"] Title "Recap". Three lines, each with a colored marker:
    - green ✓ "Powder: 77% of CR's limit (Chocolate) · non-detect in Vanilla (CLP)"
    - orange ? "Shakes: never tested publicly"
    - neutral • "Prop 65 notice: an allegation, not a test"

26. [VO-09, on "The full breakdown"] End screen. Large "cleanproteinlist.com" in the top-left third. Right half left completely empty (YouTube end-screen video boxes go there). Small text under the URL: "Every source, linked."

27. [VO-10, start] The same end screen as slide 26, plus one line of small text at the bottom-left above the safe zone: "Some links are affiliate links. No brand pays to be ranked."

THUMBNAIL (separate, 1280×720)
Left: shake bottle silhouette with an orange "?". Right: powder tub silhouette with a green check mark. Centered, huge DM Serif Display text in near-black on the cream background: "ONLY ONE WAS TESTED". Small text at the top: "Premier Protein". High contrast, nothing else, readable at 160px wide. No all-caps besides the main line, no red, no warning symbols.
```
