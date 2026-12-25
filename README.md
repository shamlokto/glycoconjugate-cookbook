# The Glycoconjugate Cookbook

A consolidated, evidence-ranked laboratory reference organizing **34 glycoconjugation approaches** across **5 chapters**—from clinically licensed gold-standard chemistries to emerging frontier platforms—backed by **150 unique papers** cross-checked live against OpenAlex and PubMed (`2026-12-25`).

**Live site:** https://shamlokto.github.io/glycoconjugate-cookbook/

## Contents

- **Table of Contents (`#toc`)** — Instant search across recipes, reagents, enzymes, pathogens, and inventors, plus quick goal filters (`Tier 1 Gold Standards`, `Glc Reducing-End OK`, `Site-Selective`, `In Vivo Single-Step`, `Mild pH / O-Acetyl Friendly`).
- **Chapter 1: Classical Chemical Conjugation** (8 recipes)
- **Chapter 2: Site-Selective & Bioorthogonal** (7 recipes)
- **Chapter 3: In Vivo Bioconjugation & Glycoengineering** (5 recipes — contrasts *PglB* C2-acetamido specificity with *PglS* glucose reducing-end compatibility)
- **Chapter 4: Chemoenzymatic & Cell-Free Enzymatic** (7 recipes)
- **Chapter 5: Modular, Nanoparticle & Frontier Platforms** (7 recipes — explicitly flags the retracted 2004 *Science* GCE claim alongside its official 2009 retraction notice and modern Flexizyme/FIT systems)
- **Rankings & Compare (`#ranking`)** — Interactive Citations vs. Robustness Tier chart, Side-by-Side Comparison Matrix (2–4 recipes with quick presets), and sortable Master Evidence Index.
- **Inventors & Sources (`#bibliography`)** — Filterable chronological timeline (1929–2026), searchable Inventors Directory (127 investigators), robustness methodology rubric, and full searchable 150-paper bibliography.

Each recipe sheet includes checkable **Reagents & Materials** and **Step-by-Step Procedure** checklists persisted in `localStorage`, inline SVG mechanistic diagrams (`diagrams.js`), workup/QC, critical controls, Markdown export, and a print-ready `@media print` stylesheet.

## Local Preview

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765`.

## Data Validation

```bash
python3 scripts/validate_and_merge.py --check-only
```

Pass `--verify-live` to re-verify all 150 DOIs, years, titles, citation counts, and retraction flags against OpenAlex.

## Data Sources & Attribution

Citation metadata and abstracts were retrieved from **OpenAlex** and cross-checked against **PubMed** (logs in `.licenses/`):

- OpenAlex terms: https://help.openalex.org/
- PubMed disclaimer & NCBI policies: https://pubmed.ncbi.nlm.nih.gov/disclaimer/ and https://www.ncbi.nlm.nih.gov/home/about/policies/

Always check the individual license of any retrieved paper before redistribution.
