# The Glycoconjugate Cookbook

A concepts-to-bench, evidence-ranked laboratory reference for microbiology and immunology researchers preparing glycoconjugates for assays or mouse immunization studies. It organizes **34 glycoconjugation approaches** across **5 chapters**—from clinically licensed gold-standard chemistries to emerging frontier platforms—backed by **151 unique papers** cross-checked live against OpenAlex and PubMed (`2026-12-25`).

**Live site:** https://shamlokto.github.io/glycoconjugate-cookbook/

## Contents

- **Start Here (`#concepts`)** — Default onboarding tab organized into five practical sections:
  1. *Why Glycoconjugates Work*: inline TI-2 vs. TD immunity schematic plus a 6-card plain-language glossary.
  2. *Interactive Route Selector*: filter and rank matching recipes by lab setup, glycan source, reducing-end sugar, and O-acetyl sensitivity.
  3. *The Lab Pantry*: copyable stock buffer and assay reagent recipes (acetate, MES, phosphate/PBS with amine-free warning, borate, CDAP/TEA, ADH, phenol–sulfuric acid, anthrone, and Hestrin O-acetyl assay).
  4. *Interactive Bench Calculators*: Conjugation Stoichiometry & Reagent Planner (CDAP, Reductive Amination, EDC + ADH) and Pre-Immunization QC & Mouse Dose Calculator (with automatic 20% dead-volume overage and free-polysaccharide PASS/BORDERLINE/FAIL gate).
  5. *Universal Pre-Immunization QC Checklist*: `localStorage`-persisted go/no-go release gates covering SDS-PAGE/Western, total saccharide, total protein, free polysaccharide (`<15%`), and endotoxin/sterile filtration.
- **Contents (`#toc`)** — Instant search across recipes, reagents, enzymes, pathogens, and inventors, plus quick goal filters (`Bench Ready (Microbiology Lab)`, `Tier 1 Gold Standards`, `Glc Reducing-End OK`, `Site-Selective`, `In Vivo Single-Step`, `Mild pH / O-Acetyl Friendly`) and feasibility badges on every row.
- **Chapter 1: Classical Chemical Conjugation** (8 recipes)
- **Chapter 2: Site-Selective & Bioorthogonal** (7 recipes)
- **Chapter 3: In Vivo Bioconjugation & Glycoengineering** (5 recipes — contrasts PglB C2-acetamido specificity with PglS glucose reducing-end compatibility)
- **Chapter 4: Chemoenzymatic & Cell-Free Enzymatic** (7 recipes)
- **Chapter 5: Modular, Nanoparticle & Frontier Platforms** (7 recipes — explicitly flags the retracted 2004 *Science* GCE claim alongside its official 2009 retraction notice and modern Flexizyme/FIT systems)
- **Compare (`#ranking`)** — Interactive Citations vs. Robustness Tier chart, Side-by-Side Comparison Matrix (2–4 recipes with quick presets), and sortable Master Evidence Index.
- **Sources (`#bibliography`)** — Filterable chronological timeline (1929–2026), searchable Inventors Directory (126 investigators), robustness methodology rubric, and full searchable 151-paper bibliography.

Every recipe sheet includes a complete **`benchGuide`** section alongside its protocol: lab feasibility badge and note, **Fresh Stock Recipes**, **Equipment Needed**, **Bench Safety**, a warm-parchment **Worked Bench Example**, checkable **Reagents & Materials** and **Step-by-Step Procedure** checklists persisted in `localStorage`, **What Success Looks Like**, a **Troubleshooting** table (`Problem | Likely Cause | Fix`), inline SVG mechanistic diagrams (`diagrams.js`), Markdown export, and a print-ready `@media print` stylesheet.

## Access & Encryption

The hosted cookbook is password-gated using client-side **AES-256-CBC + HMAC-SHA256** (PBKDF2-SHA256, 150,000 iterations). Only encrypted data bundles (`data/protocols.enc.json` and `data/sources.enc.json`) are committed to this repository; plaintext source slices (`data/slices/`, `data/protocols.json`, `data/sources.json`) are kept local via `.gitignore`.

To re-encrypt after updating local data:

```bash
COOKBOOK_PASSWORD="<password>" python3 scripts/encrypt_data.py
```

## Local Preview

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765`.

## Data Validation

```bash
python3 scripts/validate_and_merge.py --check-only
```

Pass `--verify-live` to re-verify all 151 DOIs, years, titles, citation counts, and retraction flags against OpenAlex.

## Data Sources & Attribution

Citation metadata and abstracts were retrieved from **OpenAlex** and cross-checked against **PubMed** (logs in `.licenses/`):

- OpenAlex terms: https://help.openalex.org/
- PubMed disclaimer & NCBI policies: https://pubmed.ncbi.nlm.nih.gov/disclaimer/ and https://www.ncbi.nlm.nih.gov/home/about/policies/

Always check the individual license of any retrieved paper before redistribution.
