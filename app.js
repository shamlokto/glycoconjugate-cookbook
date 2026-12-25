/* The Glycoconjugate Cookbook — Consolidated Bench Protocol Reference */
(function () {
  'use strict';

  var CHAPTERS = [
    {
      num: 1,
      id: 'classical-chemical',
      tabLabel: 'Ch. 1: Classical',
      title: 'Classical Chemical Conjugation',
      shortDesc: 'Workhorse covalent chemistries powering nearly all licensed pediatric and adult glycoconjugate vaccines worldwide.',
      whenToUse: 'Use this chapter when manufacturing high-yield, scalable antibacterial polysaccharide–protein conjugates with established GMP and regulatory precedent (e.g., Prevnar-, Hib-, Menveo-, and PedvaxHIB-class vaccines).',
      guardrail: 'Most classical methods modify multiple sites along the polysaccharide chain—trading strict site homogeneity for yield, stability, and decades of clinical safety data. Watch pH pulses on O-acetylated serotypes.',
      guardrailClass: 'alert-teal'
    },
    {
      num: 2,
      id: 'site-selective',
      tabLabel: 'Ch. 2: Site-Selective',
      title: 'Site-Selective & Bioorthogonal Conjugation',
      shortDesc: 'Precision chemoselective ligations engineered to preserve carrier T-cell epitopes and eliminate random crosslinking.',
      whenToUse: 'Use this chapter when reproducible glycan-to-protein ratios, minimal carrier epitope masking, or chemically uniform glycoproteins are required—including SPAAC/eCRM197 vaccine candidates and total chemical protein synthesis.',
      guardrail: 'Many bioorthogonal routes require prior installation of a non-canonical amino acid (e.g., pAMF), aldehyde, thiol, or thioester handle on the protein carrier before coupling.',
      guardrailClass: 'alert-info'
    },
    {
      num: 3,
      id: 'in-vivo-bioconjugation',
      tabLabel: 'Ch. 3: In Vivo',
      title: 'In Vivo Bioconjugation & Glycoengineering',
      shortDesc: 'Genetic systems that assemble glycoconjugates or uniform glycoproteins directly inside living bacterial or eukaryotic hosts.',
      whenToUse: 'Use this chapter when eliminating separate polysaccharide purification and chemical activation steps is paramount, allowing single-fermentation production of defined bioconjugate vaccines or humanized therapeutic glycoproteins.',
      guardrail: '<strong>Reducing-end specificity rule:</strong> Compare <em>PglB</em> (strictly requires a C2-acetamido reducing-end sugar such as GlcNAc, GalNAc, or Bac) against <em>PglS</em> (the <em>Acinetobacter</em> O-OST that unlocks direct in vivo transfer of <em>Streptococcus pneumoniae</em> capsular polysaccharides with a glucose reducing end).',
      guardrailClass: 'alert-teal'
    },
    {
      num: 4,
      id: 'chemoenzymatic',
      tabLabel: 'Ch. 4: Chemoenzymatic',
      title: 'Chemoenzymatic & Cell-Free Enzymatic',
      shortDesc: 'Enzyme-catalyzed glycan remodeling, polymerase synthesis, and site-specific peptide ligations under gentle aqueous conditions.',
      whenToUse: 'Use this chapter when acid- or base-labile O-acetyl/sialic-acid epitopes must be preserved, toxic activating reagents (CNBr, NaBH3CN) must be avoided, or precise homogeneous antibody/protein remodeling is required.',
      guardrail: 'Near-neutral aqueous catalysis minimizes epimerization and O-acetyl loss; watch enzyme cofactor requirements (e.g., Ca<sup>2+</sup>, Mg<sup>2+</sup>/Mn<sup>2+</sup>, nucleotide sugars) and oxazoline hydrolysis rates.',
      guardrailClass: 'alert-info'
    },
    {
      num: 5,
      id: 'modular-frontier',
      tabLabel: 'Ch. 5: Modular & Frontier',
      title: 'Modular, Nanoparticle & Frontier Platforms',
      shortDesc: 'Synthetic oligosaccharide assembly, high-affinity non-covalent complexes (MAPS), OMVs/nanoparticles, liposomes, and emerging ribosomal systems.',
      whenToUse: 'Use this chapter when exploring defined synthetic epitopes (Quimi-Hib), modular affinity presentation without covalent crosslinking, self-adjuvanted vesicles/VLPs, or early-stage translational platforms.',
      guardrail: '<strong>Evidence &amp; retraction notice:</strong> This chapter spans both a licensed synthetic vaccine (Quimi-Hib) and contested/early-stage concepts. Direct ribosomal incorporation explicitly separates the <strong>retracted 2004 in vivo GCE claim</strong> from modern verified cell-free Flexizyme/FIT peptide translation.',
      guardrailClass: 'alert-warn'
    }
  ];

  var CHAPTER_BY_ID = {};
  CHAPTERS.forEach(function (c) { CHAPTER_BY_ID[c.id] = c; });

  var CHAPTER_IDS = CHAPTERS.map(function (c) { return c.id; });
  var ALL_TABS = ['concepts', 'toc'].concat(CHAPTER_IDS).concat(['ranking', 'bibliography']);

  var FEASIBILITY_META = {
    'microbiology-lab-ready': {
      short: 'Bench Ready',
      label: 'Bench Ready (Microbiology Lab)',
      cls: 'feas-ready'
    },
    'biochem-core-needed': {
      short: 'Biochem Core',
      label: 'Biochem / Protein-Eng Core',
      cls: 'feas-core'
    },
    'synthetic-chem-specialist': {
      short: 'Synth. Chem',
      label: 'Synthetic Chemistry Specialist',
      cls: 'feas-spec'
    }
  };

  var CARRIER_PRESETS = {
    crm197: { label: 'CRM197 — 58.4 kDa', mw: 58.4 },
    tt: { label: 'Tetanus Toxoid — 150 kDa', mw: 150.0 },
    epa: { label: 'EPA — 66.7 kDa', mw: 66.7 },
    bsa: { label: 'BSA — 66.5 kDa', mw: 66.5 },
    custom: { label: 'Custom MW…', mw: null }
  };

  var ROUTE_SOURCE_MAP = {
    native_cps: {
      'reductive-amination': true, 'cdap-cyanylation': true, 'cnbr-adh': true,
      'carbodiimide-edc': true, 'thioether-sidea': true, 'squarate': true,
      'acyl-azide-ime': true, 'diazonium': true, 'click-cuaac-spaac': true,
      'oxime-hydrazone': true, 'tyr-plp': true, 'iedda': true,
      'sortase-a-transpeptidation': true, 'microbial-transglutaminase-conjugation': true,
      'fge-aldehyde-tag-hips': true, 'peptide-asparaginyl-ligase-lpla': true,
      'maps-affinity-coupling': true, 'vlp-protein-nanoparticle': true, 'leps-liposomal': true
    },
    ecoli_pathway: {
      'pglb-n-linked-ost': true, 'pgls-o-linked-ost': true, 'pgll-o-linked-ost': true,
      'cytoplasmic-n-glycosyltransferases': true, 'geomv-gmma': true,
      'cell-free-glycoprotein-synthesis-ivax': true
    },
    synthetic_oligo: {
      'synthetic-oligosaccharide-aga': true, 'squarate': true, 'acyl-azide-ime': true,
      'oxime-hydrazone': true, 'click-cuaac-spaac': true, 'ncl-epl': true,
      'iedda': true, 'cysteine-dha': true, 'thiol-ene-radical': true,
      'opme-capsular-polymerase': true, 'engase-glycosynthase-remodeling': true,
      'self-adjuvanting-glycolipid': true, 'ribosomal-incorporation-gce-fit': true
    }
  };

  var GLACNAC_PREFERRED_IDS = {
    'pglb-n-linked-ost': true,
    'pgll-o-linked-ost': true,
    'cytoplasmic-n-glycosyltransferases': true,
    'cell-free-glycoprotein-synthesis-ivax': true,
    'engase-glycosynthase-remodeling': true
  };

  var UNIVERSAL_QC_ITEMS = [
    {
      id: 'gel-western',
      assay: 'Identity & Shift',
      method: 'SDS-PAGE (4–12% or 3–8% Tris-Acetate) + Coomassie & anti-CPS Western blot',
      target: 'Clear upward smear/shift vs. unconjugated carrier; dual protein + glycan reactivity',
      action: 'Confirm coupling worked before investing in quantification assays.'
    },
    {
      id: 'total-sac',
      assay: 'Total Saccharide',
      method: 'Phenol–sulfuric acid (490 nm) or anthrone (620 nm) vs. homologous PS standard',
      target: 'Linear standard curve (R² ≥ 0.99); reproducible recovery across replicates',
      action: 'Run unconjugated carrier blank at matched protein concentration to subtract background.'
    },
    {
      id: 'total-prot',
      assay: 'Total Protein',
      method: 'BCA assay (preferred over Bradford for glycoproteins) vs. BSA/carrier standard',
      target: 'PS:Protein mass ratio (w/w) typically 0.5–1.5 for antibacterial conjugates',
      action: 'If < 0.3, check activation/pH; if > 2.5, verify free PS was fully removed.'
    },
    {
      id: 'free-ps',
      assay: 'Free (Unbound) PS',
      method: 'DOC/HCl precipitation (carrier precipitates; free PS stays soluble) or 100 kDa Amicon filtrate + saccharide assay',
      target: 'PASS: < 15% free PS · BORDERLINE: 15–20% · FAIL: > 20%',
      action: 'If > 20%, perform extra SEC/diafiltration/TFF cycle or verify linkage hydrolysis.'
    },
    {
      id: 'endotoxin-sterile',
      assay: 'Endotoxin & Sterility',
      method: 'LAL (kinetic chromogenic or gel-clot) + 0.22 µm low-protein-binding sterile filtration',
      target: '< 10 EU per mouse dose (stricter for E. coli-derived preps); crystal-clear filtrate',
      action: 'If ≥ 10 EU/dose, deplete with Triton X-114 phase separation or polymyxin B / Mustang E.'
    }
  ];

  var LAB_PANTRY_ITEMS = [
    {
      id: 'acetate-55',
      title: '0.1 M Sodium Acetate, pH 5.5',
      tag: 'BUFFER · 500 mL · PERIODATE OXIDATION & MILD COUPLING',
      recipe: 'Dissolve 6.80 g sodium acetate trihydrate (MW 136.08) — or 4.10 g anhydrous (MW 82.03) — in 450 mL ultrapure water. Titrate to pH 5.50 with glacial acetic acid, bring to 500 mL, and 0.22 µm filter.',
      storage: 'Store at room temperature or 4 °C for up to 1 month (discard if cloudy).',
      cls: 'pantry-teal',
      copyText: '0.1 M Sodium Acetate, pH 5.5 (500 mL): 6.80 g NaOAc·3H2O (or 4.10 g anhydrous) in 450 mL ultrapure water, titrate to pH 5.50 with glacial acetic acid, bring to 500 mL, 0.22 µm filter.'
    },
    {
      id: 'mes-55',
      title: '0.1 M MES, pH 5.5',
      tag: 'BUFFER · 500 mL · EDC / ADH CARBODIIMIDE COUPLING',
      recipe: 'Dissolve 10.66 g MES monohydrate (MW 213.25) — or 9.76 g free acid (MW 195.24) — in 450 mL ultrapure water. Adjust to pH 5.50 with 1–5 M NaOH, bring to 500 mL, and 0.22 µm filter.',
      storage: 'Store at 4 °C protected from light for up to 2 months (avoid autoclaving).',
      cls: 'pantry-teal',
      copyText: '0.1 M MES, pH 5.5 (500 mL): 10.66 g MES·H2O (or 9.76 g anhydrous) in 450 mL ultrapure water, adjust to pH 5.50 with 1–5 M NaOH, bring to 500 mL, 0.22 µm filter.'
    },
    {
      id: 'phosphate-pbs',
      title: '0.1 M Sodium Phosphate pH 7.2 & 1× PBS pH 7.4',
      tag: 'BUFFER · AMINE-FREE CONJUGATION & MOUSE FORMULATION',
      recipe: '0.1 M Na-Phosphate pH 7.2 (500 mL): 3.55 g anhydrous Na₂HPO₄ (or 6.70 g heptahydrate) + 3.45 g NaH₂PO₄·H₂O in 500 mL ultrapure water; adjust pH to 7.20. 1× PBS pH 7.4 (1 L): 8.0 g NaCl, 0.2 g KCl, 1.44 g Na₂HPO₄, 0.24 g KH₂PO₄; adjust to pH 7.40, bring to 1 L, autoclave or 0.22 µm filter.',
      storage: 'Store at RT (use endotoxin-free water/stocks for in vivo immunization doses).',
      caution: 'CRITICAL: NO Tris and NO glycine! Primary amines quench aldehydes, active esters, CDAP, and carbodiimides.',
      cls: 'pantry-warn',
      copyText: '0.1 M Na-Phosphate pH 7.2 (500 mL): 3.55 g Na2HPO4 + 3.45 g NaH2PO4·H2O in 500 mL water. 1x PBS pH 7.4 (1 L): 8.0 g NaCl, 0.2 g KCl, 1.44 g Na2HPO4, 0.24 g KH2PO4. NO Tris / NO glycine!'
    },
    {
      id: 'borate-90',
      title: '0.1 M Sodium Borate, pH 9.0–9.5',
      tag: 'BUFFER · 500 mL · CDAP & SQUARATE COUPLING',
      recipe: 'Dissolve 3.09 g boric acid (H₃BO₃, MW 61.83) in 450 mL ultrapure water. Titrate to pH 9.0–9.5 with 5 M NaOH, bring to 500 mL, and 0.22 µm filter.',
      storage: 'Store tightly capped at room temperature for up to 1 month (pH drifts slowly with CO₂).',
      cls: 'pantry-teal',
      copyText: '0.1 M Sodium Borate, pH 9.0–9.5 (500 mL): 3.09 g H3BO3 in 450 mL ultrapure water, titrate to pH 9.0–9.5 with 5 M NaOH, bring to 500 mL, 0.22 µm filter.'
    },
    {
      id: 'cdap-tea',
      title: 'CDAP (100 mg/mL in anhydrous ACN) + 0.2 M TEA',
      tag: 'ACTIVATOR STOCK · PREPARE FRESH',
      recipe: 'CDAP stock: Weigh 10.0 mg CDAP (MW 234.99) in a dry screw-cap tube and dissolve in 100 µL anhydrous acetonitrile (ACN). 0.2 M TEA (10 mL): Mix 279 µL neat triethylamine (MW 101.19, d = 0.726 g/mL) into 9.72 mL ultrapure water inside a fume hood.',
      storage: 'CDAP: desiccate at −20 °C; make ACN solution fresh immediately before activation. 0.2 M TEA: cap tightly, RT up to 1 week.',
      caution: 'Keep total ACN ≤ 10% (v/v) during protein addition; handle TEA in a chemical fume hood.',
      cls: 'pantry-warn',
      copyText: 'CDAP (100 mg/mL): 10.0 mg CDAP in 100 uL anhydrous ACN (fresh). 0.2 M TEA (10 mL): 279 uL neat triethylamine + 9.72 mL ultrapure water (fume hood).'
    },
    {
      id: 'adh-05m',
      title: '0.5 M ADH (Adipic Acid Dihydrazide)',
      tag: 'SPACER STOCK · 10 mL · EDC DERIVATIZATION',
      recipe: 'Dissolve 871 mg ADH (MW 174.20) in 8 mL of 0.1 M MES pH 5.5 (warm gently at 37 °C if slow to dissolve). Re-check and adjust pH to 5.50 with 1 M HCl, then bring to 10 mL total.',
      storage: 'Aliquot and store at −20 °C for up to 3 months (warm slightly to redissolve crystals).',
      cls: 'pantry-teal',
      copyText: '0.5 M ADH (10 mL): 871 mg adipic acid dihydrazide (MW 174.20) in 8 mL 0.1 M MES pH 5.5, re-adjust pH to 5.50 with 1 M HCl, bring to 10 mL.'
    },
    {
      id: 'phenol-anthrone',
      title: 'Phenol–Sulfuric Acid (5%) & Anthrone (0.2%)',
      tag: 'TOTAL SACCHARIDE ASSAYS · 490 nm / 620 nm',
      recipe: '5% Phenol: Dissolve 5.0 g crystalline phenol (or 5.6 mL 90% liquefied phenol) in 100 mL ultrapure water + separate bottle of conc. H₂SO₄ (95–98%). 0.2% Anthrone: Dissolve 200 mg anthrone in 100 mL ice-cold conc. H₂SO₄ (add slowly in fume hood).',
      storage: '5% phenol: amber bottle, 4 °C (months). 0.2% anthrone: prepare fresh on ice, use same day.',
      caution: 'Corrosive fume-hood reagents! Phenol causes chemical burns; always add acid safely and wear face shield + nitrile gloves.',
      cls: 'pantry-warn',
      copyText: '5% Phenol: 5.0 g phenol in 100 mL water (+ conc. H2SO4, read 490 nm). 0.2% Anthrone: 200 mg anthrone in 100 mL ice-cold conc. H2SO4 (fresh on ice, read 620 nm). Fume hood + corrosive PPE!'
    },
    {
      id: 'hestrin-oacetyl',
      title: 'Hestrin Hydroxylamine / FeCl₃ (O-Acetyl Assay)',
      tag: 'O-ACETYL PRESERVATION · 540 nm',
      recipe: 'Stock A: 2 M NH₂OH·HCl (1.39 g / 10 mL water). Stock B: 3.5 M NaOH (1.40 g / 10 mL water). Alkaline hydroxylamine: mix A:B 1:1 fresh right before assay. Acid stop: 4 M HCl (1 vol conc. HCl + 2 vol water). Color reagent: 0.37 M FeCl₃ (1.00 g FeCl₃·6H₂O in 10 mL 0.1 M HCl).',
      storage: 'Individual stocks A, B, and FeCl₃ keep 1 month at 4 °C (amber for FeCl₃); mix A:B fresh each run.',
      cls: 'pantry-teal',
      copyText: 'Hestrin Assay: 2 M NH2OH·HCl (1.39 g/10 mL) + 3.5 M NaOH (1.40 g/10 mL) mixed 1:1 fresh; stop with 4 M HCl; develop with 0.37 M FeCl3 (1.00 g FeCl3·6H2O / 10 mL 0.1 M HCl); read 540 nm vs AChCl.'
    }
  ];

  var TIER_META = {
    1: { short: 'Tier 1', label: 'Tier 1: Clinically Validated Gold Standard', cls: 'tier1', desc: 'Licensed human vaccines or multi-decade GMP industrial validation with robust immunogenicity and safety datasets.' },
    2: { short: 'Tier 2', label: 'Tier 2: Broadly Validated & Clinical-Stage', cls: 'tier2', desc: 'Widely reproduced across independent laboratories, active clinical-stage candidates, or foundational historical platforms.' },
    3: { short: 'Tier 3', label: 'Tier 3: Preclinically Validated & Specialized', cls: 'tier3', desc: 'Strong animal/preclinical proof-of-concept and specialized glycoprotein synthesis, with narrower or earlier translational validation.' },
    4: { short: 'Tier 4', label: 'Tier 4: Emerging, Early Proof-of-Concept & Contested', cls: 'tier4', desc: 'Early-stage proof-of-concept, niche scope, manufacturing barriers, or historically retracted/contested foundational claims.' }
  };

  var HARSH_PH_IDS = {
    'cnbr-adh': true,
    'cdap-cyanylation': true,
    'squarate': true,
    'diazonium': true,
    'acyl-azide-ime': true,
    'thioether-sidea': true,
    'click-cuaac-spaac': true,
    'maps-affinity-coupling': true,
    'synthetic-oligosaccharide-aga': true,
    'self-adjuvanting-glycolipid': true
  };

  var STORAGE_PREFIX = 'glyco_cookbook_v1:';

  var state = {
    meta: null,
    protocols: [],
    byId: {},
    sources: [],
    activeTab: 'concepts',
    activeRecipeByChapter: {},
    activeRecipeId: null,
    tocSearch: '',
    tocGoal: 'all', // all | bench-ready | tier1 | glc | site-selective | in-vivo | mild-ph
    routeLab: 'all',
    routeSource: 'all',
    routeReducing: 'all',
    routeEpitope: 'all',
    calcStoich: {
      psMass: '5',
      psMW: '100',
      carrierPreset: 'crm197',
      customMW: '60',
      massRatio: '1.0',
      method: 'cdap'
    },
    calcDose: {
      totalSac: '200',
      freeSac: '16',
      totalProt: '220',
      doseUg: '2.0',
      nMice: '10',
      injVolUl: '100'
    },
    chartMetric: 'glycoconjugateLandmarkCitations',
    chartScale: 'linear',
    indexSort: 'robustness', // robustness | citations | year | alpha
    indexTier: 'all',
    indexGlc: false,
    compareSlots: [],
    timelineTier: 'all',
    timelineCategory: 'all',
    inventorSearch: '',
    bibSearch: '',
    bibSort: 'citedByCount',
    bibRetractedOnly: false,
    pendingScrollToCompare: false,
    pendingScrollToInventors: false
  };

  var els = {};

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeHtml(input) {
    var raw = String(input == null ? '' : input);
    if (!raw) return '';
    var allowed = { EM: true, STRONG: true, SUP: true, SUB: true, CODE: true };
    if (typeof DOMParser !== 'undefined') {
      try {
        var doc = new DOMParser().parseFromString('<div>' + raw + '</div>', 'text/html');
        var root = doc.body.firstChild;
        if (!root) return escapeHtml(raw);
        var walk = function (node) {
          var out = '';
          for (var i = 0; i < node.childNodes.length; i++) {
            var child = node.childNodes[i];
            if (child.nodeType === 3) {
              out += escapeHtml(child.nodeValue);
            } else if (child.nodeType === 1) {
              var tag = child.tagName.toUpperCase();
              if (tag === 'SCRIPT' || tag === 'STYLE') continue;
              var inner = walk(child);
              if (allowed[tag]) {
                var lc = tag.toLowerCase();
                out += '<' + lc + '>' + inner + '</' + lc + '>';
              } else {
                out += inner;
              }
            }
          }
          return out;
        };
        return walk(root);
      } catch (e) {}
    }
    return escapeHtml(raw).replace(/&lt;(\/?)(em|strong|sup|sub|code)&gt;/gi, '<$1$2>');
  }

  function decodeEntities(str) {
    var raw = String(str == null ? '' : str);
    if (!raw || raw.indexOf('&') === -1) return raw;
    if (typeof DOMParser !== 'undefined') {
      try {
        var doc = new DOMParser().parseFromString('<div>' + raw + '</div>', 'text/html');
        if (doc.body && doc.body.firstChild) return doc.body.firstChild.textContent || '';
      } catch (e) {}
    }
    var map = {
      '&alpha;': 'α', '&beta;': 'β', '&gamma;': 'γ', '&Delta;': 'Δ',
      '&delta;': 'δ', '&mu;': 'μ', '&deg;': '°', '&ne;': '≠',
      '&times;': '×', '&ndash;': '–', '&mdash;': '—', '&amp;': '&',
      '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'"
    };
    return raw.replace(/&[a-zA-Z0-9#]+;/g, function (ent) {
      return Object.prototype.hasOwnProperty.call(map, ent) ? map[ent] : ent;
    });
  }

  function stripTags(input) {
    var raw = String(input == null ? '' : input);
    if (!raw) return '';
    if (typeof DOMParser !== 'undefined') {
      try {
        var doc = new DOMParser().parseFromString('<div>' + raw + '</div>', 'text/html');
        if (doc.body && doc.body.firstChild) return doc.body.firstChild.textContent || '';
      } catch (e) {}
    }
    return decodeEntities(raw.replace(/<[^>]+>/g, ''));
  }

  function safeUrl(url) {
    var s = String(url || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    return '#';
  }

  function fmtNum(n) {
    var num = Number(n);
    if (!isFinite(num)) return '—';
    return num.toLocaleString('en-US');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function hasRetracted(p) {
    return Array.isArray(p.papers) && p.papers.some(function (r) { return !!r.isRetracted; });
  }

  function isMildPhFriendly(p) {
    return !HARSH_PH_IDS[p.id];
  }

  function glcBadge(val) {
    if (val === true) return '<span class="badge badge-ok" title="Directly compatible with glucose at the reducing end">Glc-End: Yes</span>';
    if (val === 'conditional') return '<span class="badge badge-cond" title="Conditional compatibility — check caveats">Glc-End: Conditional</span>';
    return '<span class="badge badge-no" title="Not directly compatible with glucose at the reducing end">Glc-End: No</span>';
  }

  function tierBadge(tier) {
    var tm = TIER_META[tier] || TIER_META[4];
    return '<span class="badge badge-' + tm.cls + '">' + escapeHtml(tm.short) + '</span>';
  }

  function getFeasibility(p) {
    var bg = p && p.benchGuide;
    return (bg && bg.feasibility) ? bg.feasibility : 'biochem-core-needed';
  }

  function feasibilityBadge(p, useFull) {
    var bg = p && p.benchGuide;
    var key = getFeasibility(p);
    var fm = FEASIBILITY_META[key] || FEASIBILITY_META['biochem-core-needed'];
    var txt = useFull ? ((bg && bg.feasibilityLabel) || fm.label) : fm.short;
    return '<span class="badge badge-' + fm.cls + '" title="' + escapeHtml((bg && bg.feasibilityNote) || fm.label) + '">' + escapeHtml(txt) + '</span>';
  }

  function getUniversalQcState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_PREFIX + '_universal_qc');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveUniversalQcState(ids) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + '_universal_qc', JSON.stringify(ids));
    } catch (e) {}
  }

  function shortDuration(dur) {
    var txt = stripTags(dur || '').trim();
    var m = txt.match(/^[^(;,.]+/);
    return (m ? m[0] : txt).trim();
  }

  function getChecklistState(recipeId) {
    try {
      var raw = window.localStorage.getItem(STORAGE_PREFIX + recipeId);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            materials: Array.isArray(parsed.materials) ? parsed.materials : [],
            steps: Array.isArray(parsed.steps) ? parsed.steps : []
          };
        }
      }
    } catch (e) {}
    return { materials: [], steps: [] };
  }

  function saveChecklistState(recipeId, data) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + recipeId, JSON.stringify(data));
    } catch (e) {}
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      els.toast.hidden = true;
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  function getChapterRecipes(chapterId) {
    return state.protocols
      .filter(function (p) { return p.categoryId === chapterId; })
      .sort(function (a, b) { return a.robustnessRank - b.robustnessRank; });
  }

  function protocolToMarkdown(p) {
    var m = p.mechanism || {};
    var cm = p.citationMetrics || {};
    var pr = p.protocol || {};
    var ch = CHAPTER_BY_ID[p.categoryId] || { num: 0, title: p.categoryLabel };
    var lines = [];
    lines.push('# ' + stripTags(p.name));
    lines.push('');
    lines.push('- **Chapter:** Chapter ' + ch.num + ' — ' + ch.title);
    lines.push('- **Recipe:** #' + pad2(p.robustnessRank) + ' of ' + state.protocols.length);
    lines.push('- **Tier:** ' + p.tierLabel);
    if (p.benchGuide && p.benchGuide.feasibilityLabel) {
      lines.push('- **Lab Feasibility:** ' + p.benchGuide.feasibilityLabel + ' — ' + stripTags(p.benchGuide.feasibilityNote || ''));
    }
    lines.push('- **Ranks:** Robustness #' + p.robustnessRank + ' | Pure Citations #' + p.rawCitationRank);
    lines.push('- **Clinical Status:** ' + stripTags(p.clinicalStatus));
    lines.push('- **Citations (OpenAlex, ' + (cm.retrievedDate || '') + '):** Landmark ' + fmtNum(cm.glycoconjugateLandmarkCitations) + ' | Seminal ' + fmtNum(cm.seminalCitations) + ' | Corpus ' + fmtNum(cm.glycoconjugateCorpusCount));
    lines.push('');
    if (hasRetracted(p)) {
      lines.push('> **RETRACTION WARNING:** This entry cites a retracted paper. See References and Caveats below.');
      lines.push('');
    }
    lines.push('## Overview');
    lines.push(stripTags(p.summary));
    lines.push('');
    lines.push('## Reaction Profile');
    lines.push('- **Linkage Type:** ' + stripTags(m.linkageType));
    lines.push('- **Reactive Groups:** ' + stripTags(m.reactiveGroups));
    lines.push('- **Stoichiometry Control:** ' + stripTags(m.stoichiometryControl));
    lines.push('- **Reducing-End Constraint:** ' + stripTags(m.reducingEndConstraint));
    lines.push('- **Glucose Reducing-End Compatible:** ' + m.compatibleWithGlucoseReducingEnd);
    lines.push('- **pH / O-Acetyl Sensitivity:** ' + stripTags(m.phSensitivity));
    lines.push('');
    lines.push('## Bench Protocol');
    lines.push(stripTags(pr.overview));
    lines.push('');
    lines.push('- **Scale:** ' + stripTags(pr.scale));
    lines.push('- **Duration:** ' + stripTags(pr.duration));
    lines.push('');
    lines.push('### Reagents & Materials');
    (pr.materials || []).forEach(function (x) { lines.push('- [ ] ' + stripTags(x)); });
    lines.push('');
    var bg = p.benchGuide;
    if (bg) {
      if (Array.isArray(bg.prerequisiteSkills) && bg.prerequisiteSkills.length) {
        lines.push('### Prerequisite Skills');
        bg.prerequisiteSkills.forEach(function (x) { lines.push('- ' + stripTags(x)); });
        lines.push('');
      }
      if (Array.isArray(bg.equipmentNeeded) && bg.equipmentNeeded.length) {
        lines.push('### Equipment Needed');
        bg.equipmentNeeded.forEach(function (x) { lines.push('- ' + stripTags(x)); });
        lines.push('');
      }
      if (Array.isArray(bg.reagentRecipes) && bg.reagentRecipes.length) {
        lines.push('### Fresh Stock Recipes');
        bg.reagentRecipes.forEach(function (rr) {
          lines.push('- **' + stripTags(rr.name) + ':** ' + stripTags(rr.recipe));
        });
        lines.push('');
      }
      if (bg.workedExample) {
        lines.push('### Worked Bench Example: ' + stripTags(bg.workedExample.title));
        (bg.workedExample.inputs || []).forEach(function (inp) { lines.push('- ' + stripTags(inp)); });
        lines.push('');
        lines.push(stripTags(bg.workedExample.summary));
        lines.push('');
        lines.push('- **Expected Yield & Ratio:** ' + stripTags(bg.workedExample.expectedYield));
        lines.push('');
      }
    }
    lines.push('### Step-by-Step Procedure');
    (pr.steps || []).forEach(function (st) {
      lines.push(st.step + '. **' + stripTags(st.title) + '** (' + stripTags(st.conditions) + ')');
      lines.push('   ' + stripTags(st.details));
    });
    lines.push('');
    lines.push('### Workup & Purification');
    (pr.purification || []).forEach(function (x) { lines.push('- ' + stripTags(x)); });
    lines.push('');
    lines.push('### Analytical QC & Characterization');
    (pr.characterization || []).forEach(function (x) { lines.push('- ' + stripTags(x)); });
    lines.push('');
    lines.push('### Critical Controls');
    (pr.criticalControls || []).forEach(function (x) { lines.push('- ' + stripTags(x)); });
    lines.push('');
    if (bg) {
      if (Array.isArray(bg.whatSuccessLooksLike) && bg.whatSuccessLooksLike.length) {
        lines.push('### What Success Looks Like');
        bg.whatSuccessLooksLike.forEach(function (x) { lines.push('- [ ] ' + stripTags(x)); });
        lines.push('');
      }
      if (Array.isArray(bg.troubleshooting) && bg.troubleshooting.length) {
        lines.push('### Troubleshooting');
        lines.push('| Problem | Likely Cause | Fix |');
        lines.push('| --- | --- | --- |');
        bg.troubleshooting.forEach(function (tr) {
          lines.push('| ' + stripTags(tr.problem).replace(/\|/g, '\\|') + ' | ' + stripTags(tr.likelyCause).replace(/\|/g, '\\|') + ' | ' + stripTags(tr.fix).replace(/\|/g, '\\|') + ' |');
        });
        lines.push('');
      }
      if (Array.isArray(bg.safetyNotes) && bg.safetyNotes.length) {
        lines.push('### Bench Safety & Endotoxin Notes');
        bg.safetyNotes.forEach(function (x) { lines.push('- ' + stripTags(x)); });
        lines.push('');
      }
    }
    lines.push('### Strengths');
    (p.pros || []).forEach(function (x) { lines.push('- ' + stripTags(x)); });
    lines.push('');
    lines.push('### Trade-offs & Limitations');
    (p.cons || []).forEach(function (x) { lines.push('- ' + stripTags(x)); });
    lines.push('');
    lines.push('### Caveats');
    lines.push(stripTags(p.caveats));
    lines.push('');
    lines.push('## Verified References');
    (p.papers || []).forEach(function (r) {
      var flag = r.isRetracted ? ' [RETRACTED]' : '';
      var linkParts = [];
      if (r.doi) linkParts.push('[DOI: ' + r.doi + '](https://doi.org/' + r.doi + ')');
      if (r.pubmedUrl && r.pmid) linkParts.push('[PubMed (' + r.pmid + ')](' + r.pubmedUrl + ')');
      if (r.openalexUrl) linkParts.push('[OpenAlex](' + r.openalexUrl + ')');
      linkParts.push('Citations: ' + r.citedByCount);
      lines.push('- **' + r.title + '**' + flag + ' — ' + r.authors + ' (*' + r.journal + '*, ' + r.year + '). ' + linkParts.join(' | '));
    });
    return lines.join('\n');
  }

  /* =================================================================
     NAVIGATION & HASH ROUTING
     ================================================================= */
  function parseHash() {
    var h = (window.location.hash || '').replace(/^#/, '').trim();
    if (!h || h === 'concepts') return { tab: 'concepts', recipeId: null };
    if (h === 'toc' || h === 'overview') return { tab: 'toc', recipeId: null };
    if (h.indexOf('recipe/') === 0) {
      var rid = decodeURIComponent(h.slice('recipe/'.length));
      var p = state.byId[rid];
      if (p) return { tab: p.categoryId, recipeId: p.id };
      return { tab: 'concepts', recipeId: null };
    }
    if (h.indexOf('chapter/') === 0) {
      var cid = h.slice('chapter/'.length);
      if (CHAPTER_BY_ID[cid]) return { tab: cid, recipeId: null };
    }
    if (CHAPTER_BY_ID[h]) return { tab: h, recipeId: null };
    if (h === 'ranking') return { tab: 'ranking', recipeId: null, scrollTo: null };
    if (h === 'compare') return { tab: 'ranking', recipeId: null, scrollTo: 'compare' };
    if (h === 'bibliography') return { tab: 'bibliography', recipeId: null, scrollTo: null };
    if (h === 'inventors') return { tab: 'bibliography', recipeId: null, scrollTo: 'inventors' };
    return { tab: 'concepts', recipeId: null };
  }

  function navigateToRecipe(recipeId) {
    var p = state.byId[recipeId];
    if (!p) return;
    state.activeRecipeByChapter[p.categoryId] = p.id;
    state.activeRecipeId = p.id;
    if (window.location.hash !== '#recipe/' + p.id) {
      try {
        history.pushState(null, '', '#recipe/' + p.id);
      } catch (e) {
        window.location.hash = 'recipe/' + p.id;
      }
    }
    activateTab(p.categoryId, { recipeId: p.id, scrollTop: true, skipHash: true });
  }

  function activateTab(tabId, opts) {
    opts = opts || {};
    if (ALL_TABS.indexOf(tabId) === -1) tabId = 'concepts';
    state.activeTab = tabId;

    var tabButtons = document.querySelectorAll('#primary-tablist .tab-btn');
    tabButtons.forEach(function (btn) {
      var isActive = btn.getAttribute('data-tab') === tabId;
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && btn.scrollIntoView) {
        try { btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) {}
      }
    });

    ALL_TABS.forEach(function (id) {
      var panel = $('panel-' + id);
      if (panel) {
        panel.hidden = (id !== tabId);
        // Ensure only ONE recipe SVG exists in DOM at a time to avoid <marker id="arr"> collisions
        if (id !== tabId && CHAPTER_BY_ID[id]) {
          panel.innerHTML = '';
        }
      }
    });

    if (CHAPTER_BY_ID[tabId]) {
      var chRecipes = getChapterRecipes(tabId);
      var targetId = opts.recipeId || state.activeRecipeByChapter[tabId] || (chRecipes[0] && chRecipes[0].id);
      if (targetId && (!state.byId[targetId] || state.byId[targetId].categoryId !== tabId)) {
        targetId = chRecipes[0] && chRecipes[0].id;
      }
      state.activeRecipeByChapter[tabId] = targetId;
      state.activeRecipeId = targetId;
      renderChapterTab(tabId, targetId);
      if (!opts.skipHash) {
        var nextHash = '#recipe/' + targetId;
        if (window.location.hash !== nextHash) {
          try { history.replaceState(null, '', nextHash); } catch (e) {}
        }
      }
    } else if (tabId === 'concepts') {
      renderConceptsTab();
      if (!opts.skipHash && window.location.hash !== '#concepts') {
        try { history.replaceState(null, '', '#concepts'); } catch (e) {}
      }
    } else if (tabId === 'toc') {
      renderTocTab();
      if (!opts.skipHash && window.location.hash !== '#toc') {
        try { history.replaceState(null, '', '#toc'); } catch (e) {}
      }
    } else if (tabId === 'ranking') {
      renderRankingTab();
      if (!opts.skipHash && window.location.hash !== '#ranking') {
        try { history.replaceState(null, '', '#ranking'); } catch (e) {}
      }
      if (state.pendingScrollToCompare) {
        state.pendingScrollToCompare = false;
        setTimeout(function () {
          var cmp = $('compare-section');
          if (cmp) cmp.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    } else if (tabId === 'bibliography') {
      renderBibliographyTab();
      if (!opts.skipHash && window.location.hash !== '#bibliography') {
        try { history.replaceState(null, '', '#bibliography'); } catch (e) {}
      }
      if (state.pendingScrollToInventors) {
        state.pendingScrollToInventors = false;
        setTimeout(function () {
          var inv = $('inventors-section');
          if (inv) inv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    }

    if (opts.scrollTop && window.scrollY > 36) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* =================================================================
     TAB 0: START HERE — CONCEPTS TO BENCH (#concepts)
     ================================================================= */
  function buildTiTdSvg() {
    var s = '';
    s += '<svg viewBox="0 0 880 288" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of Free Polysaccharide TI-2 immunity versus Glycoconjugate TD immunity">';
    s += '  <defs>';
    s += '    <marker id="ti-td-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#9F1239"/></marker>';
    s += '    <marker id="ti-td-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#0F766E"/></marker>';
    s += '    <marker id="ti-td-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#1D4ED8"/></marker>';
    s += '  </defs>';

    // Top Lane: Free Polysaccharide (TI-2)
    s += '  <rect x="12" y="10" width="856" height="114" rx="10" fill="#FFF9FA" stroke="#FECDD3" stroke-width="1.4"/>';
    s += '  <rect x="26" y="22" width="218" height="22" rx="11" fill="#FFE4E6"/>';
    s += '  <text x="135" y="37" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#9F1239">FREE POLYSACCHARIDE (TI-2)</text>';

    // Free PS chain (repeating hexagons)
    s += '  <g transform="translate(28, 66)">';
    s += '    <polygon points="10,0 20,6 20,18 10,24 0,18 0,6" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <line x1="20" y1="12" x2="26" y2="12" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <polygon points="36,0 46,6 46,18 36,24 26,18 26,6" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <line x1="46" y1="12" x2="52" y2="12" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <polygon points="62,0 72,6 72,18 62,24 52,18 52,6" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <line x1="72" y1="12" x2="78" y2="12" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <polygon points="88,0 98,6 98,18 88,24 78,18 78,6" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <text x="49" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#4E4A43">Repeating sugar epitopes</text>';
    s += '  </g>';

    // Arrow 1
    s += '  <line x1="142" y1="78" x2="188" y2="78" stroke="#9F1239" stroke-width="1.8" marker-end="url(#ti-td-arr-rose)"/>';

    // B-cell crosslinking box
    s += '  <rect x="196" y="46" width="186" height="62" rx="8" fill="#FFFFFF" stroke="#E4DFD4" stroke-width="1.4"/>';
    s += '  <circle cx="222" cy="77" r="16" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>';
    s += '  <text x="222" y="81" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#334155">B</text>';
    s += '  <text x="248" y="69" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#1A1917">B-cell BCR crosslinking</text>';
    s += '  <text x="248" y="85" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#4E4A43">No peptide for MHC-II</text>';
    s += '  <text x="248" y="99" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#9F1239">No T-cell help recruited</text>';

    // Arrow 2
    s += '  <line x1="388" y1="78" x2="438" y2="78" stroke="#9F1239" stroke-width="1.8" marker-end="url(#ti-td-arr-rose)"/>';

    // No T-cell stop box
    s += '  <rect x="446" y="46" width="166" height="62" rx="8" fill="#FFF1F2" stroke="#FECDD3" stroke-width="1.4" stroke-dasharray="5 3"/>';
    s += '  <text x="529" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="600" fill="#9F1239">Short-lived extrafollicular</text>';
    s += '  <text x="529" y="88" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#881337">No germinal center</text>';

    // Arrow 3
    s += '  <line x1="618" y1="78" x2="660" y2="78" stroke="#9F1239" stroke-width="1.8" marker-end="url(#ti-td-arr-rose)"/>';

    // Outcome TI-2
    s += '  <rect x="668" y="34" width="184" height="78" rx="8" fill="#FFFFFF" stroke="#FECDD3" stroke-width="1.6"/>';
    s += '  <text x="682" y="55" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#9F1239">OUTCOME</text>';
    s += '  <text x="682" y="72" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#1A1917">• Low-affinity IgM only</text>';
    s += '  <text x="682" y="87" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#1A1917">• No immune memory</text>';
    s += '  <text x="682" y="102" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#9F1239">• Fails in infants &lt;2 yr</text>';

    // Bottom Lane: Glycoconjugate (TD)
    s += '  <rect x="12" y="138" width="856" height="138" rx="10" fill="#F0FDFB" stroke="#99D5CF" stroke-width="1.4"/>';
    s += '  <rect x="26" y="150" width="212" height="22" rx="11" fill="#CCFBF1"/>';
    s += '  <text x="132" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#0F766E">GLYCOCONJUGATE (T-DEPENDENT)</text>';

    // Glycoconjugate icon
    s += '  <g transform="translate(26, 198)">';
    s += '    <polygon points="9,0 18,5 18,16 9,21 0,16 0,5" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <line x1="18" y1="11" x2="23" y2="11" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <polygon points="32,0 41,5 41,16 32,21 23,16 23,5" fill="#ECFDF9" stroke="#0F766E" stroke-width="1.5"/>';
    s += '    <line x1="41" y1="11" x2="54" y2="11" stroke="#1A1917" stroke-width="2" stroke-linecap="round"/>';
    s += '    <circle cx="72" cy="11" r="16" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8"/>';
    s += '    <text x="72" y="14" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="600" fill="#1D4ED8">CRM</text>';
    s += '    <text x="46" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#4E4A43">PS linked to carrier</text>';
    s += '  </g>';

    // Arrow 1
    s += '  <line x1="126" y1="209" x2="162" y2="209" stroke="#0F766E" stroke-width="1.8" marker-end="url(#ti-td-arr-teal)"/>';

    // B-cell uptake box
    s += '  <rect x="170" y="178" width="166" height="68" rx="8" fill="#FFFFFF" stroke="#99D5CF" stroke-width="1.4"/>';
    s += '  <text x="182" y="198" font-family="IBM Plex Sans, sans-serif" font-size="11.2" font-weight="600" fill="#0F766E">1. B-cell uptake</text>';
    s += '  <text x="182" y="214" font-family="IBM Plex Sans, sans-serif" font-size="10.3" fill="#4E4A43">Glycan-specific BCR</text>';
    s += '  <text x="182" y="229" font-family="IBM Plex Sans, sans-serif" font-size="10.3" fill="#4E4A43">internalizes conjugate</text>';

    // Arrow 2
    s += '  <line x1="342" y1="209" x2="374" y2="209" stroke="#1D4ED8" stroke-width="1.8" marker-end="url(#ti-td-arr-blue)"/>';

    // MHC-II presentation to CD4+ T cell
    s += '  <rect x="382" y="178" width="176" height="68" rx="8" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.4"/>';
    s += '  <text x="394" y="198" font-family="IBM Plex Sans, sans-serif" font-size="11.2" font-weight="600" fill="#1D4ED8">2. MHC-II + CD4⁺ T cell</text>';
    s += '  <text x="394" y="214" font-family="IBM Plex Sans, sans-serif" font-size="10.3" fill="#1E3A8A">Presents carrier peptides</text>';
    s += '  <text x="394" y="229" font-family="IBM Plex Sans, sans-serif" font-size="10.3" fill="#1E3A8A">→ Cognate Tfh help</text>';

    // Arrow 3
    s += '  <line x1="564" y1="209" x2="594" y2="209" stroke="#0F766E" stroke-width="1.8" marker-end="url(#ti-td-arr-teal)"/>';

    // Germinal center box
    s += '  <rect x="602" y="178" width="106" height="68" rx="8" fill="#FFFFFF" stroke="#99D5CF" stroke-width="1.4"/>';
    s += '  <text x="655" y="200" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="600" fill="#0F766E">3. Germinal</text>';
    s += '  <text x="655" y="215" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="600" fill="#0F766E">center</text>';
    s += '  <text x="655" y="232" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#4E4A43">Class switch</text>';

    // Arrow 4
    s += '  <line x1="712" y1="209" x2="730" y2="209" stroke="#0F766E" stroke-width="1.8" marker-end="url(#ti-td-arr-teal)"/>';

    // Outcome TD
    s += '  <rect x="736" y="160" width="118" height="104" rx="8" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/>';
    s += '  <text x="748" y="180" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#0F766E">OUTCOME</text>';
    s += '  <text x="748" y="198" font-family="IBM Plex Sans, sans-serif" font-size="10.6" font-weight="600" fill="#1A1917">• High-affinity</text>';
    s += '  <text x="756" y="211" font-family="IBM Plex Sans, sans-serif" font-size="10.6" font-weight="600" fill="#1A1917">IgG switching</text>';
    s += '  <text x="748" y="229" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#1A1917">• Long memory</text>';
    s += '  <text x="748" y="246" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#0F766E">• Infant efficacy</text>';
    s += '</svg>';
    return s;
  }

  function renderConceptsTab() {
    var panel = $('panel-concepts');
    if (!panel) return;
    var total = state.protocols.length;
    var benchReadyCount = state.protocols.filter(function (p) { return getFeasibility(p) === 'microbiology-lab-ready'; }).length;
    var t1Count = state.protocols.filter(function (p) { return p.tier === 1; }).length;
    var qcSaved = getUniversalQcState();
    var qcDoneCount = UNIVERSAL_QC_ITEMS.filter(function (it) { return qcSaved.indexOf(it.id) !== -1; }).length;

    var glossary = [
      {
        term: 'Reducing End',
        def: 'The single terminal sugar of a polysaccharide chain that can open into a reactive aldehyde (hemiacetal equilibrium). Conjugating here keeps the internal repeating epitopes intact.'
      },
      {
        term: 'O-Acetyl Group',
        def: 'Base-labile ester modifications (e.g., on many <em>S. pneumoniae</em> and meningococcal serotypes) that are frequently critical protective epitopes. Avoid prolonged high pH (>9.5) and verify with the Hestrin assay.'
      },
      {
        term: 'Carrier Protein (CRM197 / TT / EPA)',
        def: 'Immunogenic proteins supplying MHC-II-restricted peptides for CD4⁺ T-cell help. CRM197 (58.4 kDa detoxified diphtheria toxin mutant) is the most common clinical carrier; TT (150 kDa) and EPA (66.7 kDa) are widely used alternatives.'
      },
      {
        term: 'Free vs. Bound Polysaccharide',
        def: 'Unconjugated polysaccharide left behind in the final prep competes for B-cell receptors without recruiting T-cell help. Keep free PS <strong>&lt;15%</strong> of total saccharide before immunizing mice.'
      },
      {
        term: 'Crosslinked Lattice vs. Neo-Glycoconjugate',
        def: 'Multivalent activation (CDAP, CNBr, random RA) forms high-MW crosslinked lattices that boost avidity, whereas single-point coupling (reducing-end RA, PglB/PglS, click) yields defined neo-glycoconjugates that preserve carrier epitopes.'
      },
      {
        term: 'Oligosaccharyltransferase (OTase)',
        def: 'Membrane enzymes that transfer lipid-linked glycans directly onto protein carriers inside living <em>E. coli</em>. <em>PglB</em> requires a C2-acetamido reducing sugar (GlcNAc/GalNAc/Bac); <em>PglS</em> accepts glucose reducing ends.'
      }
    ];

    var h = '';
    // Hero
    h += '<div class="concepts-hero">';
    h += '  <div class="concepts-kicker">CONCEPTS-TO-BENCH EDITION · MICROBIOLOGY &amp; IMMUNOLOGY GUIDE</div>';
    h += '  <h1 class="cookbook-title">From Polysaccharide to Mouse-Ready Conjugate</h1>';
    h += '  <p class="cookbook-lead">New to glycoconjugation? Start here to learn why covalent coupling unlocks T-cell-dependent immunity, pick a realistic recipe for your lab setup, weigh out standard amine-free buffers, calculate exact stoichiometry and mouse-dose dilutions, and clear pre-immunization QC gates.</p>';
    h += '  <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:1.15rem;">';
    h += '    <button type="button" class="btn btn-primary" id="concepts-go-toc">Browse All ' + total + ' Recipes →</button>';
    h += '    <button type="button" class="btn" id="concepts-go-bench">Bench-Ready Picks (' + benchReadyCount + ')</button>';
    h += '    <button type="button" class="btn" id="concepts-go-calc">Jump to Calculators</button>';
    h += '  </div>';
    h += '  <div class="concepts-jump-row" aria-label="Jump to section">';
    h += '    <span class="jump-label">ON THIS PAGE:</span>';
    h += '    <button type="button" class="jump-pill" data-jump="part-primer">I. Why It Works</button>';
    h += '    <button type="button" class="jump-pill" data-jump="part-selector">II. Route Selector</button>';
    h += '    <button type="button" class="jump-pill" data-jump="part-pantry">III. Lab Pantry</button>';
    h += '    <button type="button" class="jump-pill" data-jump="part-calcs">IV. Calculators</button>';
    h += '    <button type="button" class="jump-pill" data-jump="part-qc">V. Pre-Immunization QC</button>';
    h += '  </div>';
    h += '</div>';

    // PART I — Why Glycoconjugates Work
    h += '<section class="part-card" id="part-primer">';
    h += '  <div class="part-kicker">PART I · IMMUNOLOGICAL PRIMER</div>';
    h += '  <h2 class="part-title">Why Glycoconjugates Work</h2>';
    h += '  <p class="part-lead">Pure capsular polysaccharides crosslink B-cell receptors without providing peptides for MHC-II presentation—generating only short-lived IgM. Coupling the sugar to a protein carrier converts the antigen into a T-cell-dependent vaccine with affinity maturation, IgG class switching, memory, and infant protection.</p>';
    h += '  <div class="immunology-svg-wrap">' + buildTiTdSvg() + '</div>';
    h += '  <div class="glossary-grid">';
    glossary.forEach(function (g) {
      h += '    <article class="glossary-card"><h3>' + escapeHtml(g.term) + '</h3><p>' + sanitizeHtml(g.def) + '</p></article>';
    });
    h += '  </div>';
    h += '</section>';

    // PART II — Interactive Route Selector
    h += '<section class="part-card" id="part-selector">';
    h += '  <div class="part-kicker">PART II · INTERACTIVE ROUTE SELECTOR</div>';
    h += '  <h2 class="part-title">Choose the Right Recipe for Your Lab</h2>';
    h += '  <p class="part-lead">Filter all ' + total + ' recipes by realistic lab capability, starting glycan source, reducing-end sugar chemistry, and epitope fragility. Matching recipes are ranked by feasibility, clinical robustness tier (' + t1Count + ' Tier 1 gold standards), and verified citations.</p>';
    h += '  <div class="selector-grid">';
    h += '    <div class="selector-field"><label for="route-lab-sel">LAB SETUP</label><select id="route-lab-sel" class="select-input">';
    h += '      <option value="all">Any lab setup</option>';
    h += '      <option value="microbiology-lab-ready">Bench Ready (Microbiology Lab)</option>';
    h += '      <option value="biochem-core-needed">Biochem / Protein-Eng Core</option>';
    h += '      <option value="synthetic-chem-specialist">Synthetic Chemistry Specialist</option>';
    h += '    </select></div>';
    h += '    <div class="selector-field"><label for="route-src-sel">GLYCAN SOURCE</label><select id="route-src-sel" class="select-input">';
    h += '      <option value="all">Any glycan source</option>';
    h += '      <option value="native_cps">Purified Native CPS</option>';
    h += '      <option value="ecoli_pathway">Engineered E. coli Pathway</option>';
    h += '      <option value="synthetic_oligo">Synthetic Oligosaccharide</option>';
    h += '    </select></div>';
    h += '    <div class="selector-field"><label for="route-red-sel">REDUCING-END SUGAR</label><select id="route-red-sel" class="select-input">';
    h += '      <option value="all">Any reducing-end sugar</option>';
    h += '      <option value="glucose">Glucose</option>';
    h += '      <option value="c2_acetamido">GlcNAc or GalNAc (C2-acetamido)</option>';
    h += '    </select></div>';
    h += '    <div class="selector-field"><label for="route-epi-sel">EPITOPE SENSITIVITY</label><select id="route-epi-sel" class="select-input">';
    h += '      <option value="all">Any stability profile</option>';
    h += '      <option value="mild_ph">Base-labile O-acetyls (mild pH)</option>';
    h += '    </select></div>';
    h += '  </div>';
    h += '  <div class="route-meta-bar"><span id="route-count-label"></span><button type="button" class="btn btn-sm" id="route-reset-btn">Reset Filters</button></div>';
    h += '  <div class="route-results-grid" id="route-results-grid"></div>';
    h += '</section>';

    // PART III — The Lab Pantry
    h += '<section class="part-card" id="part-pantry">';
    h += '  <div class="part-kicker">PART III · STANDARD STOCK BUFFERS &amp; ASSAY REAGENTS</div>';
    h += '  <h2 class="part-title">The Lab Pantry</h2>';
    h += '  <p class="part-lead">Ready-to-weigh recipes for the core buffers, activators, and colorimetric assays shared across classical conjugation and pre-immunization QC. Click <strong>Copy</strong> on any card to paste into your ELN or bench sheet.</p>';
    h += '  <div class="pantry-grid">';
    LAB_PANTRY_ITEMS.forEach(function (it) {
      h += '    <article class="pantry-card ' + it.cls + '">';
      h += '      <div class="pantry-head">';
      h += '        <div><h3 class="pantry-title">' + escapeHtml(it.title) + '</h3><div class="pantry-tag">' + escapeHtml(it.tag) + '</div></div>';
      h += '        <button type="button" class="btn btn-sm" data-copy-pantry="' + escapeHtml(it.id) + '">Copy</button>';
      h += '      </div>';
      h += '      <p class="pantry-body">' + escapeHtml(it.recipe) + '</p>';
      if (it.caution) h += '      <div class="pantry-caution">' + escapeHtml(it.caution) + '</div>';
      h += '      <div class="pantry-storage">' + escapeHtml(it.storage) + '</div>';
      h += '    </article>';
    });
    h += '  </div>';
    h += '</section>';

    // PART IV — Interactive Bench Calculators
    h += '<section class="part-card" id="part-calcs">';
    h += '  <div class="part-kicker">PART IV · INTERACTIVE BENCH CALCULATORS</div>';
    h += '  <h2 class="part-title">Stoichiometry &amp; Mouse-Dose Planners</h2>';
    h += '  <p class="part-lead">Live, validated calculations for planning typical 5 mg conjugations and preparing sterile mouse-immunization dilutions with automatic 20% dead-volume overage.</p>';
    h += '  <div class="calc-stack">';

    // Calculator 1: Stoichiometry
    h += '    <div class="calc-card">';
    h += '      <div class="calc-head"><h3>1. Conjugation Stoichiometry &amp; Reagent Planner</h3><p>Mass, nmol, molar ratio, and method-specific reagent starting amounts.</p></div>';
    h += '      <div class="calc-body">';
    h += '        <div class="calc-inputs">';
    h += '          <div class="calc-field"><label for="cs-ps-mass">PS MASS (mg)</label><input type="number" step="any" min="0" id="cs-ps-mass" class="calc-input" value="' + escapeHtml(state.calcStoich.psMass) + '"></div>';
    h += '          <div class="calc-field"><label for="cs-ps-mw">PS MW (kDa)</label><input type="number" step="any" min="0" id="cs-ps-mw" class="calc-input" value="' + escapeHtml(state.calcStoich.psMW) + '"></div>';
    h += '          <div class="calc-field span-2"><label for="cs-carrier-preset">CARRIER PROTEIN</label><select id="cs-carrier-preset" class="select-input">';
    Object.keys(CARRIER_PRESETS).forEach(function (k) {
      h += '<option value="' + k + '"' + (state.calcStoich.carrierPreset === k ? ' selected' : '') + '>' + escapeHtml(CARRIER_PRESETS[k].label) + '</option>';
    });
    h += '          </select></div>';
    h += '          <div class="calc-field span-2" id="cs-custom-mw-wrap"' + (state.calcStoich.carrierPreset === 'custom' ? '' : ' hidden') + '><label for="cs-custom-mw">CUSTOM CARRIER MW (kDa)</label><input type="number" step="any" min="0" id="cs-custom-mw" class="calc-input" value="' + escapeHtml(state.calcStoich.customMW) + '"></div>';
    h += '          <div class="calc-field"><label for="cs-ratio">TARGET PS:PROTEIN (w/w)</label><input type="number" step="any" min="0" id="cs-ratio" class="calc-input" value="' + escapeHtml(state.calcStoich.massRatio) + '"></div>';
    h += '          <div class="calc-field"><label for="cs-method">METHOD</label><select id="cs-method" class="select-input">';
    h += '            <option value="cdap"' + (state.calcStoich.method === 'cdap' ? ' selected' : '') + '>CDAP Cyanylation</option>';
    h += '            <option value="ra"' + (state.calcStoich.method === 'ra' ? ' selected' : '') + '>Reductive Amination</option>';
    h += '            <option value="edc"' + (state.calcStoich.method === 'edc' ? ' selected' : '') + '>EDC + ADH</option>';
    h += '          </select></div>';
    h += '        </div>';
    h += '        <div class="calc-outputs" id="cs-outputs"></div>';
    h += '      </div>';
    h += '    </div>';

    // Calculator 2: QC & Mouse Dose
    h += '    <div class="calc-card">';
    h += '      <div class="calc-head"><h3>2. Pre-Immunization QC &amp; Mouse Dose Calculator</h3><p>Check PS:Protein ratio, % free PS gate, and exact dilution with 20% overage.</p></div>';
    h += '      <div class="calc-body">';
    h += '        <div class="calc-inputs">';
    h += '          <div class="calc-field"><label for="cd-total-sac">TOTAL SACCHARIDE (µg/mL)</label><input type="number" step="any" min="0" id="cd-total-sac" class="calc-input" value="' + escapeHtml(state.calcDose.totalSac) + '"></div>';
    h += '          <div class="calc-field"><label for="cd-free-sac">FREE SACCHARIDE (µg/mL)</label><input type="number" step="any" min="0" id="cd-free-sac" class="calc-input" value="' + escapeHtml(state.calcDose.freeSac) + '"></div>';
    h += '          <div class="calc-field"><label for="cd-total-prot">TOTAL PROTEIN (µg/mL)</label><input type="number" step="any" min="0" id="cd-total-prot" class="calc-input" value="' + escapeHtml(state.calcDose.totalProt) + '"></div>';
    h += '          <div class="calc-field"><label for="cd-dose">TARGET DOSE (µg PS/mouse)</label><input type="number" step="any" min="0" id="cd-dose" class="calc-input" value="' + escapeHtml(state.calcDose.doseUg) + '"></div>';
    h += '          <div class="calc-field"><label for="cd-mice">NUMBER OF MICE</label><input type="number" step="1" min="1" id="cd-mice" class="calc-input" value="' + escapeHtml(state.calcDose.nMice) + '"></div>';
    h += '          <div class="calc-field"><label for="cd-inj-vol">INJECTION VOL. (µL/mouse)</label><input type="number" step="any" min="1" id="cd-inj-vol" class="calc-input" value="' + escapeHtml(state.calcDose.injVolUl) + '"></div>';
    h += '        </div>';
    h += '        <div class="calc-outputs" id="cd-outputs"></div>';
    h += '      </div>';
    h += '    </div>';
    h += '  </div>';
    h += '</section>';

    // PART V — Universal Pre-Immunization QC Checklist
    h += '<section class="part-card" id="part-qc">';
    h += '  <div class="section-head-row" style="margin-bottom:0.5rem;">';
    h += '    <div>';
    h += '      <div class="part-kicker">PART V · GO / NO-GO RELEASE GATES</div>';
    h += '      <h2 class="part-title">Universal Pre-Immunization QC Checklist</h2>';
    h += '    </div>';
    h += '    <div style="display:flex;align-items:center;gap:0.75rem;">';
    h += '      <span class="checklist-progress" id="uqc-progress">' + qcDoneCount + '/' + UNIVERSAL_QC_ITEMS.length + ' gates cleared</span>';
    h += '      <button type="button" class="checklist-reset" id="uqc-reset-btn">Reset gates</button>';
    h += '    </div>';
    h += '  </div>';
    h += '  <p class="part-lead">Run these five release checks on every conjugate batch—regardless of coupling chemistry—before dosing mice. Checkboxes persist in your browser.</p>';
    h += '  <div class="table-wrap qc-table-wrap"><table class="data-table"><thead><tr><th>Done</th><th>Gate</th><th>Bench Assay</th><th>Go / No-Go Target</th><th>If Out of Spec</th></tr></thead><tbody>';
    UNIVERSAL_QC_ITEMS.forEach(function (it) {
      var chk = qcSaved.indexOf(it.id) !== -1;
      h += '    <tr class="' + (chk ? 'qc-row-done' : '') + '" data-uqc-row="' + it.id + '">';
      h += '      <td class="qc-check-cell"><input type="checkbox" data-uqc-id="' + it.id + '" aria-label="Mark ' + escapeHtml(it.assay) + ' complete"' + (chk ? ' checked' : '') + '></td>';
      h += '      <td><strong>' + escapeHtml(it.assay) + '</strong></td>';
      h += '      <td>' + escapeHtml(it.method) + '</td>';
      h += '      <td>' + escapeHtml(it.target) + '</td>';
      h += '      <td>' + escapeHtml(it.action) + '</td>';
      h += '    </tr>';
    });
    h += '  </tbody></table></div>';
    h += '</section>';

    panel.innerHTML = h;

    // Bind hero & jump buttons
    $('concepts-go-toc').addEventListener('click', function () {
      state.tocGoal = 'all';
      activateTab('toc', { scrollTop: true });
    });
    $('concepts-go-bench').addEventListener('click', function () {
      state.tocGoal = 'bench-ready';
      activateTab('toc', { scrollTop: true });
    });
    $('concepts-go-calc').addEventListener('click', function () {
      var el = $('part-calcs');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    panel.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = $(btn.getAttribute('data-jump'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Bind Route Selector
    var rLab = $('route-lab-sel');
    var rSrc = $('route-src-sel');
    var rRed = $('route-red-sel');
    var rEpi = $('route-epi-sel');
    rLab.value = state.routeLab;
    rSrc.value = state.routeSource;
    rRed.value = state.routeReducing;
    rEpi.value = state.routeEpitope;

    var onRouteChange = function () {
      state.routeLab = rLab.value;
      state.routeSource = rSrc.value;
      state.routeReducing = rRed.value;
      state.routeEpitope = rEpi.value;
      renderRouteSelectorResults();
    };
    [rLab, rSrc, rRed, rEpi].forEach(function (sel) { sel.addEventListener('change', onRouteChange); });
    $('route-reset-btn').addEventListener('click', function () {
      state.routeLab = 'all'; state.routeSource = 'all'; state.routeReducing = 'all'; state.routeEpitope = 'all';
      rLab.value = 'all'; rSrc.value = 'all'; rRed.value = 'all'; rEpi.value = 'all';
      renderRouteSelectorResults();
    });
    renderRouteSelectorResults();

    // Bind Pantry copy buttons
    panel.querySelectorAll('[data-copy-pantry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-copy-pantry');
        var item = LAB_PANTRY_ITEMS.filter(function (x) { return x.id === pid; })[0];
        if (!item) return;
        copyText(item.copyText).then(function (ok) {
          if (ok === true) {
            btn.textContent = 'Copied!';
            showToast(item.title + ' copied to clipboard');
            setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
          } else {
            showToast('Copy failed — select text manually');
          }
        });
      });
    });

    // Bind Calculators
    bindStoichCalculator();
    bindDoseCalculator();
    updateStoichCalculator();
    updateDoseCalculator();

    // Bind Universal QC Checklist
    panel.querySelectorAll('[data-uqc-id]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var id = chk.getAttribute('data-uqc-id');
        var cur = getUniversalQcState();
        var pos = cur.indexOf(id);
        if (chk.checked && pos === -1) cur.push(id);
        if (!chk.checked && pos !== -1) cur.splice(pos, 1);
        saveUniversalQcState(cur);
        var tr = panel.querySelector('[data-uqc-row="' + id + '"]');
        if (tr) tr.classList.toggle('qc-row-done', chk.checked);
        var prog = $('uqc-progress');
        var cnt = UNIVERSAL_QC_ITEMS.filter(function (it) { return cur.indexOf(it.id) !== -1; }).length;
        if (prog) prog.textContent = cnt + '/' + UNIVERSAL_QC_ITEMS.length + ' gates cleared';
      });
    });
    $('uqc-reset-btn').addEventListener('click', function () {
      saveUniversalQcState([]);
      panel.querySelectorAll('[data-uqc-id]').forEach(function (chk) { chk.checked = false; });
      panel.querySelectorAll('[data-uqc-row]').forEach(function (tr) { tr.classList.remove('qc-row-done'); });
      var prog = $('uqc-progress');
      if (prog) prog.textContent = '0/' + UNIVERSAL_QC_ITEMS.length + ' gates cleared';
      showToast('Pre-immunization QC gates reset');
    });
  }

  function renderRouteSelectorResults() {
    var grid = $('route-results-grid');
    var label = $('route-count-label');
    if (!grid) return;

    var feasOrder = {
      'microbiology-lab-ready': 1,
      'biochem-core-needed': 2,
      'synthetic-chem-specialist': 3
    };

    var matches = state.protocols.filter(function (p) {
      if (state.routeLab !== 'all' && getFeasibility(p) !== state.routeLab) return false;
      if (state.routeSource !== 'all') {
        var srcMap = ROUTE_SOURCE_MAP[state.routeSource];
        if (!srcMap || !srcMap[p.id]) return false;
      }
      if (state.routeReducing === 'glucose' && p.mechanism.compatibleWithGlucoseReducingEnd !== true) return false;
      if (state.routeReducing === 'c2_acetamido') {
        if (!GLACNAC_PREFERRED_IDS[p.id] && p.mechanism.compatibleWithGlucoseReducingEnd !== true && p.categoryId !== 'classical-chemical') {
          return false;
        }
      }
      if (state.routeEpitope === 'mild_ph' && !isMildPhFriendly(p)) return false;
      return true;
    }).slice();

    matches.sort(function (a, b) {
      if (state.routeReducing === 'c2_acetamido') {
        var aPref = GLACNAC_PREFERRED_IDS[a.id] ? 0 : 1;
        var bPref = GLACNAC_PREFERRED_IDS[b.id] ? 0 : 1;
        if (aPref !== bPref) return aPref - bPref;
      }
      var fa = feasOrder[getFeasibility(a)] || 9;
      var fb = feasOrder[getFeasibility(b)] || 9;
      if (fa !== fb) return fa - fb;
      if (a.tier !== b.tier) return a.tier - b.tier;
      return a.robustnessRank - b.robustnessRank;
    });

    if (label) {
      label.textContent = matches.length + ' matching ' + (matches.length === 1 ? 'recipe' : 'recipes') + ' (showing top ' + Math.min(matches.length, 8) + ' sorted by lab feasibility & tier)';
    }

    if (matches.length === 0) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;"><strong>No recipes match this exact combination.</strong> Try relaxing Lab Setup or Epitope Sensitivity to see close alternatives.</div>';
      return;
    }

    var shown = matches.slice(0, 8);
    var h = '';
    shown.forEach(function (p) {
      var ch = CHAPTER_BY_ID[p.categoryId];
      var note = (p.benchGuide && p.benchGuide.feasibilityNote) ? stripTags(p.benchGuide.feasibilityNote) : stripTags(p.clinicalStatus);
      h += '<a href="#recipe/' + encodeURIComponent(p.id) + '" class="route-card" data-route-recipe="' + escapeHtml(p.id) + '">';
      h += '  <div>';
      h += '    <div class="route-card-top">';
      h += '      <div class="route-card-title">' + escapeHtml(p.shortName) + '</div>';
      h += '      <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);white-space:nowrap;">#' + pad2(p.robustnessRank) + '</span>';
      h += '    </div>';
      h += '    <div class="route-card-badges" style="margin:0.4rem 0 0.45rem;">' + feasibilityBadge(p, false) + tierBadge(p.tier) + (hasRetracted(p) ? '<span class="badge badge-retracted">Retracted ref</span>' : '') + '</div>';
      h += '    <div class="route-card-sub">' + escapeHtml(note) + '</div>';
      h += '  </div>';
      h += '  <div class="route-card-foot"><span>Ch. ' + (ch ? ch.num : '') + ' · ' + escapeHtml(shortDuration(p.protocol.duration)) + '</span><span style="color:var(--tier1);font-weight:600;">Open Recipe →</span></div>';
      h += '</a>';
    });
    grid.innerHTML = h;

    grid.querySelectorAll('[data-route-recipe]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        navigateToRecipe(a.getAttribute('data-route-recipe'));
      });
    });
  }

  function parsePositiveNum(raw) {
    if (raw == null || String(raw).trim() === '') return NaN;
    var n = Number(raw);
    return isFinite(n) && n > 0 ? n : NaN;
  }

  function parseNonNegNum(raw) {
    if (raw == null || String(raw).trim() === '') return NaN;
    var n = Number(raw);
    return isFinite(n) && n >= 0 ? n : NaN;
  }

  function bindStoichCalculator() {
    var psMass = $('cs-ps-mass');
    var psMW = $('cs-ps-mw');
    var preset = $('cs-carrier-preset');
    var customWrap = $('cs-custom-mw-wrap');
    var customMW = $('cs-custom-mw');
    var ratio = $('cs-ratio');
    var method = $('cs-method');

    var sync = function () {
      state.calcStoich.psMass = psMass.value;
      state.calcStoich.psMW = psMW.value;
      state.calcStoich.carrierPreset = preset.value;
      state.calcStoich.customMW = customMW.value;
      state.calcStoich.massRatio = ratio.value;
      state.calcStoich.method = method.value;
      customWrap.hidden = (preset.value !== 'custom');
      updateStoichCalculator();
    };
    [psMass, psMW, preset, customMW, ratio, method].forEach(function (el) {
      el.addEventListener('input', sync);
      el.addEventListener('change', sync);
    });
  }

  function updateStoichCalculator() {
    var out = $('cs-outputs');
    if (!out) return;
    var psMass = parsePositiveNum(state.calcStoich.psMass);
    var psMW = parsePositiveNum(state.calcStoich.psMW);
    var ratio = parsePositiveNum(state.calcStoich.massRatio);
    var presetObj = CARRIER_PRESETS[state.calcStoich.carrierPreset] || CARRIER_PRESETS.crm197;
    var carrierMW = presetObj.mw != null ? presetObj.mw : parsePositiveNum(state.calcStoich.customMW);

    if (!isFinite(psMass) || !isFinite(psMW) || !isFinite(ratio) || !isFinite(carrierMW)) {
      out.innerHTML = '<div class="calc-error"><strong>Enter valid positive numbers</strong> for PS mass, PS MW, carrier MW, and target PS:Protein ratio (cannot be blank, 0, or negative).</div>';
      return;
    }

    var carrierMass = psMass / ratio; // mg
    var psNmol = (psMass * 1000) / psMW; // 1 nmol of X kDa = X ug
    var carrierNmol = (carrierMass * 1000) / carrierMW;
    var molarRatio = psNmol / carrierNmol; // PS chains per carrier

    var methodNote = '';
    if (state.calcStoich.method === 'cdap') {
      var cdapMg = psMass * 1.0; // 1 mg/mg PS default
      var cdapUl = cdapMg * 10; // 100 mg/mL = 0.1 mg/uL -> 10 uL per mg CDAP
      var cdapLow = psMass * 0.5;
      var cdapHigh = psMass * 1.5;
      methodNote = '<strong>CDAP Prep (1 mg/mg PS):</strong> Add <strong>' + cdapUl.toFixed(1) + ' µL</strong> of fresh <code>100 mg/mL CDAP</code> in anhydrous ACN (' + cdapMg.toFixed(2) + ' mg; typical range ' + cdapLow.toFixed(1) + '–' + cdapHigh.toFixed(1) + ' mg). Pulse pH to <strong>9.0–9.5</strong> with <code>0.2 M TEA</code> (add 10–30 µL aliquots dropwise for 30 s–2.5 min), then add carrier protein in <code>0.2 M HEPES pH 8.5</code> or <code>0.1 M sodium borate pH 8.0–8.5</code> (target coupling pH <strong>8.0–8.5</strong>). Keep final ACN ≤ 10% v/v.';
    } else if (state.calcStoich.method === 'ra') {
      var bh3Low = psMass * 1.0;
      var bh3High = psMass * 2.0;
      var bh4Low = psMass * 0.5;
      var bh4High = psMass * 1.0;
      methodNote = '<strong>Reductive Amination Prep:</strong> Oxidize PS gently with <code>NaIO₄</code> (typical starting range <strong>0.1–2.0 mM</strong>; titrate lower for O-acetyl/sialic epitopes), quench with ethylene glycol/glycerol, and desalt into <code>0.1 M Na-phosphate pH 7.2</code> or <code>1× PBS</code>. Mix oxidized PS + carrier, then add <strong>' + bh3Low.toFixed(2) + '–' + bh3High.toFixed(2) + ' mg NaBH₃CN</strong> (1–2 mg/mg PS; 24–72 h, 25–37 °C). Optional cap: ' + bh4Low.toFixed(2) + '–' + bh4High.toFixed(2) + ' mg <code>NaBH₄</code> (30 min).';
    } else {
      var adhLowMg = psMass * 5.0;
      var adhHighMg = psMass * 10.0;
      var adhLowUl = (adhLowMg / 87.1) * 1000; // 0.5 M ADH = 87.1 mg/mL
      var adhHighUl = (adhHighMg / 87.1) * 1000;
      var edcLowMg = psMass * 0.5;
      var edcHighMg = psMass * 2.0;
      methodNote = '<strong>EDC + ADH Prep (in 0.1 M MES pH 5.5):</strong> Typical starting excess is <strong>' + adhLowMg.toFixed(1) + '–' + adhHighMg.toFixed(1) + ' mg ADH</strong> (5–10 mg/mg PS = <strong>' + adhLowUl.toFixed(0) + '–' + adhHighUl.toFixed(0) + ' µL</strong> of <code>0.5 M ADH</code>) + <strong>' + edcLowMg.toFixed(2) + '–' + edcHighMg.toFixed(2) + ' mg fresh EDC</strong> (0.5–2 mg/mg PS), maintaining pH 5.5 for 1–2 h. Dialyze/desalt out excess ADH before coupling to carrier.';
    }

    var h = '';
    h += '<div class="calc-stat-grid">';
    h += '  <div><div class="calc-stat-label">CARRIER PROTEIN MASS</div><div class="calc-stat-val">' + carrierMass.toFixed(2) + ' mg</div></div>';
    h += '  <div><div class="calc-stat-label">CARRIER AMOUNT</div><div class="calc-stat-val">' + carrierNmol.toFixed(1) + ' nmol</div></div>';
    h += '  <div><div class="calc-stat-label">PS CHAIN AMOUNT</div><div class="calc-stat-val">' + psNmol.toFixed(1) + ' nmol</div></div>';
    h += '  <div><div class="calc-stat-label">MOLAR RATIO (PS : CARRIER)</div><div class="calc-stat-val">' + molarRatio.toFixed(2) + ' : 1</div></div>';
    h += '</div>';
    h += '<div class="calc-note">' + methodNote + '</div>';
    out.innerHTML = h;
  }

  function bindDoseCalculator() {
    var totalSac = $('cd-total-sac');
    var freeSac = $('cd-free-sac');
    var totalProt = $('cd-total-prot');
    var dose = $('cd-dose');
    var mice = $('cd-mice');
    var injVol = $('cd-inj-vol');

    var sync = function () {
      state.calcDose.totalSac = totalSac.value;
      state.calcDose.freeSac = freeSac.value;
      state.calcDose.totalProt = totalProt.value;
      state.calcDose.doseUg = dose.value;
      state.calcDose.nMice = mice.value;
      state.calcDose.injVolUl = injVol.value;
      updateDoseCalculator();
    };
    [totalSac, freeSac, totalProt, dose, mice, injVol].forEach(function (el) {
      el.addEventListener('input', sync);
      el.addEventListener('change', sync);
    });
  }

  function updateDoseCalculator() {
    var out = $('cd-outputs');
    if (!out) return;
    var totalSac = parsePositiveNum(state.calcDose.totalSac);
    var freeSac = parseNonNegNum(state.calcDose.freeSac);
    var totalProt = parsePositiveNum(state.calcDose.totalProt);
    var doseUg = parsePositiveNum(state.calcDose.doseUg);
    var nMice = parsePositiveNum(state.calcDose.nMice);
    var injVolUl = parsePositiveNum(state.calcDose.injVolUl);

    if (!isFinite(totalSac) || !isFinite(freeSac) || !isFinite(totalProt) || !isFinite(doseUg) || !isFinite(nMice) || !isFinite(injVolUl)) {
      out.innerHTML = '<div class="calc-error"><strong>Enter valid positive numbers</strong> (Free Saccharide may be 0; all other fields must be &gt; 0 and non-blank).</div>';
      return;
    }
    if (freeSac > totalSac) {
      out.innerHTML = '<div class="calc-error"><strong>Free Saccharide (' + freeSac + ' µg/mL) cannot exceed Total Saccharide (' + totalSac + ' µg/mL).</strong> Check your assay dilution factors or blank subtraction.</div>';
      return;
    }

    var psProtRatio = totalSac / totalProt;
    var pctFree = (freeSac / totalSac) * 100;
    var qcCls = pctFree < 15 ? 'badge-qc-pass' : (pctFree <= 20 ? 'badge-qc-borderline' : 'badge-qc-fail');
    var qcTxt = pctFree < 15 ? 'PASS (&lt;15%)' : (pctFree <= 20 ? 'BORDERLINE (15–20%)' : 'FAIL (&gt;20%)');

    var ratioHint = (psProtRatio >= 0.5 && psProtRatio <= 1.5)
      ? '<span class="badge badge-qc-pass">In range</span>'
      : '<span class="badge badge-qc-borderline">Target 0.5–1.5</span>';

    var overage = 1.2;
    var totalPsNeeded = doseUg * nMice * overage; // ug
    var stockUl = (totalPsNeeded / totalSac) * 1000; // uL
    var totalVolUl = injVolUl * nMice * overage; // uL
    var diluentUl = totalVolUl - stockUl;

    var h = '';
    h += '<div class="calc-stat-grid">';
    h += '  <div><div class="calc-stat-label">PS : PROTEIN (w/w)</div><div class="calc-stat-val">' + psProtRatio.toFixed(2) + ' ' + ratioHint + '</div></div>';
    h += '  <div><div class="calc-stat-label">% FREE POLYSACCHARIDE</div><div class="calc-stat-val">' + pctFree.toFixed(1) + '% <span class="badge ' + qcCls + '">' + qcTxt + '</span></div></div>';
    h += '  <div><div class="calc-stat-label">TOTAL PS (+20% OVERAGE)</div><div class="calc-stat-val">' + totalPsNeeded.toFixed(1) + ' µg</div></div>';
    h += '  <div><div class="calc-stat-label">TOTAL PREP VOLUME</div><div class="calc-stat-val">' + totalVolUl.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' µL</div></div>';
    h += '</div>';

    if (diluentUl < 0) {
      var minConc = doseUg / (injVolUl / 1000);
      h += '<div class="calc-error"><strong>Stock too dilute!</strong> You need <strong>' + stockUl.toFixed(1) + ' µL</strong> of conjugate stock, exceeding the ' + totalVolUl.toFixed(1) + ' µL total volume. Concentrate to ≥ <strong>' + minConc.toFixed(1) + ' µg/mL</strong> (or raise injection volume).</div>';
    } else {
      h += '<div class="calc-note"><strong>Bench Dilution Recipe (includes +20% dead-volume overage):</strong><br>Combine <strong>' + stockUl.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' µL</strong> conjugate stock + <strong>' + diluentUl.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' µL</strong> sterile <code>1× PBS</code> / adjuvant diluent = <strong>' + totalVolUl.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' µL</strong> total.</div>';
    }

    if (pctFree > 20) {
      h += '<div class="calc-warn"><strong>Do not immunize yet:</strong> Free polysaccharide is &gt;20%. Perform another SEC or centrifugal diafiltration wash before preparing mouse doses.</div>';
    }
    out.innerHTML = h;
  }

  /* =================================================================
     TAB 1: TABLE OF CONTENTS
     ================================================================= */
  function matchesTocFilters(p) {
    if (state.tocGoal === 'bench-ready' && getFeasibility(p) !== 'microbiology-lab-ready') return false;
    if (state.tocGoal === 'tier1' && p.tier !== 1) return false;
    if (state.tocGoal === 'glc' && p.mechanism.compatibleWithGlucoseReducingEnd !== true) return false;
    if (state.tocGoal === 'site-selective' && p.categoryId !== 'site-selective') return false;
    if (state.tocGoal === 'in-vivo' && p.categoryId !== 'in-vivo-bioconjugation') return false;
    if (state.tocGoal === 'mild-ph' && !isMildPhFriendly(p)) return false;

    var q = state.tocSearch.trim().toLowerCase();
    if (!q) return true;
    var hay = [
      p.name, p.shortName, p.categoryLabel, p.clinicalStatus,
      stripTags(p.summary), stripTags(p.mechanism.linkageType),
      stripTags(p.mechanism.reactiveGroups), stripTags(p.mechanism.reducingEndConstraint),
      (p.inventors || []).map(function (iv) { return iv.name + ' ' + iv.affiliation; }).join(' '),
      (p.protocol.materials || []).map(stripTags).join(' ')
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderTocTab() {
    var panel = $('panel-toc');
    var total = state.protocols.length;
    var benchReadyCount = state.protocols.filter(function (p) { return getFeasibility(p) === 'microbiology-lab-ready'; }).length;
    var t1Count = state.protocols.filter(function (p) { return p.tier === 1; }).length;
    var glcCount = state.protocols.filter(function (p) { return p.mechanism.compatibleWithGlucoseReducingEnd === true; }).length;
    var paperCount = state.meta ? state.meta.totalVerifiedPapers : state.sources.length;
    var retractedCount = state.meta ? state.meta.retractedPapersFlagged : 0;

    var goalButtons = [
      { id: 'all', label: 'All Recipes (' + total + ')' },
      { id: 'bench-ready', label: 'Bench Ready (Microbiology Lab) (' + benchReadyCount + ')', title: 'Protocols runnable in a standard microbiology/immunology lab without organic synthesis or specialized protein-engineering cores' },
      { id: 'tier1', label: 'Tier 1 Gold Standards (' + t1Count + ')' },
      { id: 'glc', label: 'Glc Reducing-End OK (' + glcCount + ')' },
      { id: 'site-selective', label: 'Site-Selective' },
      { id: 'in-vivo', label: 'In Vivo Single-Step' },
      { id: 'mild-ph', label: 'Mild pH / O-Acetyl Friendly', title: 'Excludes workflows with harsh pH, prolonged alkaline amination, or strong base/acid during activation or deprotection' }
    ];

    var html = '';
    html += '<div class="cookbook-hero">';
    html += '  <div class="cookbook-hero-top">';
    html += '    <div>';
    html += '      <h1 class="cookbook-title">The Glycoconjugate Cookbook</h1>';
    html += '      <p class="cookbook-lead">A consolidated bench reference organizing 34 glycoconjugation methods into five chapters—from clinically licensed workhorse chemistries to emerging frontier platforms. Every recipe includes checkable reagents, step-by-step conditions, controls, inline reaction diagrams, and verified OpenAlex citations.</p>';
    html += '    </div>';
    html += '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">';
    html += '      <button type="button" class="btn btn-primary" id="hero-open-ch1">Start Reading Ch. 1 →</button>';
    html += '      <button type="button" class="btn" id="hero-open-compare">Compare Recipes</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="hero-edition-stats">';
    html += '    <div><div class="edition-stat-num">' + total + '</div><div class="edition-stat-label">Recipes across 5 chapters</div></div>';
    html += '    <div><div class="edition-stat-num t1">' + t1Count + '</div><div class="edition-stat-label">Tier 1 gold standards</div></div>';
    html += '    <div><div class="edition-stat-num t2">' + fmtNum(paperCount) + '</div><div class="edition-stat-label">Verified OpenAlex / PubMed papers</div></div>';
    html += '    <div><div class="edition-stat-num red">' + retractedCount + '</div><div class="edition-stat-label">Retracted claim flagged</div></div>';
    html += '  </div>';
    html += '</div>';

    // Search + Quick Goal Filters
    html += '<div class="toc-finder">';
    html += '  <div class="search-row">';
    html += '    <div class="search-input-wrap">';
    html += '      <svg class="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.8" stroke="currentColor" stroke-width="1.5"/><path d="M10.8 10.8L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    html += '      <input type="search" id="toc-search-input" class="search-input" placeholder="Search recipes, reagents (CDAP, NaBH3CN, DBCO), enzymes (PglS, Sortase), or inventors…" value="' + escapeHtml(state.tocSearch) + '" aria-label="Search cookbook recipes">';
    html += '    </div>';
    html += '    <button type="button" class="btn btn-sm" id="toc-clear-btn">Clear</button>';
    html += '  </div>';
    html += '  <div class="goal-pills" role="group" aria-label="Quick goal filters">';
    goalButtons.forEach(function (g) {
      var titleAttr = g.title ? ' title="' + escapeHtml(g.title) + '"' : '';
      html += '<button type="button" class="goal-pill' + (state.tocGoal === g.id ? ' active' : '') + '" data-goal="' + g.id + '"' + titleAttr + '>' + escapeHtml(g.label) + '</button>';
    });
    html += '    <span class="finder-count" id="toc-match-count"></span>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="toc-chapters" id="toc-chapters-container"></div>';

    panel.innerHTML = html;

    renderTocChapters();

    $('hero-open-ch1').addEventListener('click', function () {
      activateTab('classical-chemical', { scrollTop: true });
    });
    $('hero-open-compare').addEventListener('click', function () {
      state.pendingScrollToCompare = true;
      activateTab('ranking', { scrollTop: true });
    });

    var searchEl = $('toc-search-input');
    searchEl.addEventListener('input', function () {
      state.tocSearch = searchEl.value;
      renderTocChapters();
    });

    $('toc-clear-btn').addEventListener('click', function () {
      state.tocSearch = '';
      state.tocGoal = 'all';
      searchEl.value = '';
      panel.querySelectorAll('.goal-pill').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-goal') === 'all');
      });
      renderTocChapters();
    });

    panel.querySelectorAll('.goal-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.tocGoal = btn.getAttribute('data-goal');
        panel.querySelectorAll('.goal-pill').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderTocChapters();
      });
    });
  }

  function renderTocChapters() {
    var container = $('toc-chapters-container');
    var countEl = $('toc-match-count');
    if (!container) return;

    var totalShown = 0;
    var html = '';

    CHAPTERS.forEach(function (ch) {
      var list = getChapterRecipes(ch.id).filter(matchesTocFilters);
      if (list.length === 0) return;
      totalShown += list.length;

      html += '<article class="toc-chapter-card">';
      html += '  <div class="toc-chapter-head">';
      html += '    <div>';
      html += '      <div class="toc-chapter-label">Chapter ' + ch.num + ' · ' + list.length + (list.length === 1 ? ' recipe' : ' recipes') + '</div>';
      html += '      <h2 class="toc-chapter-title">' + escapeHtml(ch.title) + '</h2>';
      html += '      <p class="toc-chapter-desc">' + escapeHtml(ch.shortDesc) + '</p>';
      html += '    </div>';
      html += '    <div class="toc-chapter-meta">';
      html += '      <button type="button" class="btn btn-sm" data-open-chapter="' + ch.id + '">Open Chapter →</button>';
      html += '    </div>';
      html += '  </div>';
      html += '  <ul class="toc-recipe-list">';
      list.forEach(function (p) {
        var firstInv = (p.inventors && p.inventors[0]) ? p.inventors[0].name : '';
        var retr = hasRetracted(p);
        html += '    <li>';
        html += '      <a href="#recipe/' + encodeURIComponent(p.id) + '" class="toc-recipe-row" data-recipe-id="' + escapeHtml(p.id) + '">';
        html += '        <span class="toc-num">#' + pad2(p.robustnessRank) + '</span>';
        html += '        <div class="toc-recipe-main">';
        html += '          <div class="toc-recipe-name">' + escapeHtml(p.name) + '</div>';
        html += '          <div class="toc-recipe-sub">' + escapeHtml(firstInv) + ' (' + p.yearInvented + ') · ' + sanitizeHtml(p.clinicalStatus) + '</div>';
        html += '        </div>';
        html += '        <span class="toc-recipe-time" title="' + escapeHtml(stripTags(p.protocol.duration)) + '">' + escapeHtml(shortDuration(p.protocol.duration)) + '</span>';
        html += '        <span class="toc-recipe-cites">' + fmtNum(p.citationMetrics.glycoconjugateLandmarkCitations) + '<span>landmark cites</span></span>';
        html += '        <div class="toc-recipe-badges">' + feasibilityBadge(p, false) + tierBadge(p.tier) + (retr ? '<span class="badge badge-retracted">Retracted ref</span>' : '') + '</div>';
        html += '      </a>';
        html += '    </li>';
      });
      html += '  </ul>';
      html += '</article>';
    });

    if (totalShown === 0) {
      html = '<div class="empty-state"><p><strong>No matching recipes found.</strong> Try clearing your search term or switching back to <em>All Recipes</em>.</p></div>';
    }

    container.innerHTML = html;
    if (countEl) {
      countEl.textContent = 'Showing ' + totalShown + ' of ' + state.protocols.length + ' recipes';
    }

    container.querySelectorAll('[data-open-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(btn.getAttribute('data-open-chapter'), { scrollTop: true });
      });
    });

    container.querySelectorAll('[data-recipe-id]').forEach(function (link) {
      link.addEventListener('click', function (ev) {
        ev.preventDefault();
        navigateToRecipe(link.getAttribute('data-recipe-id'));
      });
    });
  }

  /* =================================================================
     TABS 2–6: CHAPTER MASTER-DETAIL SPREAD & FULL RECIPE SHEET
     ================================================================= */
  function renderChapterTab(chapterId, recipeId) {
    var panel = $('panel-' + chapterId);
    var ch = CHAPTER_BY_ID[chapterId];
    var recipes = getChapterRecipes(chapterId);
    if (!panel || !ch || recipes.length === 0) return;

    var active = state.byId[recipeId] || recipes[0];
    var idx = state.protocols.findIndex(function (p) { return p.id === active.id; });
    var prevP = idx > 0 ? state.protocols[idx - 1] : null;
    var nextP = idx < state.protocols.length - 1 ? state.protocols[idx + 1] : null;

    var html = '';
    html += '<div class="chapter-banner">';
    html += '  <div class="chapter-kicker">Chapter ' + ch.num + ' of 5 · ' + recipes.length + ' recipes ordered by evidence strength</div>';
    html += '  <div class="chapter-banner-head">';
    html += '    <h1 class="chapter-heading">' + escapeHtml(ch.title) + '</h1>';
    html += '    <button type="button" class="btn btn-sm" data-goto-toc="1">← Table of Contents</button>';
    html += '  </div>';
    html += '  <p class="chapter-lead">' + escapeHtml(ch.whenToUse) + '</p>';
    html += '  <div class="chapter-guardrail ' + ch.guardrailClass + '">' + ch.guardrail + '</div>';
    html += '</div>';

    // Mobile Recipe Picker
    html += '<div class="mobile-recipe-picker">';
    html += '  <label for="mobile-picker-' + ch.id + '">Jump to recipe in Chapter ' + ch.num + ':</label>';
    html += '  <select id="mobile-picker-' + ch.id + '" class="mobile-recipe-select">';
    recipes.forEach(function (r) {
      html += '<option value="' + escapeHtml(r.id) + '"' + (r.id === active.id ? ' selected' : '') + '>#' + pad2(r.robustnessRank) + ' — ' + escapeHtml(r.shortName) + ' (Tier ' + r.tier + ', ' + fmtNum(r.citationMetrics.glycoconjugateLandmarkCitations) + ' cites)</option>';
    });
    html += '  </select>';
    html += '</div>';

    html += '<div class="cookbook-spread">';
    // Sticky Left Sidebar
    html += '  <aside class="chapter-sidebar" aria-label="Chapter ' + ch.num + ' recipe index">';
    html += '    <div class="sidebar-head"><span>Chapter ' + ch.num + ' Recipes</span><span class="mono">' + recipes.length + '</span></div>';
    html += '    <ul class="sidebar-list">';
    recipes.forEach(function (r) {
      var isAct = r.id === active.id;
      var tm = TIER_META[r.tier] || TIER_META[4];
      html += '      <li>';
      html += '        <button type="button" class="sidebar-recipe-btn' + (isAct ? ' active' : '') + '" data-sidebar-recipe="' + escapeHtml(r.id) + '"' + (isAct ? ' aria-current="true"' : '') + '>';
      html += '          <span class="sidebar-recipe-top"><span class="tier-dot ' + tm.cls + '" aria-hidden="true"></span><span class="sidebar-recipe-num">#' + pad2(r.robustnessRank) + '</span><span>' + escapeHtml(r.shortName) + '</span></span>';
      html += '          <span class="sidebar-recipe-meta"><span>' + escapeHtml(tm.short) + (hasRetracted(r) ? ' · <span class="sidebar-retracted-flag">Retracted</span>' : '') + '</span><span>' + fmtNum(r.citationMetrics.glycoconjugateLandmarkCitations) + ' cites</span></span>';
      html += '        </button>';
      html += '      </li>';
    });
    html += '    </ul>';
    html += '  </aside>';

    // Main Recipe Sheet
    html += buildRecipeSheetHtml(active, ch, prevP, nextP);
    html += '</div>';

    panel.innerHTML = html;

    // Bind navigation
    var tocBtn = panel.querySelector('[data-goto-toc]');
    if (tocBtn) tocBtn.addEventListener('click', function () { activateTab('toc', { scrollTop: true }); });

    var bcToc = panel.querySelector('[data-bc-toc]');
    if (bcToc) bcToc.addEventListener('click', function (e) { e.preventDefault(); activateTab('toc', { scrollTop: true }); });

    var mobileSel = $('mobile-picker-' + ch.id);
    if (mobileSel) {
      mobileSel.addEventListener('change', function () { navigateToRecipe(mobileSel.value); });
    }

    panel.querySelectorAll('[data-sidebar-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToRecipe(btn.getAttribute('data-sidebar-recipe'));
      });
    });

    bindRecipeSheetEvents(panel, active, prevP, nextP);
  }

  function buildRecipeSheetHtml(p, ch, prevP, nextP) {
    var m = p.mechanism || {};
    var cm = p.citationMetrics || {};
    var pr = p.protocol || {};
    var saved = getChecklistState(p.id);
    var materials = pr.materials || [];
    var steps = pr.steps || [];
    var matDoneCount = saved.materials.filter(function (i) { return i >= 0 && i < materials.length; }).length;
    var stepDoneCount = saved.steps.filter(function (i) { return i >= 0 && i < steps.length; }).length;

    var retractedPapers = (p.papers || []).filter(function (r) { return !!r.isRetracted; });
    var diagramHtml = (window.GlycoDiagrams && typeof window.GlycoDiagrams.render === 'function')
      ? window.GlycoDiagrams.render(m.diagramKey, p)
      : '';

    var h = '';
    h += '<article class="recipe-sheet" id="recipe-sheet-' + escapeHtml(p.id) + '">';
    h += '  <div class="recipe-header">';
    h += '    <div class="recipe-breadcrumb">';
    h += '      <a href="#toc" data-bc-toc="1">Table of Contents</a> <span aria-hidden="true">/</span> ';
    h += '      <span>Chapter ' + ch.num + ': ' + escapeHtml(ch.title) + '</span> <span aria-hidden="true">/</span> ';
    h += '      <span>Recipe #' + pad2(p.robustnessRank) + ' of ' + state.protocols.length + '</span>';
    h += '    </div>';

    var bg = p.benchGuide || null;

    h += '    <div class="recipe-badges">';
    h += tierBadge(p.tier);
    h += feasibilityBadge(p, true);
    h += '<span class="badge badge-neutral mono">Robustness #' + p.robustnessRank + '</span>';
    h += '<span class="badge badge-neutral mono">Citations #' + p.rawCitationRank + '</span>';
    h += glcBadge(m.compatibleWithGlucoseReducingEnd);
    h += '<span class="badge badge-neutral mono">Invented ' + p.yearInvented + '</span>';
    if (retractedPapers.length > 0) {
      h += '<span class="badge badge-retracted">Contains retracted paper</span>';
    }
    h += '    </div>';

    h += '    <h2 class="recipe-title">' + escapeHtml(p.name) + '</h2>';
    h += '    <p class="recipe-clinical">' + sanitizeHtml(p.clinicalStatus) + '</p>';
    if (bg && bg.feasibilityNote) {
      h += '    <div class="feasibility-note-bar">' + feasibilityBadge(p, false) + '<span>' + sanitizeHtml(bg.feasibilityNote) + '</span></div>';
    }

    if (retractedPapers.length > 0) {
      var rNames = retractedPapers.map(function (r) { return escapeHtml(r.authors) + ' (' + r.year + ')'; }).join('; ');
      h += '    <div class="retraction-alert" role="alert">';
      h += '      <strong>Retraction alert:</strong> This recipe cites ' + retractedPapers.length + ' retracted publication (' + rNames + '). Review the caveats and official retraction notice under <em>Verified Primary Literature</em> below before citing or reproducing.';
      h += '    </div>';
    }

    // At-a-Glance Prep Bar
    h += '    <div class="prep-bar">';
    h += '      <div class="prep-tile"><div class="prep-tile-label">BENCH TIME</div><div class="prep-tile-value">' + sanitizeHtml(pr.duration) + '</div></div>';
    h += '      <div class="prep-tile"><div class="prep-tile-label">TYPICAL SCALE</div><div class="prep-tile-value">' + sanitizeHtml(pr.scale) + '</div></div>';
    h += '      <div class="prep-tile"><div class="prep-tile-label">LINKAGE FORMED</div><div class="prep-tile-value">' + sanitizeHtml(m.linkageType) + '</div></div>';
    h += '      <div class="prep-tile"><div class="prep-tile-label">VERIFIED CITATIONS</div><div class="prep-tile-value mono">' + fmtNum(cm.glycoconjugateLandmarkCitations) + ' landmark</div><div class="prep-tile-sub">' + fmtNum(cm.seminalCitations) + ' seminal · ' + fmtNum(cm.glycoconjugateCorpusCount) + ' corpus</div></div>';
    h += '    </div>';
    h += '  </div>';

    // Action Bar
    h += '  <div class="recipe-actions">';
    h += '    <div class="recipe-action-group">';
    h += '      <button type="button" class="btn btn-sm" id="recipe-print-btn">Print Recipe</button>';
    h += '      <button type="button" class="btn btn-sm" id="recipe-copy-md-btn"><span id="recipe-copy-md-label">Copy Markdown</span></button>';
    h += '      <button type="button" class="btn btn-sm" id="recipe-compare-btn">+ Add to Compare</button>';
    h += '    </div>';
    h += '    <div class="recipe-action-group">';
    h += '      <button type="button" class="btn btn-sm" id="recipe-prev-btn"' + (prevP ? '' : ' disabled') + ' title="' + (prevP ? escapeHtml(prevP.shortName) : '') + '">← Prev</button>';
    h += '      <button type="button" class="btn btn-sm" id="recipe-next-btn"' + (nextP ? '' : ' disabled') + ' title="' + (nextP ? escapeHtml(nextP.shortName) : '') + '">Next →</button>';
    h += '    </div>';
    h += '  </div>';

    // Two-Column Cookbook Body
    h += '  <div class="recipe-body">';

    // LEFT COLUMN: Mise en Place
    h += '    <aside class="mise-en-place" aria-label="Reagents and reaction profile">';
    h += '      <section>';
    h += '        <div class="sheet-section-head">';
    h += '          <h3 class="mise-section-title">Reagents &amp; Materials</h3>';
    h += '          <span class="checklist-progress" id="mat-progress">' + matDoneCount + '/' + materials.length + ' ready</span>';
    h += '        </div>';
    h += '        <ul class="materials-checklist">';
    materials.forEach(function (mat, i) {
      var chk = saved.materials.indexOf(i) !== -1;
      h += '          <li class="material-item' + (chk ? ' checked' : '') + '"><label><input type="checkbox" data-mat-idx="' + i + '"' + (chk ? ' checked' : '') + '><span>' + sanitizeHtml(mat) + '</span></label></li>';
    });
    h += '        </ul>';
    h += '        <div style="margin-top:0.55rem;text-align:right;"><button type="button" class="checklist-reset" id="checklist-reset-btn">Reset recipe checks</button></div>';
    h += '      </section>';

    if (bg && Array.isArray(bg.reagentRecipes) && bg.reagentRecipes.length) {
      h += '      <section class="mise-card">';
      h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Fresh Stock Recipes</h3></div>';
      h += '        <ul class="mise-stock-list">';
      bg.reagentRecipes.forEach(function (rr) {
        h += '          <li class="mise-stock-item"><strong>' + sanitizeHtml(rr.name) + '</strong>' + sanitizeHtml(rr.recipe) + '</li>';
      });
      h += '        </ul>';
      h += '      </section>';
    }

    if (bg && Array.isArray(bg.prerequisiteSkills) && bg.prerequisiteSkills.length) {
      h += '      <section class="mise-card">';
      h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Prerequisite Skills</h3></div>';
      h += '        <ul class="mise-bullet-list">';
      bg.prerequisiteSkills.forEach(function (sk) { h += '<li>' + sanitizeHtml(sk) + '</li>'; });
      h += '        </ul>';
      h += '      </section>';
    }

    if (bg && Array.isArray(bg.equipmentNeeded) && bg.equipmentNeeded.length) {
      h += '      <section class="mise-card">';
      h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Equipment Needed</h3></div>';
      h += '        <ul class="mise-bullet-list">';
      bg.equipmentNeeded.forEach(function (eq) { h += '<li>' + sanitizeHtml(eq) + '</li>'; });
      h += '        </ul>';
      h += '      </section>';
    }

    if (bg && Array.isArray(bg.safetyNotes) && bg.safetyNotes.length) {
      h += '      <section class="mise-card mise-card-safety">';
      h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Bench Safety</h3></div>';
      h += '        <ul class="mise-bullet-list">';
      bg.safetyNotes.forEach(function (sn) { h += '<li>' + sanitizeHtml(sn) + '</li>'; });
      h += '        </ul>';
      h += '      </section>';
    }

    h += '      <section>';
    h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Reaction Profile</h3></div>';
    h += '        <dl class="profile-dl">';
    h += '          <div><dt>REACTIVE GROUPS</dt><dd>' + sanitizeHtml(m.reactiveGroups) + '</dd></div>';
    h += '          <div><dt>STOICHIOMETRY CONTROL</dt><dd>' + sanitizeHtml(m.stoichiometryControl) + '</dd></div>';
    h += '          <div><dt>REDUCING-END RULE</dt><dd>' + sanitizeHtml(m.reducingEndConstraint) + '</dd></div>';
    h += '          <div><dt>pH &amp; O-ACETYL SENSITIVITY</dt><dd>' + sanitizeHtml(m.phSensitivity) + '</dd></div>';
    h += '        </dl>';
    h += '      </section>';

    h += '      <section>';
    h += '        <div class="sheet-section-head"><h3 class="mise-section-title">Invented By</h3></div>';
    h += '        <ul class="inventor-mini-list">';
    (p.inventors || []).forEach(function (iv) {
      h += '          <li class="inventor-mini-item"><strong>' + escapeHtml(iv.name) + '</strong> (' + escapeHtml(iv.year) + ')<span class="inventor-mini-affil">' + escapeHtml(iv.affiliation) + '</span><div class="inventor-mini-note">' + sanitizeHtml(iv.contribution) + '</div></li>';
    });
    h += '        </ul>';
    h += '      </section>';
    h += '    </aside>';

    // RIGHT COLUMN: Method
    h += '    <div class="method-column">';

    // Overview & Mechanism
    h += '      <section>';
    h += '        <div class="sheet-section-head"><h3 class="sheet-section-title">Overview &amp; Mechanism</h3></div>';
    h += '        <p class="prose-block">' + sanitizeHtml(p.summary) + '</p>';
    if (pr.overview) {
      h += '        <p class="prose-block">' + sanitizeHtml(pr.overview) + '</p>';
    }
    if (diagramHtml) {
      h += '        <div class="diagram-frame" style="margin-top:0.85rem;">' + diagramHtml + '</div>';
    }
    h += '      </section>';

    // Worked Bench Example (warm parchment box above Procedure)
    if (bg && bg.workedExample) {
      var we = bg.workedExample;
      h += '      <section class="worked-example-box">';
      h += '        <div class="worked-example-kicker">WORKED BENCH EXAMPLE</div>';
      h += '        <h3 class="worked-example-title">' + sanitizeHtml(we.title) + '</h3>';
      if (Array.isArray(we.inputs) && we.inputs.length) {
        h += '        <ul class="worked-example-inputs">';
        we.inputs.forEach(function (inp) { h += '<li>' + sanitizeHtml(inp) + '</li>'; });
        h += '        </ul>';
      }
      h += '        <p class="worked-example-summary">' + sanitizeHtml(we.summary) + '</p>';
      if (we.expectedYield) {
        h += '        <div class="worked-example-yield"><strong>Expected Yield &amp; Ratio:</strong> ' + sanitizeHtml(we.expectedYield) + '</div>';
      }
      h += '      </section>';
    }

    // Step-by-Step Procedure
    h += '      <section>';
    h += '        <div class="sheet-section-head">';
    h += '          <h3 class="sheet-section-title">Method — Step-by-Step Procedure</h3>';
    h += '          <span class="checklist-progress" id="step-progress">' + stepDoneCount + '/' + steps.length + ' steps done</span>';
    h += '        </div>';
    h += '        <ol class="steps-list">';
    steps.forEach(function (st, i) {
      var done = saved.steps.indexOf(i) !== -1;
      h += '          <li class="step-card' + (done ? ' done' : '') + '">';
      h += '            <div class="step-check-col">';
      h += '              <span class="step-num">' + pad2(st.step || (i + 1)) + '</span>';
      h += '              <input type="checkbox" class="step-done-toggle" data-step-idx="' + i + '" aria-label="Mark step ' + (st.step || (i + 1)) + ' complete"' + (done ? ' checked' : '') + '>';
      h += '            </div>';
      h += '            <div class="step-content">';
      h += '              <div class="step-head">';
      h += '                <h4 class="step-title">' + sanitizeHtml(st.title) + '</h4>';
      if (st.conditions) h += '<span class="step-conditions">' + sanitizeHtml(st.conditions) + '</span>';
      h += '              </div>';
      h += '              <p class="step-details">' + sanitizeHtml(st.details) + '</p>';
      h += '            </div>';
      h += '          </li>';
    });
    h += '        </ol>';
    h += '      </section>';

    // Workup & QC
    h += '      <section>';
    h += '        <div class="workup-qc-grid">';
    h += '          <div class="cookbook-box"><h4>Workup &amp; Purification</h4><ul>';
    (pr.purification || []).forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
    h += '          </ul></div>';
    h += '          <div class="cookbook-box"><h4>Analytical QC &amp; Characterization</h4><ul>';
    (pr.characterization || []).forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
    h += '          </ul></div>';
    h += '        </div>';
    h += '      </section>';

    // Critical Controls
    h += '      <section>';
    h += '        <div class="controls-box"><h4>Critical Controls — Do Not Skip</h4><ul>';
    (pr.criticalControls || []).forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
    h += '        </ul></div>';
    h += '      </section>';

    // What Success Looks Like
    if (bg && Array.isArray(bg.whatSuccessLooksLike) && bg.whatSuccessLooksLike.length) {
      h += '      <section>';
      h += '        <div class="success-box"><h4>What Success Looks Like — Pass Checkpoints</h4><ul>';
      bg.whatSuccessLooksLike.forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
      h += '        </ul></div>';
      h += '      </section>';
    }

    // Troubleshooting Table
    if (bg && Array.isArray(bg.troubleshooting) && bg.troubleshooting.length) {
      h += '      <section>';
      h += '        <div class="sheet-section-head"><h3 class="sheet-section-title">Troubleshooting</h3></div>';
      h += '        <div class="table-wrap"><table class="troubleshooting-table"><thead><tr><th>Problem</th><th>Likely Cause</th><th>Fix</th></tr></thead><tbody>';
      bg.troubleshooting.forEach(function (tr) {
        h += '          <tr><td>' + sanitizeHtml(tr.problem) + '</td><td>' + sanitizeHtml(tr.likelyCause) + '</td><td>' + sanitizeHtml(tr.fix) + '</td></tr>';
      });
      h += '        </tbody></table></div>';
      h += '      </section>';
    }

    // Bench Notes: Pros, Cons & Caveats
    h += '      <section>';
    h += '        <div class="sheet-section-head"><h3 class="sheet-section-title">Bench Notes &amp; Trade-offs</h3></div>';
    h += '        <div class="pros-cons-grid" style="margin-bottom:0.95rem;">';
    h += '          <div class="cookbook-box pros-box"><h4>Strengths</h4><ul>';
    (p.pros || []).forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
    h += '          </ul></div>';
    h += '          <div class="cookbook-box cons-box"><h4>Limitations &amp; Trade-offs</h4><ul>';
    (p.cons || []).forEach(function (x) { h += '<li>' + sanitizeHtml(x) + '</li>'; });
    h += '          </ul></div>';
    h += '        </div>';
    if (p.caveats) {
      h += '        <div class="caveats-box' + (retractedPapers.length > 0 ? ' is-retracted' : '') + '"><strong>Watch out:</strong> ' + sanitizeHtml(p.caveats) + '</div>';
    }
    h += '      </section>';

    // Verified Primary Literature
    h += '      <section>';
    h += '        <div class="sheet-section-head"><h3 class="sheet-section-title">Verified Primary Literature</h3><span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">' + (p.papers || []).length + ' papers</span></div>';
    h += '        <ul class="paper-list">';
    (p.papers || []).forEach(function (r) {
      var roleLabel = String(r.role || 'paper').replace(/_/g, ' ');
      h += '          <li class="paper-card' + (r.isRetracted ? ' retracted' : '') + '">';
      h += '            <div class="paper-top">';
      h += '              <span class="badge ' + (r.isRetracted ? 'badge-retracted' : 'badge-neutral') + '">' + escapeHtml(r.isRetracted ? 'RETRACTED' : roleLabel) + '</span>';
      h += '              <span class="mono" style="font-size:0.74rem;color:var(--ink-secondary);">' + fmtNum(r.citedByCount) + ' citations</span>';
      h += '            </div>';
      h += '            <div class="paper-title">' + escapeHtml(r.title) + '</div>';
      h += '            <div class="paper-meta">' + escapeHtml(r.authors) + ' · <em>' + escapeHtml(r.journal) + '</em> (' + escapeHtml(r.year) + ')</div>';
      if (r.note) h += '<div class="paper-note">' + sanitizeHtml(r.note) + '</div>';
      h += '            <div class="paper-links">';
      if (r.doi) h += '<a href="' + escapeHtml(safeUrl('https://doi.org/' + r.doi)) + '" target="_blank" rel="noopener noreferrer">DOI: ' + escapeHtml(r.doi) + '</a>';
      if (r.openalexUrl) h += '<a href="' + escapeHtml(safeUrl(r.openalexUrl)) + '" target="_blank" rel="noopener noreferrer">OpenAlex</a>';
      if (r.pubmedUrl) h += '<a href="' + escapeHtml(safeUrl(r.pubmedUrl)) + '" target="_blank" rel="noopener noreferrer">PubMed (' + escapeHtml(r.pmid) + ')</a>';
      h += '            </div>';
      h += '          </li>';
    });
    h += '        </ul>';
    if (cm.corpusQuery) {
      h += '        <div class="query-box">';
      h += '          <div class="query-text"><strong>OpenAlex corpus query:</strong> ' + escapeHtml(cm.corpusQuery) + '</div>';
      h += '          <button type="button" class="btn btn-sm" id="copy-query-btn">Copy</button>';
      h += '        </div>';
    }
    h += '      </section>';

    h += '    </div>'; // method-column
    h += '  </div>'; // recipe-body
    h += '</article>';
    return h;
  }

  function bindRecipeSheetEvents(panel, p, prevP, nextP) {
    var printBtn = $('recipe-print-btn');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    var copyBtn = $('recipe-copy-md-btn');
    var copyLabel = $('recipe-copy-md-label');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(protocolToMarkdown(p)).then(function (ok) {
          if (ok === true) {
            if (copyLabel) copyLabel.textContent = 'Copied!';
            showToast('Recipe copied as Markdown');
            setTimeout(function () {
              if (copyLabel) copyLabel.textContent = 'Copy Markdown';
            }, 2000);
          } else {
            showToast('Copy failed — select text manually');
          }
        });
      });
    }

    var cmpBtn = $('recipe-compare-btn');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        if (state.compareSlots.indexOf(p.id) === -1) {
          if (state.compareSlots.length >= 4) {
            state.compareSlots[3] = p.id;
          } else {
            state.compareSlots.push(p.id);
          }
        }
        state.pendingScrollToCompare = true;
        activateTab('ranking', { scrollTop: false });
        showToast('Added "' + p.shortName + '" to Comparison Matrix');
      });
    }

    var prevBtn = $('recipe-prev-btn');
    if (prevBtn && prevP) prevBtn.addEventListener('click', function () { navigateToRecipe(prevP.id); });
    var nextBtn = $('recipe-next-btn');
    if (nextBtn && nextP) nextBtn.addEventListener('click', function () { navigateToRecipe(nextP.id); });

    var qBtn = $('copy-query-btn');
    if (qBtn && p.citationMetrics && p.citationMetrics.corpusQuery) {
      qBtn.addEventListener('click', function () {
        copyText(p.citationMetrics.corpusQuery).then(function (ok) {
          showToast(ok === true ? 'OpenAlex query copied' : 'Copy failed — select text manually');
        });
      });
    }

    // Persistent Checklists
    var matCount = (p.protocol.materials || []).length;
    var stepCount = (p.protocol.steps || []).length;

    panel.querySelectorAll('[data-mat-idx]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var idx = parseInt(chk.getAttribute('data-mat-idx'), 10);
        var saved = getChecklistState(p.id);
        var pos = saved.materials.indexOf(idx);
        if (chk.checked && pos === -1) saved.materials.push(idx);
        if (!chk.checked && pos !== -1) saved.materials.splice(pos, 1);
        saveChecklistState(p.id, saved);
        var li = chk.closest('.material-item');
        if (li) li.classList.toggle('checked', chk.checked);
        var prog = $('mat-progress');
        if (prog) prog.textContent = saved.materials.length + '/' + matCount + ' ready';
      });
    });

    panel.querySelectorAll('[data-step-idx]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var idx = parseInt(chk.getAttribute('data-step-idx'), 10);
        var saved = getChecklistState(p.id);
        var pos = saved.steps.indexOf(idx);
        if (chk.checked && pos === -1) saved.steps.push(idx);
        if (!chk.checked && pos !== -1) saved.steps.splice(pos, 1);
        saveChecklistState(p.id, saved);
        var card = chk.closest('.step-card');
        if (card) card.classList.toggle('done', chk.checked);
        var prog = $('step-progress');
        if (prog) prog.textContent = saved.steps.length + '/' + stepCount + ' steps done';
      });
    });

    var resetBtn = $('checklist-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        saveChecklistState(p.id, { materials: [], steps: [] });
        panel.querySelectorAll('[data-mat-idx]').forEach(function (c) {
          c.checked = false;
          var li = c.closest('.material-item');
          if (li) li.classList.remove('checked');
        });
        panel.querySelectorAll('[data-step-idx]').forEach(function (c) {
          c.checked = false;
          var card = c.closest('.step-card');
          if (card) card.classList.remove('done');
        });
        var mp = $('mat-progress');
        if (mp) mp.textContent = '0/' + matCount + ' ready';
        var sp = $('step-progress');
        if (sp) sp.textContent = '0/' + stepCount + ' steps done';
        showToast('Recipe checklist cleared');
      });
    }
  }

  /* =================================================================
     TAB 7: RANKINGS & COMPARE
     ================================================================= */
  function renderRankingTab() {
    var panel = $('panel-ranking');
    var html = '';
    html += '<div class="chapter-banner">';
    html += '  <div class="chapter-kicker">Cross-Chapter Evidence &amp; Selection</div>';
    html += '  <h1 class="chapter-heading">Rankings &amp; Side-by-Side Compare</h1>';
    html += '  <p class="chapter-lead">Compare verified OpenAlex citation counts against clinical robustness tiers, sort the master index, and line up 2–4 recipes side by side to choose the right chemistry for your antigen.</p>';
    html += '</div>';

    // Chart card
    html += '<section class="section-card">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Citations vs. Robustness Tier</h2><p class="section-sub">Ordered by evidence tier and verified OpenAlex citations. Click any bar to open the full recipe sheet.</p></div>';
    html += '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">';
    html += '      <div class="segmented-group" role="group" aria-label="Citation metric">';
    html += '        <button type="button" class="seg-btn' + (state.chartMetric === 'glycoconjugateLandmarkCitations' ? ' active' : '') + '" data-metric="glycoconjugateLandmarkCitations">Landmark</button>';
    html += '        <button type="button" class="seg-btn' + (state.chartMetric === 'seminalCitations' ? ' active' : '') + '" data-metric="seminalCitations">Seminal</button>';
    html += '        <button type="button" class="seg-btn' + (state.chartMetric === 'glycoconjugateCorpusCount' ? ' active' : '') + '" data-metric="glycoconjugateCorpusCount">Corpus</button>';
    html += '      </div>';
    html += '      <div class="segmented-group" role="group" aria-label="Axis scale">';
    html += '        <button type="button" class="seg-btn' + (state.chartScale === 'linear' ? ' active' : '') + '" data-scale="linear">Linear</button>';
    html += '        <button type="button" class="seg-btn' + (state.chartScale === 'sqrt' ? ' active' : '') + '" data-scale="sqrt">Sqrt</button>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="chart-legend">';
    html += '    <span class="legend-item"><span class="tier-dot tier1"></span>Tier 1 Gold Standard</span>';
    html += '    <span class="legend-item"><span class="tier-dot tier2"></span>Tier 2 Clinical / Broad</span>';
    html += '    <span class="legend-item"><span class="tier-dot tier3"></span>Tier 3 Preclinical</span>';
    html += '    <span class="legend-item"><span class="tier-dot tier4"></span>Tier 4 Emerging / Contested</span>';
    html += '    <span class="legend-item"><span class="tier-dot" style="background:var(--retracted);"></span>Retracted paper flagged</span>';
    html += '  </div>';
    html += '  <div class="bar-chart" id="ranking-bar-chart"></div>';
    html += '</section>';

    // Side-by-Side Comparison Matrix
    html += '<section class="section-card" id="compare-section">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Side-by-Side Recipe Comparison Matrix</h2><p class="section-sub">Compare up to 4 protocols across linkage chemistry, glucose reducing-end rules, pH/O-acetyl stability, citations, and controls.</p></div>';
    html += '  </div>';
    html += '  <div class="compare-presets">';
    html += '    <span class="preset-label">Presets:</span>';
    html += '    <button type="button" class="btn btn-sm" data-preset="licensed">Licensed Vaccines</button>';
    html += '    <button type="button" class="btn btn-sm" data-preset="spn-glc"><em>S. pneumoniae</em> Glc-End</button>';
    html += '    <button type="button" class="btn btn-sm" data-preset="invivo">In Vivo OSTs</button>';
    html += '    <button type="button" class="btn btn-sm" data-preset="site-sel">Site-Selective Toolbox</button>';
    html += '    <button type="button" class="btn btn-sm" data-preset="contested">Contested vs. Emerging</button>';
    html += '  </div>';
    html += '  <div class="compare-selectors" id="compare-selectors"></div>';
    html += '  <div class="table-wrap" id="compare-matrix-wrap"></div>';
    html += '</section>';

    // Master Index Table
    html += '<section class="section-card">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Master Evidence Index (34 Recipes)</h2><p class="section-sub">Click any row to open its full cookbook recipe sheet.</p></div>';
    html += '  </div>';
    html += '  <div class="control-bar">';
    html += '    <select id="index-sort-select" class="select-input" style="width:auto;" aria-label="Sort index table">';
    html += '      <option value="robustness"' + (state.indexSort === 'robustness' ? ' selected' : '') + '>Sort: Robustness Tier + Citations</option>';
    html += '      <option value="citations"' + (state.indexSort === 'citations' ? ' selected' : '') + '>Sort: Pure Citation Count</option>';
    html += '      <option value="year"' + (state.indexSort === 'year' ? ' selected' : '') + '>Sort: Year Invented (oldest first)</option>';
    html += '      <option value="alpha"' + (state.indexSort === 'alpha' ? ' selected' : '') + '>Sort: Alphabetical</option>';
    html += '    </select>';
    html += '    <select id="index-tier-select" class="select-input" style="width:auto;" aria-label="Filter by tier">';
    html += '      <option value="all"' + (state.indexTier === 'all' ? ' selected' : '') + '>All Tiers</option>';
    html += '      <option value="1"' + (state.indexTier === '1' ? ' selected' : '') + '>Tier 1 Only</option>';
    html += '      <option value="2"' + (state.indexTier === '2' ? ' selected' : '') + '>Tier 2 Only</option>';
    html += '      <option value="3"' + (state.indexTier === '3' ? ' selected' : '') + '>Tier 3 Only</option>';
    html += '      <option value="4"' + (state.indexTier === '4' ? ' selected' : '') + '>Tier 4 Only</option>';
    html += '    </select>';
    html += '    <label class="bib-checkbox-label"><input type="checkbox" id="index-glc-check"' + (state.indexGlc ? ' checked' : '') + '> Glc reducing-end compatible only</label>';
    html += '  </div>';
    html += '  <div class="table-wrap" id="master-index-table"></div>';
    html += '</section>';

    panel.innerHTML = html;

    renderBarChart();
    renderCompareMatrix();
    renderMasterIndexTable();

    panel.querySelectorAll('[data-metric]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.chartMetric = btn.getAttribute('data-metric');
        panel.querySelectorAll('[data-metric]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderBarChart();
      });
    });

    panel.querySelectorAll('[data-scale]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.chartScale = btn.getAttribute('data-scale');
        panel.querySelectorAll('[data-scale]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderBarChart();
      });
    });

    var presets = {
      licensed: ['cnbr-adh', 'synthetic-oligosaccharide-aga', 'reductive-amination', 'cdap-cyanylation'],
      'spn-glc': ['reductive-amination', 'cdap-cyanylation', 'pgls-o-linked-ost', 'maps-affinity-coupling'],
      invivo: ['pglb-n-linked-ost', 'pgll-o-linked-ost', 'pgls-o-linked-ost', 'eukaryotic-host-glycoengineering'],
      'site-sel': ['click-cuaac-spaac', 'oxime-hydrazone', 'ncl-epl', 'iedda'],
      contested: ['ribosomal-incorporation-gce-fit', 'cell-free-glycoprotein-synthesis-ivax', 'peptide-asparaginyl-ligase-lpla']
    };

    panel.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ids = presets[btn.getAttribute('data-preset')] || [];
        state.compareSlots = ids.filter(function (id) { return !!state.byId[id]; });
        renderCompareMatrix();
      });
    });

    $('index-sort-select').addEventListener('change', function (e) { state.indexSort = e.target.value; renderMasterIndexTable(); });
    $('index-tier-select').addEventListener('change', function (e) { state.indexTier = e.target.value; renderMasterIndexTable(); });
    $('index-glc-check').addEventListener('change', function (e) { state.indexGlc = e.target.checked; renderMasterIndexTable(); });
  }

  function renderBarChart() {
    var wrap = $('ranking-bar-chart');
    if (!wrap) return;
    var metric = state.chartMetric;
    var vals = state.protocols.map(function (p) { return Number(p.citationMetrics[metric]) || 0; });
    var maxVal = Math.max.apply(null, vals.concat([1]));
    var denom = state.chartScale === 'sqrt' ? Math.sqrt(maxVal) : maxVal;

    var h = '';
    state.protocols.forEach(function (p) {
      var v = Number(p.citationMetrics[metric]) || 0;
      var scaled = state.chartScale === 'sqrt' ? Math.sqrt(v) : v;
      var pct = Math.max(v > 0 ? 1.5 : 0, (scaled / denom) * 100);
      var barCls = hasRetracted(p) ? 'retracted-bar' : ('tier' + p.tier);
      h += '<button type="button" class="bar-row" data-chart-recipe="' + escapeHtml(p.id) + '" title="Open recipe: ' + escapeHtml(p.name) + '">';
      h += '  <span class="bar-rank">#' + p.robustnessRank + '</span>';
      h += '  <span class="bar-label">' + escapeHtml(p.shortName) + '</span>';
      h += '  <span class="bar-track"><span class="bar-fill ' + barCls + '" style="width:' + pct.toFixed(2) + '%;"></span></span>';
      h += '  <span class="bar-value">' + fmtNum(v) + '</span>';
      h += '</button>';
    });
    wrap.innerHTML = h;

    wrap.querySelectorAll('[data-chart-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToRecipe(btn.getAttribute('data-chart-recipe'));
      });
    });
  }

  function renderCompareMatrix() {
    var selWrap = $('compare-selectors');
    var matWrap = $('compare-matrix-wrap');
    if (!selWrap || !matWrap) return;

    var selHtml = '';
    for (var s = 0; s < 4; s++) {
      var cur = state.compareSlots[s] || '';
      selHtml += '<div class="slot-field"><label for="cmp-slot-' + s + '">RECIPE ' + (s + 1) + (s >= 2 ? ' (OPTIONAL)' : '') + '</label>';
      selHtml += '<select id="cmp-slot-' + s + '" class="select-input" data-cmp-slot="' + s + '">';
      selHtml += '<option value="">— None —</option>';
      state.protocols.forEach(function (p) {
        selHtml += '<option value="' + escapeHtml(p.id) + '"' + (p.id === cur ? ' selected' : '') + '>#' + p.robustnessRank + ' ' + escapeHtml(p.shortName) + '</option>';
      });
      selHtml += '</select></div>';
    }
    selWrap.innerHTML = selHtml;

    selWrap.querySelectorAll('[data-cmp-slot]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var idx = parseInt(sel.getAttribute('data-cmp-slot'), 10);
        var val = sel.value;
        var next = [];
        for (var i = 0; i < 4; i++) {
          var v = (i === idx) ? val : (state.compareSlots[i] || '');
          if (v && next.indexOf(v) === -1) next.push(v);
        }
        state.compareSlots = next;
        renderCompareMatrix();
      });
    });

    var chosen = state.compareSlots.map(function (id) { return state.byId[id]; }).filter(Boolean);
    if (chosen.length === 0) {
      matWrap.innerHTML = '<div class="empty-state">Select 2 to 4 recipes above to compare side by side.</div>';
      return;
    }

    var rows = [
      { label: 'Chapter', fn: function (p) { var c = CHAPTER_BY_ID[p.categoryId]; return 'Ch. ' + (c ? c.num : '') + ': ' + escapeHtml(p.categoryLabel); } },
      { label: 'Robustness Tier', fn: function (p) { return tierBadge(p.tier) + ' <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">#' + p.robustnessRank + '</span>'; } },
      { label: 'Citations (L / S / C)', fn: function (p) { return '<span class="mono">' + fmtNum(p.citationMetrics.glycoconjugateLandmarkCitations) + ' / ' + fmtNum(p.citationMetrics.seminalCitations) + ' / ' + fmtNum(p.citationMetrics.glycoconjugateCorpusCount) + '</span>'; } },
      { label: 'Year Invented', fn: function (p) { return '<span class="mono">' + p.yearInvented + '</span> (glyco: ' + p.glycoconjugateYear + ')'; } },
      { label: 'Bench Duration', fn: function (p) { return sanitizeHtml(p.protocol.duration); } },
      { label: 'Typical Scale', fn: function (p) { return sanitizeHtml(p.protocol.scale); } },
      { label: 'Linkage Type', fn: function (p) { return sanitizeHtml(p.mechanism.linkageType); } },
      { label: 'Stoichiometry', fn: function (p) { return sanitizeHtml(p.mechanism.stoichiometryControl); } },
      { label: 'Glc Reducing-End', fn: function (p) { return glcBadge(p.mechanism.compatibleWithGlucoseReducingEnd); } },
      { label: 'Reducing-End Rule', fn: function (p) { return sanitizeHtml(p.mechanism.reducingEndConstraint); } },
      { label: 'pH / O-Acetyl', fn: function (p) { return sanitizeHtml(p.mechanism.phSensitivity); } },
      { label: 'Clinical Status', fn: function (p) { return sanitizeHtml(p.clinicalStatus); } },
      { label: 'Top Strengths', fn: function (p) { return sanitizeHtml((p.pros || []).slice(0, 2).join(' · ')); } },
      { label: 'Key Limitations', fn: function (p) { return sanitizeHtml((p.cons || []).slice(0, 2).join(' · ')); } },
      { label: 'Key Control', fn: function (p) { return sanitizeHtml((p.protocol.criticalControls || [])[0] || '—'); } }
    ];

    var th = '<table class="data-table compare-table"><thead><tr><th>Attribute</th>';
    chosen.forEach(function (p) {
      th += '<th><button type="button" class="recipe-chip" data-open-from-cmp="' + escapeHtml(p.id) + '" style="font-weight:600;">' + escapeHtml(p.shortName) + ' →</button>' + (hasRetracted(p) ? ' <span class="badge badge-retracted">Retracted</span>' : '') + '</th>';
    });
    th += '</tr></thead><tbody>';
    rows.forEach(function (row) {
      th += '<tr><td class="attr-col">' + escapeHtml(row.label) + '</td>';
      chosen.forEach(function (p) {
        th += '<td>' + row.fn(p) + '</td>';
      });
      th += '</tr>';
    });
    th += '</tbody></table>';
    matWrap.innerHTML = th;

    matWrap.querySelectorAll('[data-open-from-cmp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToRecipe(btn.getAttribute('data-open-from-cmp'));
      });
    });
  }

  function renderMasterIndexTable() {
    var wrap = $('master-index-table');
    if (!wrap) return;
    var list = state.protocols.filter(function (p) {
      if (state.indexTier !== 'all' && String(p.tier) !== state.indexTier) return false;
      if (state.indexGlc && p.mechanism.compatibleWithGlucoseReducingEnd !== true) return false;
      return true;
    }).slice();

    list.sort(function (a, b) {
      if (state.indexSort === 'citations') return a.rawCitationRank - b.rawCitationRank;
      if (state.indexSort === 'year') return (a.yearInvented - b.yearInvented) || (a.robustnessRank - b.robustnessRank);
      if (state.indexSort === 'alpha') return a.name.localeCompare(b.name);
      return a.robustnessRank - b.robustnessRank;
    });

    var h = '<table class="data-table"><thead><tr><th>Rank</th><th>Recipe</th><th>Chapter</th><th>Tier</th><th>Year</th><th>Landmark</th><th>Seminal</th><th>Glc-End</th></tr></thead><tbody>';
    list.forEach(function (p) {
      var ch = CHAPTER_BY_ID[p.categoryId];
      h += '<tr class="clickable-row" data-idx-recipe="' + escapeHtml(p.id) + '">';
      h += '<td class="mono">#' + pad2(p.robustnessRank) + '</td>';
      h += '<td><strong>' + escapeHtml(p.shortName) + '</strong>' + (hasRetracted(p) ? ' <span class="badge badge-retracted">Retracted</span>' : '') + '</td>';
      h += '<td>Ch. ' + (ch ? ch.num : '') + '</td>';
      h += '<td>' + tierBadge(p.tier) + '</td>';
      h += '<td class="mono">' + p.yearInvented + '</td>';
      h += '<td class="mono">' + fmtNum(p.citationMetrics.glycoconjugateLandmarkCitations) + '</td>';
      h += '<td class="mono">' + fmtNum(p.citationMetrics.seminalCitations) + '</td>';
      h += '<td>' + glcBadge(p.mechanism.compatibleWithGlucoseReducingEnd) + '</td>';
      h += '</tr>';
    });
    h += '</tbody></table>';
    wrap.innerHTML = h;

    wrap.querySelectorAll('[data-idx-recipe]').forEach(function (row) {
      row.addEventListener('click', function () {
        navigateToRecipe(row.getAttribute('data-idx-recipe'));
      });
    });
  }

  /* =================================================================
     TAB 8: INVENTORS, TIMELINE, METHODOLOGY & BIBLIOGRAPHY
     ================================================================= */
  function buildInventorsAggregate() {
    var map = {};
    state.protocols.forEach(function (p) {
      (p.inventors || []).forEach(function (iv) {
        var key = iv.name.trim();
        if (!map[key]) {
          map[key] = {
            name: key,
            affiliations: {},
            years: [],
            recipes: [],
            landmarkTotal: 0
          };
        }
        if (iv.affiliation) map[key].affiliations[iv.affiliation] = true;
        if (iv.year) map[key].years.push(iv.year);
        if (!map[key].recipes.some(function (r) { return r.id === p.id; })) {
          map[key].recipes.push(p);
          map[key].landmarkTotal += Number(p.citationMetrics.glycoconjugateLandmarkCitations) || 0;
        }
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return (b.landmarkTotal - a.landmarkTotal) || a.name.localeCompare(b.name);
    });
  }

  function renderBibliographyTab() {
    var panel = $('panel-bibliography');
    var allInventors = buildInventorsAggregate();

    var html = '';
    html += '<div class="chapter-banner">';
    html += '  <div class="chapter-kicker">Provenance, Pioneers &amp; Verification</div>';
    html += '  <h1 class="chapter-heading">Inventors &amp; Verified Sources</h1>';
    html += '  <p class="chapter-lead">Chronological lineage from 1929 to 2026, ' + allInventors.length + ' contributing investigators, ranking rubric, license disclosures, and the complete searchable bibliography of ' + state.sources.length + ' OpenAlex/PubMed-verified papers.</p>';
    html += '</div>';

    // Historical Timeline
    html += '<section class="section-card">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Historical Timeline (1929–2026)</h2><p class="section-sub">Click any milestone to jump straight to its bench recipe sheet.</p></div>';
    html += '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">';
    html += '      <select id="tl-tier-sel" class="select-input" style="width:auto;" aria-label="Filter timeline by tier"><option value="all">All Tiers</option><option value="1">Tier 1</option><option value="2">Tier 2</option><option value="3">Tier 3</option><option value="4">Tier 4</option></select>';
    html += '      <select id="tl-cat-sel" class="select-input" style="width:auto;" aria-label="Filter timeline by chapter"><option value="all">All Chapters</option>';
    CHAPTERS.forEach(function (c) {
      html += '<option value="' + c.id + '">Ch. ' + c.num + ': ' + escapeHtml(c.title) + '</option>';
    });
    html += '      </select>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="timeline-list" id="timeline-container"></div>';
    html += '</section>';

    // Inventors Directory
    html += '<section class="section-card" id="inventors-section">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Inventors Directory (' + allInventors.length + ' Investigators)</h2><p class="section-sub">Search by investigator name, institution, or recipe.</p></div>';
    html += '    <input type="search" id="inventor-search-input" class="search-input" style="max-width:300px;padding-left:0.85rem;" placeholder="Filter inventors or institutions…" value="' + escapeHtml(state.inventorSearch) + '" aria-label="Search inventors">';
    html += '  </div>';
    html += '  <div class="inventors-grid" id="inventors-grid"></div>';
    html += '</section>';

    // Methodology & Attribution
    html += '<section class="section-card">';
    html += '  <h2 class="section-title" style="margin-bottom:0.35rem;">Robustness Ranking Methodology &amp; Data Attribution</h2>';
    html += '  <p class="section-sub">' + escapeHtml(state.meta ? state.meta.rankingMethodology : '') + '</p>';
    html += '  <div class="methodology-grid">';
    [1, 2, 3, 4].forEach(function (t) {
      var tm = TIER_META[t];
      html += '<div class="tier-rubric-card"><strong>' + escapeHtml(tm.short) + '</strong>' + escapeHtml(tm.desc) + '</div>';
    });
    html += '  </div>';
    html += '  <p style="font-size:0.82rem;color:var(--ink-secondary);margin:0;">Citation metadata and abstracts were retrieved from <a href="https://help.openalex.org/" target="_blank" rel="noopener noreferrer">OpenAlex</a> and cross-checked against <a href="https://pubmed.ncbi.nlm.nih.gov/disclaimer/" target="_blank" rel="noopener noreferrer">PubMed</a> / <a href="https://www.ncbi.nlm.nih.gov/home/about/policies/" target="_blank" rel="noopener noreferrer">NCBI Policies</a> (' + escapeHtml(state.meta ? state.meta.generatedAt : '2026-12-25') + '). Note: corpus counts reflect each recipe\u2019s OpenAlex query scope (<code>title_and_abstract.search:</code> for Ch. 5, PglS, and tightened high-noise Ch. 1\u20134 queries; broader full-text queries elsewhere). Always verify individual article licenses before redistribution.</p>';
    html += '</section>';

    // Searchable Verified Bibliography
    html += '<section class="section-card">';
    html += '  <div class="section-head-row">';
    html += '    <div><h2 class="section-title">Verified Bibliography (<span id="bib-count">' + state.sources.length + '</span> Unique Papers)</h2><p class="section-sub">Every DOI, year, title, citation count, and retraction status cross-checked live against OpenAlex.</p></div>';
    html += '  </div>';
    html += '  <div class="control-bar">';
    html += '    <input type="search" id="bib-search-input" class="search-input" style="max-width:340px;padding-left:0.85rem;" placeholder="Search title, author, journal, DOI…" value="' + escapeHtml(state.bibSearch) + '" aria-label="Search bibliography">';
    html += '    <select id="bib-sort-select" class="select-input" style="width:auto;" aria-label="Sort bibliography">';
    html += '      <option value="citedByCount"' + (state.bibSort === 'citedByCount' ? ' selected' : '') + '>Sort: Most Cited</option>';
    html += '      <option value="year"' + (state.bibSort === 'year' ? ' selected' : '') + '>Sort: Newest First</option>';
    html += '      <option value="title"' + (state.bibSort === 'title' ? ' selected' : '') + '>Sort: Title A–Z</option>';
    html += '    </select>';
    html += '    <label class="bib-checkbox-label"><input type="checkbox" id="bib-retracted-check"' + (state.bibRetractedOnly ? ' checked' : '') + '> Retracted only</label>';
    html += '  </div>';
    html += '  <div class="table-wrap" id="bib-table-wrap"></div>';
    html += '</section>';

    panel.innerHTML = html;

    renderTimeline();
    renderInventors(allInventors);
    renderBibliographyTable();

    var tlTier = $('tl-tier-sel');
    var tlCat = $('tl-cat-sel');
    tlTier.value = state.timelineTier;
    tlCat.value = state.timelineCategory;
    tlTier.addEventListener('change', function () { state.timelineTier = tlTier.value; renderTimeline(); });
    tlCat.addEventListener('change', function () { state.timelineCategory = tlCat.value; renderTimeline(); });

    $('inventor-search-input').addEventListener('input', function (e) {
      state.inventorSearch = e.target.value;
      renderInventors(allInventors);
    });

    $('bib-search-input').addEventListener('input', function (e) { state.bibSearch = e.target.value; renderBibliographyTable(); });
    $('bib-sort-select').addEventListener('change', function (e) { state.bibSort = e.target.value; renderBibliographyTable(); });
    $('bib-retracted-check').addEventListener('change', function (e) { state.bibRetractedOnly = e.target.checked; renderBibliographyTable(); });
  }

  function renderTimeline() {
    var wrap = $('timeline-container');
    if (!wrap) return;
    var items = state.protocols.filter(function (p) {
      if (state.timelineTier !== 'all' && String(p.tier) !== state.timelineTier) return false;
      if (state.timelineCategory !== 'all' && p.categoryId !== state.timelineCategory) return false;
      return true;
    }).slice().sort(function (a, b) {
      return (a.yearInvented - b.yearInvented) || (a.robustnessRank - b.robustnessRank);
    });

    if (items.length === 0) {
      wrap.innerHTML = '<div class="empty-state">No timeline milestones match the selected filters.</div>';
      return;
    }

    var h = '';
    items.forEach(function (p) {
      var ch = CHAPTER_BY_ID[p.categoryId];
      var lead = (p.inventors || []).map(function (iv) { return iv.name; }).slice(0, 3).join(', ');
      h += '<div class="timeline-item" role="button" tabindex="0" data-tl-recipe="' + escapeHtml(p.id) + '">';
      h += '  <span class="timeline-dot tier' + p.tier + '" aria-hidden="true"></span>';
      h += '  <div class="timeline-head">';
      h += '    <div><span class="timeline-year">' + p.yearInvented + '</span> · <span class="timeline-title">' + escapeHtml(p.name) + '</span></div>';
      h += '    <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">' + tierBadge(p.tier) + (hasRetracted(p) ? '<span class="badge badge-retracted">Retracted</span>' : '') + '</div>';
      h += '  </div>';
      h += '  <p class="timeline-desc">Ch. ' + (ch ? ch.num : '') + ' · <strong>' + escapeHtml(lead) + '</strong> · ' + fmtNum(p.citationMetrics.glycoconjugateLandmarkCitations) + ' landmark citations</p>';
      h += '</div>';
    });
    wrap.innerHTML = h;

    wrap.querySelectorAll('[data-tl-recipe]').forEach(function (el) {
      var open = function () { navigateToRecipe(el.getAttribute('data-tl-recipe')); };
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function renderInventors(allInventors) {
    var grid = $('inventors-grid');
    if (!grid) return;
    var q = state.inventorSearch.trim().toLowerCase();
    var filtered = allInventors.filter(function (iv) {
      if (!q) return true;
      var hay = [iv.name, Object.keys(iv.affiliations).join(' '), iv.recipes.map(function (r) { return r.name; }).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">No investigators match your search.</div>';
      return;
    }

    var h = '';
    filtered.forEach(function (iv) {
      var affil = Object.keys(iv.affiliations).slice(0, 2).join('; ');
      var minY = iv.years.length ? Math.min.apply(null, iv.years) : '';
      var maxY = iv.years.length ? Math.max.apply(null, iv.years) : '';
      var span = minY === maxY ? String(minY) : (minY + '–' + maxY);
      h += '<div class="inventor-card">';
      h += '  <div class="inventor-name">' + escapeHtml(iv.name) + '</div>';
      h += '  <div class="inventor-affil">' + escapeHtml(affil) + '</div>';
      h += '  <div class="inventor-stats">' + escapeHtml(span) + ' · ' + iv.recipes.length + (iv.recipes.length === 1 ? ' recipe' : ' recipes') + ' · ' + fmtNum(iv.landmarkTotal) + ' landmark cites</div>';
      h += '  <div class="chip-row">';
      iv.recipes.forEach(function (r) {
        h += '<button type="button" class="recipe-chip" data-inv-recipe="' + escapeHtml(r.id) + '">' + escapeHtml(r.shortName) + '</button>';
      });
      h += '  </div>';
      h += '</div>';
    });
    grid.innerHTML = h;

    grid.querySelectorAll('[data-inv-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToRecipe(btn.getAttribute('data-inv-recipe'));
      });
    });
  }

  function renderBibliographyTable() {
    var wrap = $('bib-table-wrap');
    var countEl = $('bib-count');
    if (!wrap) return;
    var q = state.bibSearch.trim().toLowerCase();
    var filtered = state.sources.filter(function (s) {
      if (state.bibRetractedOnly && !s.isRetracted) return false;
      if (!q) return true;
      var hay = [s.title, s.authors, s.journal, s.doi, (s.usedInProtocols || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice();

    filtered.sort(function (a, b) {
      if (state.bibSort === 'year') return (b.year - a.year) || (b.citedByCount - a.citedByCount);
      if (state.bibSort === 'title') return String(a.title || '').localeCompare(String(b.title || ''));
      return (b.citedByCount - a.citedByCount) || (b.year - a.year);
    });

    if (countEl) countEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      wrap.innerHTML = '<div class="empty-state">No papers match your filter.</div>';
      return;
    }

    var h = '<table class="data-table"><thead><tr><th>Paper &amp; Authors</th><th>Journal / Year</th><th>Citations</th><th>Used In</th><th>Links</th></tr></thead><tbody>';
    filtered.forEach(function (s) {
      h += '<tr' + (s.isRetracted ? ' style="background:var(--retracted-bg);"' : '') + '>';
      h += '<td><strong>' + escapeHtml(s.title) + '</strong>' + (s.isRetracted ? ' <span class="badge badge-retracted">RETRACTED</span>' : '') + '<div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:0.18rem;">' + escapeHtml(s.authors) + '</div></td>';
      h += '<td><em>' + escapeHtml(s.journal) + '</em><br><span class="mono" style="font-size:0.75rem;">' + escapeHtml(s.year) + '</span></td>';
      h += '<td class="mono">' + fmtNum(s.citedByCount) + '</td>';
      h += '<td><div class="chip-row">';
      (s.usedInProtocols || []).forEach(function (rid) {
        var rp = state.byId[rid];
        if (rp) h += '<button type="button" class="recipe-chip" data-bib-recipe="' + escapeHtml(rid) + '">' + escapeHtml(rp.shortName) + '</button>';
      });
      h += '</div></td>';
      h += '<td class="mono" style="font-size:0.73rem;white-space:nowrap;">';
      if (s.doi) h += '<a href="' + escapeHtml(safeUrl('https://doi.org/' + s.doi)) + '" target="_blank" rel="noopener noreferrer">DOI</a> ';
      if (s.openalexUrl) h += '· <a href="' + escapeHtml(safeUrl(s.openalexUrl)) + '" target="_blank" rel="noopener noreferrer">OpenAlex</a> ';
      if (s.pubmedUrl) h += '· <a href="' + escapeHtml(safeUrl(s.pubmedUrl)) + '" target="_blank" rel="noopener noreferrer">PubMed</a>';
      h += '</td></tr>';
    });
    h += '</tbody></table>';
    wrap.innerHTML = h;

    wrap.querySelectorAll('[data-bib-recipe]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToRecipe(btn.getAttribute('data-bib-recipe'));
      });
    });
  }

  /* =================================================================
     INITIALIZATION
     ================================================================= */
  function bindGlobalNav() {
    var tablist = $('primary-tablist');
    if (tablist) {
      tablist.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activateTab(btn.getAttribute('data-tab'), { scrollTop: true });
        });
      });

      tablist.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        var btns = Array.prototype.slice.call(tablist.querySelectorAll('.tab-btn'));
        var idx = btns.indexOf(document.activeElement);
        if (idx === -1) idx = 0;
        if (e.key === 'ArrowRight') idx = (idx + 1) % btns.length;
        if (e.key === 'ArrowLeft') idx = (idx - 1 + btns.length) % btns.length;
        if (e.key === 'Home') idx = 0;
        if (e.key === 'End') idx = btns.length - 1;
        btns[idx].focus();
        activateTab(btns[idx].getAttribute('data-tab'), { scrollTop: true });
      });
    }

    var brandLink = $('brand-home-link');
    if (brandLink) {
      brandLink.addEventListener('click', function (e) {
        e.preventDefault();
        activateTab('concepts', { scrollTop: true });
      });
    }

    var footerLink = $('footer-methodology-link');
    if (footerLink) {
      footerLink.addEventListener('click', function (e) {
        e.preventDefault();
        activateTab('bibliography', { scrollTop: true });
      });
    }

    window.addEventListener('hashchange', function () {
      var parsed = parseHash();
      if (parsed.scrollTo === 'compare') state.pendingScrollToCompare = true;
      if (parsed.scrollTo === 'inventors') state.pendingScrollToInventors = true;
      activateTab(parsed.tab, { recipeId: parsed.recipeId, scrollTop: !parsed.scrollTo, skipHash: true });
    });
  }

  function populateHeaderMeta() {
    var summaryChip = $('meta-summary-chip');
    var dateChip = $('meta-date-chip');
    if (summaryChip && state.meta) {
      summaryChip.textContent = state.meta.totalProtocols + ' Recipes · ' + state.meta.totalVerifiedPapers + ' Papers';
    }
    if (dateChip && state.meta) {
      dateChip.textContent = state.meta.generatedAt || '2026-12-25';
    }
    CHAPTERS.forEach(function (ch) {
      var el = document.querySelector('[data-count-for="' + ch.id + '"]');
      if (el) el.textContent = String(getChapterRecipes(ch.id).length);
    });
  }

  function showLoadError(msg) {
    if (els.loading) els.loading.hidden = true;
    if (els.error) {
      els.error.innerHTML = '<strong>Could not load cookbook data.</strong> ' + sanitizeHtml(msg) + ' If viewing locally over <code>file://</code>, start a local server inside the project directory: <code>python3 -m http.server 8765</code> and open <code>http://localhost:8765</code>.';
      els.error.hidden = false;
    }
  }

  var AUTH_SESSION_KEY = 'glyco_cookbook_pw';

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function decryptBlob(blob, password) {
    var enc = new TextEncoder();
    var salt = b64ToBytes(blob.salt);
    var iv = b64ToBytes(blob.iv);
    var mac = b64ToBytes(blob.mac);
    var ct = b64ToBytes(blob.ct);

    return crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
      .then(function (baseKey) {
        return crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: salt, iterations: blob.iter, hash: 'SHA-256' },
          baseKey,
          512
        );
      })
      .then(function (bits) {
        var raw = new Uint8Array(bits);
        return Promise.all([
          crypto.subtle.importKey('raw', raw.slice(0, 32), { name: 'AES-CBC' }, false, ['decrypt']),
          crypto.subtle.importKey('raw', raw.slice(32, 64), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
        ]);
      })
      .then(function (keys) {
        var encKey = keys[0];
        var macKey = keys[1];
        var macInput = new Uint8Array(iv.length + ct.length);
        macInput.set(iv, 0);
        macInput.set(ct, iv.length);
        return crypto.subtle.verify('HMAC', macKey, mac, macInput).then(function (ok) {
          if (!ok) throw new Error('BAD_PASSWORD');
          return crypto.subtle.decrypt({ name: 'AES-CBC', iv: iv }, encKey, ct);
        });
      })
      .then(function (pt) {
        return new TextDecoder().decode(pt);
      });
  }

  function showAuthError(msg) {
    var errEl = $('auth-error');
    if (!errEl) return;
    errEl.textContent = msg;
    errEl.hidden = false;
  }

  function unlockAndLoad(password) {
    var btn = $('unlock-btn');
    var errEl = $('auth-error');
    var gate = $('auth-gate');
    var shell = $('cookbook-shell');
    if (errEl) errEl.hidden = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Decrypting…';
    }

    if (!window.crypto || !window.crypto.subtle) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Unlock Cookbook';
      }
      showAuthError('Web Crypto is unavailable. Open this site over https:// or http://localhost.');
      return;
    }

    Promise.all([
      fetch('data/protocols.enc.json').then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status + ' loading data/protocols.enc.json');
        return r.json();
      }),
      fetch('data/sources.enc.json').then(function (r) {
        if (!r.ok) return null;
        return r.json();
      }).catch(function () { return null; })
    ]).then(function (blobs) {
      return Promise.all([
        decryptBlob(blobs[0], password),
        blobs[1] ? decryptBlob(blobs[1], password) : Promise.resolve('[]')
      ]);
    }).then(function (texts) {
      var pData = JSON.parse(texts[0]);
      var sData = JSON.parse(texts[1]);
      if (!pData || !Array.isArray(pData.protocols)) {
        throw new Error('Malformed protocols data structure');
      }

      try { window.sessionStorage.setItem(AUTH_SESSION_KEY, password); } catch (e) {}

      state.meta = pData.meta || {};
      state.protocols = pData.protocols.slice().sort(function (a, b) {
        return a.robustnessRank - b.robustnessRank;
      });
      state.byId = {};
      state.protocols.forEach(function (p) { state.byId[p.id] = p; });
      state.sources = Array.isArray(sData) ? sData : [];

      // Default comparison selection: 3 contrasting licensed & frontier methods
      state.compareSlots = ['reductive-amination', 'pgls-o-linked-ost', 'ribosomal-incorporation-gce-fit']
        .filter(function (id) { return !!state.byId[id]; });

      if (gate) gate.hidden = true;
      if (shell) shell.hidden = false;

      populateHeaderMeta();
      if (els.loading) els.loading.hidden = true;

      var parsed = parseHash();
      if (parsed.scrollTo === 'compare') state.pendingScrollToCompare = true;
      if (parsed.scrollTo === 'inventors') state.pendingScrollToInventors = true;
      activateTab(parsed.tab, { recipeId: parsed.recipeId, scrollTop: false, skipHash: true });
    }).catch(function (err) {
      try { window.sessionStorage.removeItem(AUTH_SESSION_KEY); } catch (e) {}
      if (gate) gate.hidden = false;
      if (shell) shell.hidden = true;
      var msg = err && err.message === 'BAD_PASSWORD'
        ? 'Incorrect password. Please try again.'
        : 'Could not unlock encrypted cookbook data (' + (err && err.message ? err.message : 'Unexpected error') + ').';
      showAuthError(msg);
    }).then(function () {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Unlock Cookbook';
      }
    });
  }

  function init() {
    els.loading = $('loading-state');
    els.error = $('load-error-banner');
    els.toast = $('toast');

    bindGlobalNav();

    var form = $('unlock-form');
    var pwInput = $('auth-password');
    if (form && pwInput) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var pw = pwInput.value.trim();
        if (!pw) return;
        unlockAndLoad(pw);
      });
    }

    var lockBtn = $('lock-btn');
    if (lockBtn) {
      lockBtn.addEventListener('click', function () {
        try { window.sessionStorage.removeItem(AUTH_SESSION_KEY); } catch (e) {}
        window.location.reload();
      });
    }

    // Auto-unlock within same browser tab session
    var saved = null;
    try { saved = window.sessionStorage.getItem(AUTH_SESSION_KEY); } catch (e) {}
    if (saved) {
      unlockAndLoad(saved);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
