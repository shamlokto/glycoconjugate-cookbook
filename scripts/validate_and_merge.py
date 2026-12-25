#!/usr/bin/env python3
"""Validate glycoconjugate protocol slices, optionally cross-verify DOIs via OpenAlex CLI,
compute deterministic rankings, and merge into data/protocols.json and data/sources.json.

Usage:
    python3 scripts/validate_and_merge.py --check-only
    python3 scripts/validate_and_merge.py --check-only --verify-live
    python3 scripts/validate_and_merge.py --verify-live
"""

from __future__ import annotations

import argparse
from collections import Counter
from datetime import datetime, timezone
import html.parser
import json
from pathlib import Path
import re
import subprocess
import sys
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
SLICES_DIR = ROOT_DIR / "data" / "slices"
PROTOCOLS_OUT = ROOT_DIR / "data" / "protocols.json"
SOURCES_OUT = ROOT_DIR / "data" / "sources.json"
OPENALEX_CLI = (
    "/Users/shamlokto/.gemini/config/plugins/chemistry/skills/"
    "literature_search_openalex/scripts/openalex_cli.py"
)

EXPECTED_SLICES: list[tuple[str, int, str]] = [
    ("classical_chemical.json", 8, "classical-chemical"),
    ("site_selective.json", 7, "site-selective"),
    ("in_vivo_bioconjugation.json", 5, "in-vivo-bioconjugation"),
    ("chemoenzymatic.json", 7, "chemoenzymatic"),
    ("modular_frontier.json", 7, "modular-frontier"),
]

VALID_TIER_LABELS: dict[int, str] = {
    1: "Tier 1: Clinically Validated Gold Standard",
    2: "Tier 2: Broadly Validated & Clinical-Stage",
    3: "Tier 3: Preclinically Validated & Specialized",
    4: "Tier 4: Emerging, Early Proof-of-Concept & Contested",
}

VALID_PAPER_ROLES = {
    "seminal",
    "glycoconjugate_landmark",
    "protocol",
    "clinical",
    "retraction_note",
}

VALID_GLC_COMPAT = {True, False, "conditional"}

REQUIRED_ENTRY_KEYS = {
    "id",
    "name",
    "shortName",
    "categoryId",
    "categoryLabel",
    "tier",
    "tierLabel",
    "clinicalStatus",
    "yearInvented",
    "glycoconjugateYear",
    "inventors",
    "summary",
    "mechanism",
    "citationMetrics",
    "papers",
    "protocol",
    "benchGuide",
    "pros",
    "cons",
    "caveats",
}

VALID_FEASIBILITY_LABELS: dict[str, str] = {
    "microbiology-lab-ready": "Bench Ready (Microbiology Lab)",
    "biochem-core-needed": "Biochem / Protein-Eng Core",
    "synthetic-chem-specialist": "Synthetic Chemistry Specialist",
}

REQUIRED_BENCH_GUIDE_KEYS = {
    "feasibility",
    "feasibilityLabel",
    "feasibilityNote",
    "prerequisiteSkills",
    "equipmentNeeded",
    "reagentRecipes",
    "workedExample",
    "whatSuccessLooksLike",
    "troubleshooting",
    "safetyNotes",
}

REQUIRED_REAGENT_RECIPE_KEYS = {"name", "recipe"}
REQUIRED_WORKED_EXAMPLE_KEYS = {"title", "summary", "inputs", "expectedYield"}
REQUIRED_TROUBLESHOOTING_KEYS = {"problem", "likelyCause", "fix"}

REQUIRED_INVENTOR_KEYS = {"name", "affiliation", "year", "contribution"}

REQUIRED_MECHANISM_KEYS = {
    "linkageType",
    "reactiveGroups",
    "stoichiometryControl",
    "reducingEndConstraint",
    "compatibleWithGlucoseReducingEnd",
    "phSensitivity",
    "diagramKey",
}

REQUIRED_CITATION_KEYS = {
    "seminalCitations",
    "glycoconjugateLandmarkCitations",
    "glycoconjugateCorpusCount",
    "corpusQuery",
    "retrievedDate",
    "source",
}

REQUIRED_PAPER_KEYS = {
    "role",
    "title",
    "authors",
    "journal",
    "year",
    "doi",
    "pmid",
    "openalexId",
    "openalexUrl",
    "pubmedUrl",
    "citedByCount",
    "isRetracted",
    "note",
}

REQUIRED_PROTOCOL_KEYS = {
    "overview",
    "scale",
    "duration",
    "materials",
    "steps",
    "purification",
    "characterization",
    "criticalControls",
}

REQUIRED_STEP_KEYS = {"step", "title", "details", "conditions"}

KEBAB_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
DOI_RE = re.compile(r"^10\.\d{4,9}/[-._;()/:A-Za-z0-9<>+]+$")
OPENALEX_ID_RE = re.compile(r"^W\d+$")
OPENALEX_URL_RE = re.compile(r"^https://openalex\.org/W\d+$")
PMID_RE = re.compile(r"^\d{5,10}$")
PUBMED_URL_RE = re.compile(r"^https://pubmed\.ncbi\.nlm\.nih\.gov/\d{5,10}/?$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

ALLOWED_HTML_TAGS = {"em", "strong", "sup", "sub", "code"}

# British spelling terms mandated by brief (+ common inflections), matched as whole words.
BRITISH_TERMS = [
    "catalysed",
    "catalysing",
    "catalyse",
    "colour",
    "colours",
    "coloured",
    "sulphate",
    "sulphates",
    "sulphated",
    "analogue",
    "analogues",
    "labelled",
    "labelling",
    "hydrolysed",
    "hydrolysing",
    "oxidised",
    "oxidising",
    "recognised",
    "recognise",
    "recognising",
    "immunisation",
    "immunisations",
    "characterisation",
    "characterised",
    "characterise",
    "optimisation",
    "optimised",
    "optimise",
    "utilisation",
    "utilised",
    "utilise",
    "stabilised",
    "stabilise",
    "stabilisation",
    "neutralised",
    "neutralise",
    "neutralisation",
    "synthesised",
    "synthesise",
    "synthesising",
    "standardise",
    "standardised",
    "organisation",
    "organisations",
    "favour",
    "favours",
    "favoured",
    "behaviour",
    "behaviours",
    "centre",
    "centres",
    "fibre",
    "fibres",
    "ageing",
    "programme",
    "programmes",
]
BRITISH_RE = re.compile(
    r"\b(" + "|".join(re.escape(w) for w in BRITISH_TERMS) + r")\b",
    re.IGNORECASE,
)

PLACEHOLDER_RE = re.compile(
    r"\b(TODO|TBD|FIXME|PLACEHOLDER|LOREM IPSUM|XXX+)\b",
    re.IGNORECASE,
)

RAW_ENTITY_RE = re.compile(r"&(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);")

STOPWORDS = {
    "a", "an", "the", "of", "in", "on", "for", "to", "and", "or", "by", "with",
    "from", "at", "as", "into", "via", "is", "are", "be", "using", "based",
}


class TagBalanceChecker(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=False)
        self.stack: list[str] = []
        self.errors: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        if t not in ALLOWED_HTML_TAGS:
            self.errors.append(f"unexpected HTML tag <{tag}>")
        if attrs:
            self.errors.append(f"unexpected attributes on <{tag}>")
        self.stack.append(t)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.errors.append(f"unexpected self-closing tag <{tag}/>")

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if not self.stack:
            self.errors.append(f"unmatched closing tag </{tag}>")
            return
        if self.stack[-1] != t:
            self.errors.append(f"mismatched tag: expected </{self.stack[-1]}>, got </{tag}>")
            if t in self.stack:
                while self.stack and self.stack[-1] != t:
                    self.stack.pop()
                if self.stack:
                    self.stack.pop()
            return
        self.stack.pop()

    def finish(self) -> list[str]:
        if self.stack:
            self.errors.append(f"unclosed HTML tag(s): {', '.join(f'<{t}>' for t in self.stack)}")
        return self.errors


def is_real_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


def normalize_doi(doi: str | None) -> str | None:
    if doi is None:
        return None
    s = str(doi).strip()
    if not s:
        return None
    s = re.sub(r"^https?://(?:dx\.)?doi\.org/", "", s, flags=re.IGNORECASE)
    return s.lower()


def normalize_openalex_id(oid: str | None) -> str | None:
    if oid is None:
        return None
    s = str(oid).strip()
    if not s:
        return None
    s = re.sub(r"^https?://openalex\.org/", "", s, flags=re.IGNORECASE)
    return s.upper()


def strip_html(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text)


def title_tokens(title: str) -> set[str]:
    clean = strip_html(title).lower()
    clean = re.sub(r"[^a-z0-9\s]", " ", clean)
    return {tok for tok in clean.split() if len(tok) > 1 and tok not in STOPWORDS}


def title_similarity(a: str, b: str) -> float:
    ta = title_tokens(a)
    tb = title_tokens(b)
    if not ta or not tb:
        return 0.0
    inter = len(ta & tb)
    union = len(ta | tb)
    containment = inter / min(len(ta), len(tb))
    jaccard = inter / union
    return max(jaccard, containment * 0.85)


def check_html_balance(text: str, loc: str, errors: list[str]) -> None:
    checker = TagBalanceChecker()
    checker.feed(text)
    checker.close()
    for err in checker.finish():
        errors.append(f"{loc}: {err}")


def check_british_spelling(text: str, loc: str, warnings: list[str]) -> None:
    plain = strip_html(text)
    hits = sorted({m.group(0) for m in BRITISH_RE.finditer(plain)})
    if hits:
        warnings.append(f"{loc}: British spelling variant(s) detected: {', '.join(hits)}")


def check_placeholders(text: str, loc: str, errors: list[str]) -> None:
    hits = sorted({m.group(0) for m in PLACEHOLDER_RE.finditer(text)})
    if hits:
        errors.append(f"{loc}: placeholder token(s) detected: {', '.join(hits)}")


def check_raw_entities_recursive(obj: Any, loc: str, errors: list[str]) -> None:
    if isinstance(obj, str):
        hits = sorted({m.group(0) for m in RAW_ENTITY_RE.finditer(obj)})
        if hits:
            errors.append(f"{loc}: raw HTML entity detected ({', '.join(hits)}); use real Unicode")
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            check_raw_entities_recursive(item, f"{loc}[{i}]", errors)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            check_raw_entities_recursive(v, f"{loc}.{k}", errors)


def validate_bench_guide(
    bg: Any,
    ctx: str,
    errors: list[str],
    warnings: list[str],
) -> None:
    if not isinstance(bg, dict):
        errors.append(f"{ctx} 'benchGuide' must be an object")
        return

    bmiss = REQUIRED_BENCH_GUIDE_KEYS - set(bg.keys())
    if bmiss:
        errors.append(f"{ctx}.benchGuide missing keys: {sorted(bmiss)}")

    feas = bg.get("feasibility")
    if feas not in VALID_FEASIBILITY_LABELS:
        errors.append(
            f"{ctx}.benchGuide.feasibility invalid: {feas!r} "
            f"(must be one of {sorted(VALID_FEASIBILITY_LABELS)})"
        )
    else:
        flabel = bg.get("feasibilityLabel")
        expected_flabel = VALID_FEASIBILITY_LABELS[feas]
        if flabel != expected_flabel:
            errors.append(
                f"{ctx}.benchGuide.feasibilityLabel mismatch for {feas!r}: "
                f"got {flabel!r}, expected {expected_flabel!r}"
            )

    fnote = bg.get("feasibilityNote")
    if not isinstance(fnote, str) or not fnote.strip():
        errors.append(f"{ctx}.benchGuide.feasibilityNote must be a non-empty string")
    else:
        check_placeholders(fnote, f"{ctx}.benchGuide.feasibilityNote", errors)
        check_html_balance(fnote, f"{ctx}.benchGuide.feasibilityNote", errors)
        check_british_spelling(fnote, f"{ctx}.benchGuide.feasibilityNote", warnings)

    for list_key, min_len in (
        ("prerequisiteSkills", 2),
        ("equipmentNeeded", 3),
        ("whatSuccessLooksLike", 3),
        ("safetyNotes", 2),
    ):
        lv = bg.get(list_key)
        if not isinstance(lv, list) or len(lv) < min_len:
            errors.append(
                f"{ctx}.benchGuide.{list_key} must have at least {min_len} items "
                f"(got {len(lv) if isinstance(lv, list) else type(lv).__name__})"
            )
        else:
            for i, item in enumerate(lv):
                iloc = f"{ctx}.benchGuide.{list_key}[{i}]"
                if not isinstance(item, str) or not item.strip():
                    errors.append(f"{iloc} must be a non-empty string")
                else:
                    check_placeholders(item, iloc, errors)
                    check_html_balance(item, iloc, errors)
                    check_british_spelling(item, iloc, warnings)

    # reagentRecipes >= 3
    rr = bg.get("reagentRecipes")
    if not isinstance(rr, list) or len(rr) < 3:
        errors.append(
            f"{ctx}.benchGuide.reagentRecipes must have at least 3 items "
            f"(got {len(rr) if isinstance(rr, list) else type(rr).__name__})"
        )
    else:
        for i, rec in enumerate(rr):
            rloc = f"{ctx}.benchGuide.reagentRecipes[{i}]"
            if not isinstance(rec, dict):
                errors.append(f"{rloc} must be an object")
                continue
            rmiss = REQUIRED_REAGENT_RECIPE_KEYS - set(rec.keys())
            if rmiss:
                errors.append(f"{rloc} missing keys: {sorted(rmiss)}")
            for sk in ("name", "recipe"):
                sv = rec.get(sk)
                if not isinstance(sv, str) or not sv.strip():
                    errors.append(f"{rloc}.{sk} must be a non-empty string")
                else:
                    check_placeholders(sv, f"{rloc}.{sk}", errors)
                    check_html_balance(sv, f"{rloc}.{sk}", errors)
                    check_british_spelling(sv, f"{rloc}.{sk}", warnings)

    # workedExample
    we = bg.get("workedExample")
    if not isinstance(we, dict):
        errors.append(f"{ctx}.benchGuide.workedExample must be an object")
    else:
        wloc = f"{ctx}.benchGuide.workedExample"
        wmiss = REQUIRED_WORKED_EXAMPLE_KEYS - set(we.keys())
        if wmiss:
            errors.append(f"{wloc} missing keys: {sorted(wmiss)}")
        for sk in ("title", "summary", "expectedYield"):
            sv = we.get(sk)
            if not isinstance(sv, str) or not sv.strip():
                errors.append(f"{wloc}.{sk} must be a non-empty string")
            else:
                check_placeholders(sv, f"{wloc}.{sk}", errors)
                check_html_balance(sv, f"{wloc}.{sk}", errors)
                check_british_spelling(sv, f"{wloc}.{sk}", warnings)
        inputs = we.get("inputs")
        if not isinstance(inputs, list) or len(inputs) < 3:
            errors.append(
                f"{wloc}.inputs must have at least 3 items "
                f"(got {len(inputs) if isinstance(inputs, list) else type(inputs).__name__})"
            )
        else:
            for i, item in enumerate(inputs):
                iloc = f"{wloc}.inputs[{i}]"
                if not isinstance(item, str) or not item.strip():
                    errors.append(f"{iloc} must be a non-empty string")
                else:
                    check_placeholders(item, iloc, errors)
                    check_html_balance(item, iloc, errors)
                    check_british_spelling(item, iloc, warnings)

    # troubleshooting >= 3
    tr = bg.get("troubleshooting")
    if not isinstance(tr, list) or len(tr) < 3:
        errors.append(
            f"{ctx}.benchGuide.troubleshooting must have at least 3 items "
            f"(got {len(tr) if isinstance(tr, list) else type(tr).__name__})"
        )
    else:
        for i, item in enumerate(tr):
            tloc = f"{ctx}.benchGuide.troubleshooting[{i}]"
            if not isinstance(item, dict):
                errors.append(f"{tloc} must be an object")
                continue
            tmiss = REQUIRED_TROUBLESHOOTING_KEYS - set(item.keys())
            if tmiss:
                errors.append(f"{tloc} missing keys: {sorted(tmiss)}")
            for sk in ("problem", "likelyCause", "fix"):
                sv = item.get(sk)
                if not isinstance(sv, str) or not sv.strip():
                    errors.append(f"{tloc}.{sk} must be a non-empty string")
                else:
                    check_placeholders(sv, f"{tloc}.{sk}", errors)
                    check_html_balance(sv, f"{tloc}.{sk}", errors)
                    check_british_spelling(sv, f"{tloc}.{sk}", warnings)


def load_and_validate_slices(
    errors: list[str],
    warnings: list[str],
    strict_spelling: bool = False,
) -> list[tuple[str, dict[str, Any]]]:
    all_entries: list[tuple[str, dict[str, Any]]] = []
    seen_ids: dict[str, str] = {}

    for filename, expected_count, expected_cat_id in EXPECTED_SLICES:
        path = SLICES_DIR / filename
        if not path.exists():
            errors.append(f"[{filename}] Missing slice file: {path}")
            continue

        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"[{filename}] Invalid JSON: {exc}")
            continue

        if not isinstance(data, list):
            errors.append(f"[{filename}] Top-level JSON must be an array, got {type(data).__name__}")
            continue

        if len(data) != expected_count:
            errors.append(
                f"[{filename}] Expected {expected_count} entries, found {len(data)}"
            )

        for idx, entry in enumerate(data):
            ctx = f"[{filename}#{idx}]"
            if not isinstance(entry, dict):
                errors.append(f"{ctx} Entry must be an object")
                continue

            eid = entry.get("id")
            if isinstance(eid, str) and eid:
                ctx = f"[{filename}:{eid}]"
                if not KEBAB_RE.match(eid):
                    errors.append(f"{ctx} ID is not valid kebab-case: {eid!r}")
                if eid in seen_ids:
                    errors.append(f"{ctx} Duplicate ID (already in {seen_ids[eid]})")
                else:
                    seen_ids[eid] = filename
            else:
                errors.append(f"{ctx} Missing or invalid 'id'")

            missing = REQUIRED_ENTRY_KEYS - set(entry.keys())
            if missing:
                errors.append(f"{ctx} Missing required keys: {sorted(missing)}")

            if entry.get("categoryId") != expected_cat_id:
                errors.append(
                    f"{ctx} Expected categoryId={expected_cat_id!r}, got {entry.get('categoryId')!r}"
                )

            tier = entry.get("tier")
            if not is_real_int(tier) or tier not in VALID_TIER_LABELS:
                errors.append(f"{ctx} Invalid tier: {tier!r} (must be int 1..4)")
            elif entry.get("tierLabel") != VALID_TIER_LABELS[tier]:
                errors.append(
                    f"{ctx} tierLabel mismatch for tier {tier}: "
                    f"got {entry.get('tierLabel')!r}, expected {VALID_TIER_LABELS[tier]!r}"
                )

            for str_key in ("name", "shortName", "categoryLabel", "clinicalStatus", "summary", "caveats"):
                val = entry.get(str_key)
                if not isinstance(val, str) or not val.strip():
                    errors.append(f"{ctx} '{str_key}' must be a non-empty string")
                else:
                    check_placeholders(val, f"{ctx}.{str_key}", errors)

            for yr_key in ("yearInvented", "glycoconjugateYear"):
                yv = entry.get(yr_key)
                if not is_real_int(yv) or not (1900 <= yv <= 2026):
                    errors.append(f"{ctx} Invalid '{yr_key}': {yv!r}")

            # Prose HTML + spelling checks
            for prose_key in ("summary", "caveats"):
                val = entry.get(prose_key)
                if isinstance(val, str):
                    check_html_balance(val, f"{ctx}.{prose_key}", errors)
                    check_british_spelling(val, f"{ctx}.{prose_key}", warnings)
            if isinstance(entry.get("clinicalStatus"), str):
                check_british_spelling(entry["clinicalStatus"], f"{ctx}.clinicalStatus", warnings)

            # Inventors
            inventors = entry.get("inventors")
            if not isinstance(inventors, list) or len(inventors) < 1:
                errors.append(f"{ctx} 'inventors' must be a non-empty array")
            else:
                for i, inv in enumerate(inventors):
                    ictx = f"{ctx}.inventors[{i}]"
                    if not isinstance(inv, dict):
                        errors.append(f"{ictx} must be an object")
                        continue
                    imiss = REQUIRED_INVENTOR_KEYS - set(inv.keys())
                    if imiss:
                        errors.append(f"{ictx} missing keys: {sorted(imiss)}")
                    for sk in ("name", "affiliation", "contribution"):
                        sv = inv.get(sk)
                        if not isinstance(sv, str) or not sv.strip():
                            errors.append(f"{ictx}.{sk} must be a non-empty string")
                    if isinstance(inv.get("contribution"), str):
                        check_html_balance(inv["contribution"], f"{ictx}.contribution", errors)
                        check_british_spelling(inv["contribution"], f"{ictx}.contribution", warnings)
                    iyr = inv.get("year")
                    if not is_real_int(iyr) or not (1900 <= iyr <= 2026):
                        if not (isinstance(iyr, str) and iyr.strip()):
                            errors.append(f"{ictx}.year invalid: {iyr!r}")

            # Mechanism
            mech = entry.get("mechanism")
            if not isinstance(mech, dict):
                errors.append(f"{ctx} 'mechanism' must be an object")
            else:
                mmiss = REQUIRED_MECHANISM_KEYS - set(mech.keys())
                if mmiss:
                    errors.append(f"{ctx}.mechanism missing keys: {sorted(mmiss)}")
                compat = mech.get("compatibleWithGlucoseReducingEnd")
                if compat not in VALID_GLC_COMPAT or (isinstance(compat, int) and not isinstance(compat, bool)):
                    errors.append(
                        f"{ctx}.mechanism.compatibleWithGlucoseReducingEnd invalid: {compat!r}"
                    )
                for mk in ("linkageType", "reactiveGroups", "stoichiometryControl", "reducingEndConstraint", "phSensitivity", "diagramKey"):
                    mv = mech.get(mk)
                    if not isinstance(mv, str) or not mv.strip():
                        errors.append(f"{ctx}.mechanism.{mk} must be a non-empty string")
                    elif mk != "diagramKey":
                        check_html_balance(mv, f"{ctx}.mechanism.{mk}", errors)
                        check_british_spelling(mv, f"{ctx}.mechanism.{mk}", warnings)

            # Citation metrics
            cm = entry.get("citationMetrics")
            if not isinstance(cm, dict):
                errors.append(f"{ctx} 'citationMetrics' must be an object")
            else:
                cmiss = REQUIRED_CITATION_KEYS - set(cm.keys())
                if cmiss:
                    errors.append(f"{ctx}.citationMetrics missing keys: {sorted(cmiss)}")
                for ik in ("seminalCitations", "glycoconjugateLandmarkCitations", "glycoconjugateCorpusCount"):
                    iv = cm.get(ik)
                    if not is_real_int(iv) or iv < 0:
                        errors.append(f"{ctx}.citationMetrics.{ik} must be non-negative int, got {iv!r}")
                cq = cm.get("corpusQuery")
                if not isinstance(cq, str) or not cq.strip():
                    errors.append(f"{ctx}.citationMetrics.corpusQuery must be a non-empty string")
                rd = cm.get("retrievedDate")
                if not isinstance(rd, str) or not DATE_RE.match(rd):
                    errors.append(f"{ctx}.citationMetrics.retrievedDate invalid: {rd!r}")

            # Papers
            papers = entry.get("papers")
            if not isinstance(papers, list) or len(papers) < 1:
                errors.append(f"{ctx} 'papers' must be a non-empty array")
            else:
                for p_idx, paper in enumerate(papers):
                    pctx = f"{ctx}.papers[{p_idx}]"
                    if not isinstance(paper, dict):
                        errors.append(f"{pctx} must be an object")
                        continue
                    pmiss = REQUIRED_PAPER_KEYS - set(paper.keys())
                    if pmiss:
                        errors.append(f"{pctx} missing keys: {sorted(pmiss)}")
                    role = paper.get("role")
                    if role not in VALID_PAPER_ROLES:
                        errors.append(f"{pctx}.role invalid: {role!r}")
                    for sk in ("title", "authors", "journal"):
                        sv = paper.get(sk)
                        if not isinstance(sv, str) or not sv.strip():
                            errors.append(f"{pctx}.{sk} must be a non-empty string")
                        else:
                            check_placeholders(sv, f"{pctx}.{sk}", errors)
                    pyr = paper.get("year")
                    if not is_real_int(pyr) or not (1900 <= pyr <= 2026):
                        errors.append(f"{pctx}.year invalid: {pyr!r}")
                    cbc = paper.get("citedByCount")
                    if not is_real_int(cbc) or cbc < 0:
                        errors.append(f"{pctx}.citedByCount must be non-negative int, got {cbc!r}")
                    if not isinstance(paper.get("isRetracted"), bool):
                        errors.append(f"{pctx}.isRetracted must be boolean, got {paper.get('isRetracted')!r}")

                    raw_doi = paper.get("doi")
                    norm_doi = normalize_doi(raw_doi)
                    if raw_doi is not None and raw_doi != "":
                        if not isinstance(raw_doi, str) or not norm_doi or not DOI_RE.match(norm_doi):
                            errors.append(f"{pctx}.doi invalid format: {raw_doi!r}")
                        elif raw_doi.lower().startswith("http"):
                            warnings.append(f"{pctx}.doi should be bare DOI without URL prefix: {raw_doi!r}")
                    else:
                        warnings.append(f"{pctx}.doi is missing/null (will verify via openalexId if present)")

                    raw_oid = paper.get("openalexId")
                    norm_oid = normalize_openalex_id(raw_oid)
                    if not norm_oid or not OPENALEX_ID_RE.match(norm_oid):
                        errors.append(f"{pctx}.openalexId invalid: {raw_oid!r}")

                    oa_url = paper.get("openalexUrl")
                    if not isinstance(oa_url, str) or not OPENALEX_URL_RE.match(oa_url):
                        errors.append(f"{pctx}.openalexUrl invalid: {oa_url!r}")
                    elif norm_oid and not oa_url.endswith(norm_oid):
                        errors.append(f"{pctx}.openalexUrl ({oa_url}) does not match openalexId ({raw_oid})")

                    pmid = paper.get("pmid")
                    if pmid is not None and str(pmid).strip() != "":
                        if not PMID_RE.match(str(pmid).strip()):
                            errors.append(f"{pctx}.pmid invalid: {pmid!r}")
                    pm_url = paper.get("pubmedUrl")
                    if pm_url is not None and str(pm_url).strip() != "":
                        if not isinstance(pm_url, str) or not PUBMED_URL_RE.match(pm_url.strip()):
                            errors.append(f"{pctx}.pubmedUrl invalid: {pm_url!r}")

            # Protocol
            proto = entry.get("protocol")
            if not isinstance(proto, dict):
                errors.append(f"{ctx} 'protocol' must be an object")
            else:
                prmiss = REQUIRED_PROTOCOL_KEYS - set(proto.keys())
                if prmiss:
                    errors.append(f"{ctx}.protocol missing keys: {sorted(prmiss)}")
                for sk in ("overview", "scale", "duration"):
                    sv = proto.get(sk)
                    if not isinstance(sv, str) or not sv.strip():
                        errors.append(f"{ctx}.protocol.{sk} must be a non-empty string")
                    else:
                        check_placeholders(sv, f"{ctx}.protocol.{sk}", errors)
                        if sk == "overview":
                            check_html_balance(sv, f"{ctx}.protocol.overview", errors)
                            check_british_spelling(sv, f"{ctx}.protocol.overview", warnings)

                for list_key, min_len in (
                    ("materials", 3),
                    ("purification", 1),
                    ("characterization", 2),
                    ("criticalControls", 2),
                ):
                    lv = proto.get(list_key)
                    if not isinstance(lv, list) or len(lv) < min_len:
                        errors.append(
                            f"{ctx}.protocol.{list_key} must have at least {min_len} items "
                            f"(got {len(lv) if isinstance(lv, list) else type(lv).__name__})"
                        )
                    else:
                        for i, item in enumerate(lv):
                            if not isinstance(item, str) or not item.strip():
                                errors.append(f"{ctx}.protocol.{list_key}[{i}] must be a non-empty string")
                            else:
                                check_html_balance(item, f"{ctx}.protocol.{list_key}[{i}]", errors)
                                check_british_spelling(item, f"{ctx}.protocol.{list_key}[{i}]", warnings)

                steps = proto.get("steps")
                if not isinstance(steps, list) or len(steps) < 4:
                    errors.append(
                        f"{ctx}.protocol.steps must have at least 4 steps "
                        f"(got {len(steps) if isinstance(steps, list) else type(steps).__name__})"
                    )
                else:
                    for i, st in enumerate(steps):
                        sctx = f"{ctx}.protocol.steps[{i}]"
                        if not isinstance(st, dict):
                            errors.append(f"{sctx} must be an object")
                            continue
                        smiss = REQUIRED_STEP_KEYS - set(st.keys())
                        if smiss:
                            errors.append(f"{sctx} missing keys: {sorted(smiss)}")
                        if not is_real_int(st.get("step")):
                            errors.append(f"{sctx}.step must be int, got {st.get('step')!r}")
                        for sk in ("title", "details", "conditions"):
                            sv = st.get(sk)
                            if not isinstance(sv, str) or not sv.strip():
                                errors.append(f"{sctx}.{sk} must be a non-empty string")
                            else:
                                check_placeholders(sv, f"{sctx}.{sk}", errors)
                                if sk in ("details", "title"):
                                    check_html_balance(sv, f"{sctx}.{sk}", errors)
                                    check_british_spelling(sv, f"{sctx}.{sk}", warnings)

            # Raw HTML entity check across ALL string fields in this entry
            check_raw_entities_recursive(entry, ctx, errors)

            # Bench Guide
            validate_bench_guide(entry.get("benchGuide"), ctx, errors, warnings)

            # Pros / Cons
            for pc_key in ("pros", "cons"):
                pc = entry.get(pc_key)
                if not isinstance(pc, list) or len(pc) < 1:
                    errors.append(f"{ctx}.{pc_key} must be a non-empty array")
                else:
                    for i, item in enumerate(pc):
                        if not isinstance(item, str) or not item.strip():
                            errors.append(f"{ctx}.{pc_key}[{i}] must be a non-empty string")
                        else:
                            check_html_balance(item, f"{ctx}.{pc_key}[{i}]", errors)
                            check_british_spelling(item, f"{ctx}.{pc_key}[{i}]", warnings)

            all_entries.append((filename, entry))

    if strict_spelling:
        spelling_warns = [w for w in warnings if "British spelling" in w]
        errors.extend(spelling_warns)

    return all_entries


def run_openalex_batch(filter_expr: str) -> dict[str, Any]:
    cmd = [
        "uv",
        "run",
        OPENALEX_CLI,
        "filter",
        "works",
        "--filter",
        filter_expr,
        "--select",
        "id,doi,title,publication_year,cited_by_count,is_retracted,ids",
        "--per-page",
        "100",
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(
            f"OpenAlex CLI failed (exit {proc.returncode}): {proc.stderr.strip() or proc.stdout.strip()}"
        )
    stdout = proc.stdout.strip()
    if not stdout:
        raise RuntimeError(f"OpenAlex CLI returned empty stdout (stderr: {proc.stderr.strip()})")
    return json.loads(stdout)


def verify_papers_live_openalex(
    entries_with_files: list[tuple[str, dict[str, Any]]],
    errors: list[str],
    warnings: list[str],
) -> tuple[int, int]:
    """Batch-verify all paper DOIs (and OpenAlex IDs for DOI-less papers) via OpenAlex CLI.
    Returns (total_unique_queried, matched_count).
    """
    doi_set: set[str] = set()
    oid_only_set: set[str] = set()

    for _, entry in entries_with_files:
        for paper in entry.get("papers", []):
            nd = normalize_doi(paper.get("doi"))
            if nd and DOI_RE.match(nd):
                doi_set.add(nd)
            else:
                noid = normalize_openalex_id(paper.get("openalexId"))
                if noid and OPENALEX_ID_RE.match(noid):
                    oid_only_set.add(noid)

    live_by_doi: dict[str, dict[str, Any]] = {}
    live_by_oid: dict[str, dict[str, Any]] = {}

    sorted_dois = sorted(doi_set)
    chunk_size = 50
    for i in range(0, len(sorted_dois), chunk_size):
        chunk = sorted_dois[i : i + chunk_size]
        filter_expr = "doi:" + "|".join(chunk)
        print(f"  [OpenAlex] Verifying DOI batch {i // chunk_size + 1} ({len(chunk)} DOIs)...")
        data = run_openalex_batch(filter_expr)
        for work in data.get("results", []):
            wd = normalize_doi(work.get("doi"))
            if wd:
                live_by_doi[wd] = work
            wo = normalize_openalex_id(work.get("id"))
            if wo:
                live_by_oid[wo] = work

    sorted_oids = sorted(oid_only_set - set(live_by_oid.keys()))
    for i in range(0, len(sorted_oids), chunk_size):
        chunk = sorted_oids[i : i + chunk_size]
        filter_expr = "openalex:" + "|".join(chunk)
        print(f"  [OpenAlex] Verifying OpenAlex-ID batch {i // chunk_size + 1} ({len(chunk)} IDs)...")
        data = run_openalex_batch(filter_expr)
        for work in data.get("results", []):
            wo = normalize_openalex_id(work.get("id"))
            if wo:
                live_by_oid[wo] = work

    # Per-entry verification (avoid duplicating errors across entries except reporting owner clearly)
    checked_pairs: set[tuple[str, str]] = set()
    matched_refs: set[str] = set()

    for filename, entry in entries_with_files:
        eid = entry.get("id", "?")
        for p_idx, paper in enumerate(entry.get("papers", [])):
            loc = f"[{filename}:{eid}].papers[{p_idx}]"
            nd = normalize_doi(paper.get("doi"))
            noid = normalize_openalex_id(paper.get("openalexId"))
            live = live_by_doi.get(nd) if nd else None
            if live is None and noid:
                live = live_by_oid.get(noid)

            if live is None:
                errors.append(
                    f"{loc}: Paper NOT found in live OpenAlex (doi={paper.get('doi')!r}, openalexId={paper.get('openalexId')!r})"
                )
                continue

            live_oid = normalize_openalex_id(live.get("id"))
            live_doi = normalize_doi(live.get("doi"))
            matched_refs.add(live_doi or live_oid or "")

            pair_key = (eid, live_oid or live_doi or str(p_idx))
            if pair_key in checked_pairs:
                pass
            checked_pairs.add(pair_key)

            # Check OpenAlex ID
            if noid and live_oid and noid != live_oid:
                errors.append(
                    f"{loc}: openalexId mismatch: slice={noid}, live={live_oid} (doi={nd})"
                )

            # Check retraction status
            live_ret = bool(live.get("is_retracted"))
            slice_ret = bool(paper.get("isRetracted"))
            if slice_ret != live_ret:
                errors.append(
                    f"{loc}: isRetracted mismatch: slice={slice_ret}, live={live_ret} "
                    f"(doi={nd or live_doi}, id={live_oid})"
                )

            # Check publication year
            live_yr = live.get("publication_year")
            slice_yr = paper.get("year")
            if live_yr is not None and slice_yr != live_yr:
                errors.append(
                    f"{loc}: publication_year mismatch: slice={slice_yr}, live={live_yr} "
                    f"(doi={nd or live_doi}, id={live_oid})"
                )

            # Check cited_by_count (>5% mismatch => error)
            live_cit = live.get("cited_by_count")
            slice_cit = paper.get("citedByCount")
            if is_real_int(live_cit) and is_real_int(slice_cit):
                diff = abs(slice_cit - live_cit)
                rel = diff / live_cit if live_cit > 0 else (0.0 if diff == 0 else 1.0)
                if rel > 0.05 and diff > 1:
                    errors.append(
                        f"{loc}: citedByCount mismatch >5%: slice={slice_cit}, live={live_cit} "
                        f"(diff={diff}, {rel*100:.1f}%, doi={nd or live_doi})"
                    )
                elif diff > 0:
                    warnings.append(
                        f"{loc}: minor citedByCount delta: slice={slice_cit}, live={live_cit} "
                        f"(diff={diff}, {rel*100:.1f}%, doi={nd or live_doi})"
                    )

            # Check title similarity
            live_title = live.get("title") or ""
            slice_title = paper.get("title") or ""
            if live_title:
                sim = title_similarity(slice_title, live_title)
                if sim < 0.60:
                    errors.append(
                        f"{loc}: title mismatch (sim={sim:.2f}): slice={slice_title!r} vs live={live_title!r} "
                        f"(doi={nd or live_doi})"
                    )
                elif sim < 0.78:
                    warnings.append(
                        f"{loc}: partial title difference (sim={sim:.2f}): slice={slice_title!r} vs live={live_title!r}"
                    )

    # Also cross-check citationMetrics seminal / glycoconjugateLandmark vs papers list
    for filename, entry in entries_with_files:
        eid = entry.get("id", "?")
        cm = entry.get("citationMetrics", {})
        papers = entry.get("papers", [])
        seminal_cits = [
            p["citedByCount"] for p in papers if p.get("role") == "seminal" and is_real_int(p.get("citedByCount"))
        ]
        land_cits = [
            p["citedByCount"]
            for p in papers
            if p.get("role") == "glycoconjugate_landmark" and is_real_int(p.get("citedByCount"))
        ]
        if seminal_cits and is_real_int(cm.get("seminalCitations")):
            max_sem = max(seminal_cits)
            if abs(cm["seminalCitations"] - max_sem) > max(1, int(max_sem * 0.05)):
                warnings.append(
                    f"[{filename}:{eid}]: citationMetrics.seminalCitations ({cm['seminalCitations']}) "
                    f"differs from max seminal paper citedByCount ({max_sem})"
                )
        if land_cits and is_real_int(cm.get("glycoconjugateLandmarkCitations")):
            max_land = max(land_cits)
            if abs(cm["glycoconjugateLandmarkCitations"] - max_land) > max(1, int(max_land * 0.05)):
                warnings.append(
                    f"[{filename}:{eid}]: citationMetrics.glycoconjugateLandmarkCitations "
                    f"({cm['glycoconjugateLandmarkCitations']}) differs from max landmark paper citedByCount ({max_land})"
                )

    return len(doi_set) + len(oid_only_set), len(matched_refs)


def compute_rankings_and_merge(
    entries_with_files: list[tuple[str, dict[str, Any]]],
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    entries = [dict(e) for _, e in entries_with_files]

    # Deterministic robustnessRank: ascending tier, descending landmark citations,
    # descending seminal citations, descending corpus count, ascending id.
    rob_sorted = sorted(
        entries,
        key=lambda e: (
            e["tier"],
            -e["citationMetrics"]["glycoconjugateLandmarkCitations"],
            -e["citationMetrics"]["seminalCitations"],
            -e["citationMetrics"]["glycoconjugateCorpusCount"],
            e["id"],
        ),
    )
    rob_ranks = {e["id"]: idx + 1 for idx, e in enumerate(rob_sorted)}

    # Deterministic rawCitationRank: descending max(seminal, landmark), descending seminal,
    # descending corpus count, ascending id.
    raw_sorted = sorted(
        entries,
        key=lambda e: (
            -max(
                e["citationMetrics"]["seminalCitations"],
                e["citationMetrics"]["glycoconjugateLandmarkCitations"],
            ),
            -e["citationMetrics"]["seminalCitations"],
            -e["citationMetrics"]["glycoconjugateCorpusCount"],
            e["id"],
        ),
    )
    raw_ranks = {e["id"]: idx + 1 for idx, e in enumerate(raw_sorted)}

    protocols_ranked: list[dict[str, Any]] = []
    for e in rob_sorted:
        out_e = {}
        for k, v in e.items():
            out_e[k] = v
            if k == "tierLabel":
                out_e["robustnessRank"] = rob_ranks[e["id"]]
                out_e["rawCitationRank"] = raw_ranks[e["id"]]
        protocols_ranked.append(out_e)

    # Deduplicated sources.json
    sources_map: dict[str, dict[str, Any]] = {}
    for e in protocols_ranked:
        eid = e["id"]
        for p in e["papers"]:
            nd = normalize_doi(p.get("doi"))
            noid = normalize_openalex_id(p.get("openalexId"))
            key = nd or noid or p["title"].strip().lower()
            if key not in sources_map:
                sources_map[key] = {
                    "title": p["title"],
                    "authors": p["authors"],
                    "journal": p["journal"],
                    "year": p["year"],
                    "doi": nd if nd else p.get("doi"),
                    "pmid": p.get("pmid"),
                    "openalexId": noid if noid else p.get("openalexId"),
                    "openalexUrl": p.get("openalexUrl"),
                    "pubmedUrl": p.get("pubmedUrl"),
                    "citedByCount": p["citedByCount"],
                    "isRetracted": bool(p["isRetracted"]),
                    "roles": set(),
                    "usedInProtocols": set(),
                    "notes": [],
                }
            rec = sources_map[key]
            # Keep highest verified citation count if duplicate across slices
            if p["citedByCount"] > rec["citedByCount"]:
                rec["citedByCount"] = p["citedByCount"]
            if p["isRetracted"]:
                rec["isRetracted"] = True
            if not rec.get("pmid") and p.get("pmid"):
                rec["pmid"] = p["pmid"]
            if not rec.get("pubmedUrl") and p.get("pubmedUrl"):
                rec["pubmedUrl"] = p["pubmedUrl"]
            if not rec.get("doi") and nd:
                rec["doi"] = nd
            rec["roles"].add(p["role"])
            rec["usedInProtocols"].add(eid)
            note = (p.get("note") or "").strip()
            if note and note not in rec["notes"]:
                rec["notes"].append(note)

    sources_list: list[dict[str, Any]] = []
    for rec in sources_map.values():
        sources_list.append(
            {
                "title": rec["title"],
                "authors": rec["authors"],
                "journal": rec["journal"],
                "year": rec["year"],
                "doi": rec["doi"],
                "pmid": rec["pmid"],
                "openalexId": rec["openalexId"],
                "openalexUrl": rec["openalexUrl"],
                "pubmedUrl": rec["pubmedUrl"],
                "citedByCount": rec["citedByCount"],
                "isRetracted": rec["isRetracted"],
                "roles": sorted(rec["roles"]),
                "usedInProtocols": sorted(rec["usedInProtocols"]),
                "notes": rec["notes"],
            }
        )
    sources_list.sort(key=lambda s: (-s["citedByCount"], -s["year"], s["title"].lower()))

    cat_counts = Counter(e["categoryId"] for e in protocols_ranked)
    tier_counts = Counter(str(e["tier"]) for e in protocols_ranked)
    feas_counts = Counter(
        (e.get("benchGuide") or {}).get("feasibility", "unknown") for e in protocols_ranked
    )
    retracted_count = sum(1 for s in sources_list if s["isRetracted"])

    generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    meta = {
        "title": "Glycoconjugate Protocols Atlas",
        "generatedAt": generated_at,
        "totalProtocols": len(protocols_ranked),
        "totalVerifiedPapers": len(sources_list),
        "retractedPapersFlagged": retracted_count,
        "citationSource": "OpenAlex",
        "rankingMethodology": (
            "robustnessRank orders protocols by ascending validation tier (Tier 1 Gold Standard "
            "to Tier 4 Emerging/Contested), then descending glycoconjugateLandmarkCitations, "
            "descending seminalCitations, and descending glycoconjugateCorpusCount. "
            "rawCitationRank orders strictly by descending max(seminalCitations, "
            "glycoconjugateLandmarkCitations), then descending seminalCitations."
        ),
        "categoryCounts": {
            cat_id: cat_counts.get(cat_id, 0) for _, _, cat_id in EXPECTED_SLICES
        },
        "tierCounts": {str(t): tier_counts.get(str(t), 0) for t in (1, 2, 3, 4)},
        "feasibilityCounts": {
            fk: feas_counts.get(fk, 0) for fk in VALID_FEASIBILITY_LABELS
        },
    }

    return {"meta": meta, "protocols": protocols_ranked}, sources_list


def check_existing_merged(
    expected_protocols_doc: dict[str, Any],
    expected_sources: list[dict[str, Any]],
    errors: list[str],
    warnings: list[str],
) -> None:
    if not PROTOCOLS_OUT.exists():
        warnings.append(f"Merged output not yet written: {PROTOCOLS_OUT}")
    else:
        actual = json.loads(PROTOCOLS_OUT.read_text(encoding="utf-8"))
        if actual.get("meta", {}).get("totalProtocols") != expected_protocols_doc["meta"]["totalProtocols"]:
            errors.append(
                f"data/protocols.json totalProtocols mismatch: "
                f"actual={actual.get('meta', {}).get('totalProtocols')}, "
                f"expected={expected_protocols_doc['meta']['totalProtocols']}"
            )
        if actual.get("meta", {}).get("totalVerifiedPapers") != expected_protocols_doc["meta"]["totalVerifiedPapers"]:
            errors.append(
                f"data/protocols.json totalVerifiedPapers mismatch: "
                f"actual={actual.get('meta', {}).get('totalVerifiedPapers')}, "
                f"expected={expected_protocols_doc['meta']['totalVerifiedPapers']}"
            )
        act_ids = [p.get("id") for p in actual.get("protocols", [])]
        exp_ids = [p.get("id") for p in expected_protocols_doc["protocols"]]
        if act_ids != exp_ids:
            errors.append("data/protocols.json protocol ordering/IDs differ from slices")

    if not SOURCES_OUT.exists():
        warnings.append(f"Merged bibliography not yet written: {SOURCES_OUT}")
    else:
        actual_src = json.loads(SOURCES_OUT.read_text(encoding="utf-8"))
        if not isinstance(actual_src, list) or len(actual_src) != len(expected_sources):
            errors.append(
                f"data/sources.json length mismatch: "
                f"actual={len(actual_src) if isinstance(actual_src, list) else type(actual_src).__name__}, "
                f"expected={len(expected_sources)}"
            )


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate and merge glycoconjugate atlas slices.")
    parser.add_argument(
        "--check-only",
        action="store_true",
        help="Validate slices (and existing merged outputs if present) without writing files.",
    )
    parser.add_argument(
        "--verify-live",
        action="store_true",
        help="Run live batch DOI cross-verification via OpenAlex CLI (requires network).",
    )
    parser.add_argument(
        "--strict-spelling",
        action="store_true",
        help="Treat British spelling audit hits as errors rather than warnings.",
    )
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []

    print("1. Loading and validating 5 slice files...")
    entries_with_files = load_and_validate_slices(
        errors, warnings, strict_spelling=args.strict_spelling
    )
    print(f"   Loaded {len(entries_with_files)} protocol entries.")

    if args.verify_live and entries_with_files:
        print("2. Cross-verifying papers against live OpenAlex via CLI...")
        try:
            queried, matched = verify_papers_live_openalex(entries_with_files, errors, warnings)
            print(f"   Verified {matched}/{queried} unique papers against live OpenAlex.")
        except Exception as exc:
            errors.append(f"Live OpenAlex verification failed: {exc}")
    else:
        print("2. Skipping live OpenAlex network verification (pass --verify-live to enable).")

    merged_doc = None
    sources_list = None
    if not errors and len(entries_with_files) == sum(c for _, c, _ in EXPECTED_SLICES):
        merged_doc, sources_list = compute_rankings_and_merge(entries_with_files)
        if args.check_only:
            print("3. Checking existing merged outputs (if present)...")
            check_existing_merged(merged_doc, sources_list, errors, warnings)

    if warnings:
        print(f"\nWARNINGS ({len(warnings)}):")
        for w in warnings:
            print(f"  [WARN] {w}")

    if errors:
        print(f"\nERRORS ({len(errors)}):")
        for e in errors:
            print(f"  [ERR]  {e}")
        return 1

    if args.check_only:
        assert merged_doc is not None and sources_list is not None
        print(
            f"\nCHECK PASSED: {merged_doc['meta']['totalProtocols']} protocols, "
            f"{merged_doc['meta']['totalVerifiedPapers']} unique papers, "
            f"{merged_doc['meta']['retractedPapersFlagged']} retracted flagged, "
            f"0 errors, {len(warnings)} warning(s)."
        )
        return 0

    assert merged_doc is not None and sources_list is not None
    PROTOCOLS_OUT.write_text(json.dumps(merged_doc, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    SOURCES_OUT.write_text(json.dumps(sources_list, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"\nMERGE COMPLETE:\n"
        f"  - Wrote {PROTOCOLS_OUT} ({merged_doc['meta']['totalProtocols']} protocols, "
        f"tiers={merged_doc['meta']['tierCounts']})\n"
        f"  - Wrote {SOURCES_OUT} ({merged_doc['meta']['totalVerifiedPapers']} unique papers, "
        f"retracted={merged_doc['meta']['retractedPapersFlagged']})\n"
        f"  - 0 errors, {len(warnings)} warning(s)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
