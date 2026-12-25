/* Glycoconjugate Protocols Atlas — Inline SVG Mechanistic Schematics */
(function (global) {
  'use strict';

  var C = {
    ink: '#181A1F',
    slate: '#525866',
    muted: '#687080',
    line: '#D6D3CB',
    bg: '#FAF9F6',
    card: '#FFFFFF',
    t1: '#0F766E',
    t1Bg: '#ECFDF9',
    t1Bd: '#99D5CF',
    t2: '#1D4ED8',
    t2Bg: '#EFF6FF',
    t2Bd: '#BFDBFE',
    t3: '#B45309',
    t3Bg: '#FFFBEB',
    t3Bd: '#FDE68A',
    t4: '#475569',
    t4Bg: '#F1F5F9',
    t4Bd: '#CBD5E1',
    red: '#9F1239',
    redBg: '#FFF1F2',
    redBd: '#FECDD3'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgWrap(title, subtitle, body) {
    return (
      '<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(title) + '">' +
      '<defs>' +
      '<marker id="arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="' + C.slate + '"/>' +
      '</marker>' +
      '<marker id="arr-t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="' + C.t1 + '"/>' +
      '</marker>' +
      '<marker id="arr-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="' + C.red + '"/>' +
      '</marker>' +
      '</defs>' +
      '<rect x="0" y="0" width="760" height="220" rx="8" fill="' + C.bg + '"/>' +
      '<text x="20" y="26" font-family="IBM Plex Sans, system-ui, sans-serif" font-size="13" font-weight="600" fill="' + C.ink + '">' + esc(title) + '</text>' +
      '<text x="20" y="42" font-family="IBM Plex Sans, system-ui, sans-serif" font-size="10.5" fill="' + C.muted + '">' + esc(subtitle) + '</text>' +
      body +
      '</svg>'
    );
  }

  function hex(cx, cy, r, fill, stroke, label) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 3) * i - Math.PI / 6;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return (
      '<polygon points="' + pts.join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      (label ? '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="' + stroke + '">' + esc(label) + '</text>' : '')
    );
  }

  function glycanChain(x, y, fill, stroke, label) {
    return (
      hex(x, y, 16, fill, stroke, 'G') +
      '<line x1="' + (x + 15) + '" y1="' + y + '" x2="' + (x + 25) + '" y2="' + y + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      hex(x + 40, y, 16, fill, stroke, 'G') +
      (label ? '<text x="' + (x + 20) + '" y="' + (y + 30) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">' + esc(label) + '</text>' : '')
    );
  }

  function proteinBlob(x, y, w, h, fill, stroke, label, sub) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 - (sub ? 3 : -3.5)) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="' + stroke + '">' + esc(label) + '</text>' +
      (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 11) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.slate + '">' + esc(sub) + '</text>' : '')
    );
  }

  function arrow(x1, y, x2, top, bottom, color) {
    var col = color || C.slate;
    var mk = col === C.t1 ? 'arr-t1' : (col === C.red ? 'arr-red' : 'arr');
    return (
      '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + col + '" stroke-width="1.7" marker-end="url(#' + mk + ')"/>' +
      (top ? '<text x="' + ((x1 + x2) / 2) + '" y="' + (y - 9) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.3" font-weight="500" fill="' + C.ink + '">' + esc(top) + '</text>' : '') +
      (bottom ? '<text x="' + ((x1 + x2) / 2) + '" y="' + (y + 15) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.muted + '">' + esc(bottom) + '</text>' : '')
    );
  }

  function pill(cx, cy, text, bg, bd, fg) {
    var w = Math.max(66, text.length * 6.2 + 18);
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 11) + '" width="' + w + '" height="22" rx="11" fill="' + bg + '" stroke="' + bd + '" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="600" fill="' + fg + '">' + esc(text) + '</text>'
    );
  }

  function boxNote(x, y, w, text, fg, bg, bd) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="28" rx="6" fill="' + (bg || C.card) + '" stroke="' + (bd || C.line) + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 18) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="' + (fg || C.slate) + '">' + esc(text) + '</text>'
    );
  }

  function threeStep(title, sub, s1, a1, s2, a2, s3, footer, accentBg, accentBd, accentFg) {
    var bg = accentBg || C.t1Bg;
    var bd = accentBd || C.t1;
    var fg = accentFg || C.t1;
    return svgWrap(
      title,
      sub,
      glycanChain(52, 110, bg, bd, s1.left || 'Polysaccharide') +
      '<text x="72" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="' + fg + '">' + esc(s1.group || '') + '</text>' +
      arrow(168, 110, 260, a1.top, a1.bot, bd) +
      '<rect x="270" y="84" width="144" height="52" rx="8" fill="' + C.card + '" stroke="' + bd + '" stroke-width="1.5"/>' +
      '<text x="342" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="' + C.ink + '">' + esc(s2.title) + '</text>' +
      '<text x="342" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="' + fg + '">' + esc(s2.sub) + '</text>' +
      arrow(422, 110, 514, a2.top, a2.bot, bd) +
      hex(542, 110, 17, bg, bd, 'PS') +
      '<line x1="559" y1="110" x2="622" y2="110" stroke="' + fg + '" stroke-width="2.4"/>' +
      pill(590, 72, s3.bond, bg, bd, fg) +
      proteinBlob(622, 85, 112, 50, C.t2Bg, C.t2, s3.carrier || 'Carrier', s3.site || 'Protein') +
      boxNote(20, 174, 720, footer, C.slate, C.card, C.line)
    );
  }

  var DIAGRAMS = {
    'reductive-amination': function () {
      return threeStep(
        'Reductive Amination (Periodate Oxidation + NaBH3CN)',
        'Cleaves vicinal diols to reactive aldehydes, forming stable secondary amine links to carrier Lys',
        { left: 'CPS vic-diol', group: '-OH' },
        { top: 'NaIO4', bot: 'pH 4.5-6.0' },
        { title: 'Aldehyde-CPS', sub: 'R-CH=O' },
        { top: 'Lys-NH2 + NaBH3CN', bot: 'pH 6.0-8.0, 48-72 h' },
        { bond: '-CH2-NH-', carrier: 'CRM197 / TT', site: 'Lys epsilon-NH2' },
        'Random multi-point attachment forms crosslinked lattice or neo-epitope conjugates. Gold standard for Prevnar (PCV7/13/20), Vaxneuvance (PCV15), NeisVac-C.',
        C.t1Bg, C.t1, C.t1
      );
    },
    'cdap': function () {
      return threeStep(
        'CDAP Cyanylation Activation',
        'Mild organic cyanylating agent activates hydroxyls at lower pH than CNBr to form isourea linkages',
        { left: 'CPS -OH', group: 'OH' },
        { top: 'CDAP / TEA', bot: 'pH ~9, 2-5 min' },
        { title: 'Cyanate Ester', sub: 'R-O-C#N' },
        { top: 'Carrier-NH2', bot: 'No CNBr gas' },
        { bond: 'isourea', carrier: 'TT / DT / PD', site: 'or ADH spacer' },
        'Preserves labile O-acetyl and phosphodiester epitopes better than CNBr; widely licensed in Hib, Men, and PCV vaccines.',
        C.t1Bg, C.t1, C.t1
      );
    },
    'cnbr': function () {
      return threeStep(
        'Cyanogen Bromide (CNBr) Activation + ADH Spacer',
        'Classic high-pH hydroxyl activation paired with adipic acid dihydrazide (ADH) spacer to reduce steric hindrance',
        { left: 'CPS -OH', group: 'OH' },
        { top: 'CNBr', bot: 'pH 10.5-11, 4-10 C' },
        { title: 'Imidocarbonate', sub: '1) +ADH (pH 8.5)' },
        { top: 'EDC + Carrier', bot: 'pH 5.6-6.0' },
        { bond: 'ADH amide', carrier: 'TT', site: 'ActHIB / Hiberix' },
        'High-pH step risks partial O-acetyl loss and requires strict containment of volatile CNBr. Historical foundation of Hib vaccines.',
        C.t1Bg, C.t1, C.t1
      );
    },
    'edc': function () {
      return threeStep(
        'Carbodiimide Coupling (EDC/EDAC +/- Sulfo-NHS)',
        'Activates carboxylic acids (uronic acids or protein Asp/Glu) into O-acylisourea intermediates for amide coupling',
        { left: 'Uronic-CPS', group: '-COOH' },
        { top: 'EDC + Sulfo-NHS', bot: 'pH 4.7-6.0' },
        { title: 'Active Ester', sub: 'R-CO-Sulfo-NHS' },
        { top: 'Carrier Lys-NH2', bot: 'Fast acylation' },
        { bond: '-CO-NH-', carrier: 'TT / CRM197', site: 'or ADH spacer' },
        'Direct CPS-to-protein coupling risks protein self-crosslinking; Sulfo-NHS improves aqueous stability and yield.',
        C.t1Bg, C.t1, C.t1
      );
    },
    'thioether-sidea': function () {
      return threeStep(
        'Bromoacetyl-Thiol Thioether & SIDEA Active Ester Coupling',
        'Controlled two-step spacer chemistry yielding orthogonal thioether (PedvaxHIB) or adipic ester amide bonds (Menveo)',
        { left: 'CPS-NH2 / OH', group: 'amine / OH' },
        { top: 'BrAc / SIDEA', bot: 'bis-NHS (not ONp)' },
        { title: 'BrAc-CPS | NHS-CPS', sub: 'PedvaxHIB | Menveo' },
        { top: 'Carrier-SH / NH2', bot: 'pH 7.0-8.5' },
        { bond: '-S-CH2-CO-', carrier: 'OMPC / CRM197', site: 'SCMHC | amide' },
        'Enables exact conjugate ratio monitoring via unique spacer amino acid hydrolysis markers (e.g., S-carboxymethylhomocysteine).',
        C.t1Bg, C.t1, C.t1
      );
    },
    'squarate': function () {
      return threeStep(
        'Diethyl Squarate Sequential Amide Coupling',
        'pH-gated symmetrical diester couples one amine at pH 7 and a second amine at pH 9 without homodimerization',
        { left: 'Glycan-NH2', group: '-NH2' },
        { top: 'Et2-Squarate', bot: 'pH 7.0, Step 1' },
        { title: 'Mono-Squaramide', sub: 'Purifiable stable' },
        { top: 'Carrier Lys-NH2', bot: 'pH 9.0, Step 2' },
        { bond: 'squaramide', carrier: 'BSA / TT / CRM', site: 'Single-point' },
        'UV handle (~254 nm cyclobutenedione; ~270-290 nm squaramide) enables HPLC/LC-MS tracking of glycan-to-protein loading ratios.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'acyl-azide': function () {
      return threeStep(
        'Acyl Azide & IME Amidination Linkages',
        'Legacy Lemieux acyl azide and Lee imidate (IME) linkers covalently attach synthetic oligosaccharides to carrier amines',
        { left: 'OMe / CH2CN', group: '-COOMe/-CN' },
        { top: 'N2H4,HNO2 (azide)', bot: 'or NaOMe (IME)' },
        { title: 'Acyl Azide | IME', sub: '-CON3 | -C(=NH)OMe' },
        { top: 'Carrier Lys-NH2', bot: 'pH 8.5-9.0' },
        { bond: 'amide/amid.', carrier: 'BSA / KLH', site: 'IME keeps +chg' },
        'IME amidines preserve positive charge of lysine side chains; largely replaced by squarate and click chemistries in modern synthesis.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'diazonium': function () {
      return threeStep(
        'Diazonium Coupling (Avery & Goebel, 1929)',
        'First synthetic glycoconjugate vaccine strategy: aryl diazonium salts react with carrier Tyr and His rings',
        { left: 'p-NH2-Ph-Gly', group: '-NH2' },
        { top: 'NaNO2 / HCl', bot: '0-4 C' },
        { title: 'Diazonium Salt', sub: 'Gly-Ph-N2+' },
        { top: 'Protein Tyr / His', bot: 'pH 8.5-9.2' },
        { bond: '-N=N-Ar-', carrier: 'Horse Serum', site: 'Tyr/His ring' },
        'Historically established hapten-carrier immunology. Superseded clinically due to low selectivity and immunogenic azo linkers.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'click-spaac': function () {
      return svgWrap(
        'CuAAC & SPAAC Click Conjugation (incl. Cell-Free eCRM197-pAMF)',
        'Bioorthogonal azide-alkyne cycloaddition installs site-defined glycans with zero off-target lysine crosslinking',
        glycanChain(48, 110, C.t2Bg, C.t2, 'DBCO-CPS') +
        pill(134, 110, '-DBCO', C.t2Bg, C.t2Bd, C.t2) +
        arrow(176, 110, 270, 'Cu-free SPAAC', 'or Cu(I) (CuAAC)', C.t2) +
        '<rect x="280" y="80" width="150" height="60" rx="10" fill="' + C.card + '" stroke="' + C.t2 + '" stroke-width="1.6"/>' +
        '<text x="355" y="103" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="' + C.ink + '">1,2,3-Triazole Ring</text>' +
        '<text x="355" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="' + C.t2 + '">XpressCF: eCRM197</text>' +
        '<text x="355" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.muted + '">pAMF (-N3) on protein</text>' +
        arrow(438, 110, 520, 'Site-defined', 'k ~ 0.1-1 M-1s-1', C.t2) +
        hex(546, 110, 16, C.t2Bg, C.t2, 'PS') +
        '<line x1="562" y1="110" x2="618" y2="110" stroke="' + C.t2 + '" stroke-width="2.4"/>' +
        pill(590, 72, 'triazole', C.t2Bg, C.t2Bd, C.t2) +
        proteinBlob(618, 84, 116, 52, C.t1Bg, C.t1, 'eCRM197', 'pAMF (-N3) sites') +
        boxNote(20, 174, 720, 'Preserves carrier T-cell epitopes (VAX-24 Ph2; VAX-31 Ph3 OPUS-1 met Oct 2026). SPAAC avoids Cu(I) oxidative protein damage.', C.slate, C.card, C.line)
      );
    },
    'oxime': function () {
      return threeStep(
        'Aniline-Catalyzed Oxime & Hydrazone Ligation',
        'Nucleophilic aniline catalysis accelerates condensation between aldehydes/ketones and aminooxy/hydrazide glycans',
        { left: 'Aldehyde-Gly', group: '-CHO' },
        { top: 'Aniline Cat.', bot: 'pH 4.5-7.0' },
        { title: 'Schiff Base Int.', sub: 'Ar-N=CH-Gly' },
        { top: 'H2N-O-Linker', bot: '100-1000x faster' },
        { bond: '-CH=N-O-', carrier: 'Carrier', site: 'Aminooxy site' },
        'Oximes are markedly more hydrolytically stable than hydrazones. Ideal for sialic acid periodate labeling (PAL) on live cells.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'ncl-epl': function () {
      return threeStep(
        'Native Chemical Ligation (NCL) & Expressed Protein Ligation (EPL)',
        'Chemoselective transthioesterification and S-to-N acyl shift assemble full-length homogeneous synthetic glycoproteins',
        { left: 'Glycopeptide', group: '-COSR' },
        { top: 'N-term Cys', bot: 'pH 7.0, TCEP' },
        { title: 'Thioester Int.', sub: 'Reversible capture' },
        { top: 'S->N Acyl Shift', bot: 'Irreversible' },
        { bond: 'native amide', carrier: 'Glycoprotein', site: 'Defined glycoform' },
        'Produces atomically uniform glycoproteins (e.g., synthetic EPO) with zero unnatural linker scars.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'dha-cysteine': function () {
      return threeStep(
        'Cysteine-Engineered & Dehydroalanine (Dha) Tag-and-Modify',
        'Converts engineered single Cys into electrophilic Dha for Michael addition of thiol-sugars (thioether mimics)',
        { left: 'Protein-Cys', group: '-SH' },
        { top: 'DBHDA / MSH', bot: 'pH 8.0, 20-37 C' },
        { title: 'Dehydroalanine', sub: 'C=CH2 (sp2)' },
        { top: 'Glycan-SH', bot: 'Conjugate addition' },
        { bond: 'S-glycoside', carrier: 'Protein', site: 'C-alpha epimers' },
        'Versatile site-selective handle; note Dha Michael addition yields C-alpha diastereomers (epimers) unless directed.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'tyr-plp': function () {
      return threeStep(
        'Tyrosine (PTAD / Diazonium) & N-Terminal PLP Transamination',
        'Targets low-abundance Tyr phenols or single N-terminal amine without genetic engineering of carrier proteins',
        { left: 'Native Carrier', group: 'Tyr / N-term' },
        { top: 'PLP or PTAD', bot: 'Mild aqueous pH' },
        { title: 'Ketone / Ene-adduct', sub: 'Orthogonal handle' },
        { top: 'H2N-O-Glycan', bot: 'Site-biased' },
        { bond: 'oxime / PTAD', carrier: 'CRM197 / mAb', site: 'Limited sites' },
        'Minimal perturbation of native lysine T-cell epitopes; useful when recombinant carrier mutagenesis is unavailable.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'iedda': function () {
      return threeStep(
        'IEDDA (Tetrazine–TCO) Inverse-Electron-Demand Diels-Alder',
        'Ultrafast copper-free cycloaddition (k2 up to 10^4–10^6 M-1 s-1) driven by irreversible N2 extrusion',
        { left: 'TCO-Glycan', group: 'trans-alkene' },
        { top: 'Tetrazine (Tz)', bot: '-N2 gas extrusion' },
        { title: 'Dihydropyridazine', sub: 'No catalyst' },
        { top: 'Fast Oxidation', bot: 'pH 5-8, nM-uM' },
        { bond: 'pyridazine', carrier: 'Carrier-Tz', site: 'Equimolar' },
        'Fastest bioorthogonal ligation available; enables dilute low-abundance labeling and in vivo pre-targeting applications.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'thiol-ene-radical': function () {
      return threeStep(
        'Thiol-Ene & Radical C-Glycosylation on Dehydroalanine (Dha)',
        'UV thiol-ene (Dondoni 2009) or aqueous radical C-C coupling onto Dha (Wright/Davis & Yang/Park 2016)',
        { left: 'Gly-Halide / Ene', group: 'C1-Br / C=C' },
        { top: 'NaBH4 or Zn/Cu', bot: 'or 365 nm DPAP' },
        { title: 'Radical / Thiyl Int.', sub: 'No Ru/Ir photoredox' },
        { top: 'Protein-Dha / Cys', bot: '20-25 C, aqueous' },
        { bond: 'C-C / C-S', carrier: 'Protein', site: 'Non-hydrolyzable' },
        'Dondoni 2009: alkene-glycoside + Cys-SH (365 nm). Wright 2016: alkyl halide + NaBH4. Yang 2016: Sep->Dha + Zn/Cu.',
        C.t4Bg, C.t4, C.t4
      );
    },
    'pglb-ost': function () {
      return svgWrap(
        'PglB Bacterial N-Linked Oligosaccharyltransferase (PGCT)',
        'Campylobacter jejuni OST transfers LLO-borne glycans en bloc onto D/E-X1-N-X2-S/T sequons in E. coli periplasm',
        '<rect x="24" y="64" width="712" height="22" rx="4" fill="#ECEAE3" stroke="' + C.line + '"/>' +
        '<text x="138" y="79" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">Inner Membrane (Und-PP-LLO)</text>' +
        '<text x="576" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.slate + '">Flipped by Wzx / PglK (Periplasm)</text>' +
        '<rect x="115" y="76" width="16" height="32" rx="3" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.3"/>' +
        '<text x="123" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="' + C.t2 + '">PP</text>' +
        hex(123, 130, 15, C.redBg, C.red, 'NAc') +
        '<line x1="123" y1="145" x2="123" y2="152" stroke="' + C.t2 + '" stroke-width="1.5"/>' +
        hex(123, 163, 12, C.t2Bg, C.t2, 'PS') +
        arrow(154, 128, 290, 'PglB (en bloc)', 'REQ: C2-acetamido!', C.t2) +
        '<rect x="300" y="58" width="112" height="88" rx="14" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.8"/>' +
        '<text x="356" y="98" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="' + C.t2 + '">PglB</text>' +
        '<text x="356" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">N-OST enzyme</text>' +
        '<text x="356" y="129" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="' + C.red + '">No Glc reducing end</text>' +
        arrow(420, 128, 514, 'Periplasmic N-link', 'D/E-X-N-X-S/T', C.t2) +
        hex(542, 128, 15, C.redBg, C.red, 'NAc') +
        '<line x1="557" y1="128" x2="622" y2="128" stroke="' + C.t2 + '" stroke-width="2.2"/>' +
        pill(589, 98, 'Asn-N', C.t2Bg, C.t2Bd, C.t2) +
        proteinBlob(622, 102, 114, 52, C.t1Bg, C.t1, 'EPA / CRM197', 'Engineered sequon') +
        boxNote(20, 182, 720, 'Shigella4V Ph2 positive (Nov 2026); ExPEC9V Ph3 ended Feb 2025 (futility). Strictly requires C2-acetamido sugar at reducing end.', C.red, C.redBg, C.redBd)
      );
    },
    'pgls-ost': function () {
      return svgWrap(
        'PglS Acinetobacter O-Linked OST (Glucose Reducing-End Compatible)',
        'Unlocks direct in vivo bioconjugation of Streptococcus pneumoniae CPS carrying a reducing-end glucose (Glc)',
        '<rect x="24" y="64" width="712" height="22" rx="4" fill="#ECEAE3" stroke="' + C.line + '"/>' +
        '<text x="138" y="79" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">Inner Membrane (Und-PP-CPS)</text>' +
        '<text x="576" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.slate + '">E. coli Periplasmic Platform</text>' +
        '<rect x="115" y="76" width="16" height="32" rx="3" fill="' + C.t1Bg + '" stroke="' + C.t1 + '" stroke-width="1.3"/>' +
        '<text x="123" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="' + C.t1 + '">PP</text>' +
        hex(123, 130, 15, C.t1Bg, C.t1, 'Glc') +
        '<line x1="123" y1="145" x2="123" y2="152" stroke="' + C.t1 + '" stroke-width="1.5"/>' +
        hex(123, 163, 12, C.t1Bg, C.t1, 'CPS') +
        arrow(154, 128, 290, 'PglS (en bloc)', 'Glc-end OK!', C.t1) +
        '<rect x="300" y="58" width="112" height="88" rx="14" fill="' + C.t1Bg + '" stroke="' + C.t1 + '" stroke-width="1.8"/>' +
        '<text x="356" y="98" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="' + C.t1 + '">PglS</text>' +
        '<text x="356" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">O-OST (Acinetob.)</text>' +
        '<text x="356" y="129" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="' + C.t1 + '">Transfers Glc-CPS</text>' +
        arrow(420, 128, 514, 'Ser O-link', 'ComP / mini-tag', C.t1) +
        hex(542, 128, 15, C.t1Bg, C.t1, 'Glc') +
        '<line x1="557" y1="128" x2="622" y2="128" stroke="' + C.t1 + '" stroke-width="2.2"/>' +
        pill(589, 98, 'Ser-O', C.t1Bg, C.t1Bd, C.t1) +
        proteinBlob(622, 102, 114, 52, C.t2Bg, C.t2, 'EPA-ComP', 'Carrier + sequon') +
        boxNote(20, 182, 720, 'Transfers S. pneumoniae Glc-end CPS directly in vivo. Preclinical (Omniose, acquired by AstraZeneca Nov 2026).', C.t1, C.t1Bg, C.t1Bd)
      );
    },
    'pgll-ost': function () {
      return threeStep(
        'PglL Bacterial O-Linked Oligosaccharyltransferase',
        'Neisseria meningitidis O-OST transfers broad-specificity O-antigens and CPS onto engineered Ser/Thr sequons',
        { left: 'Und-PP-CPS', group: 'O-Ag' },
        { top: 'PglL OST', bot: 'Periplasm' },
        { title: 'Broad Substrate', sub: 'Low reducing-end req' },
        { top: 'En bloc transfer', bot: 'Engineered tag' },
        { bond: 'Ser/Thr-O', carrier: 'CTB / rEPA', site: 'MOOR/tag' },
        'Broader reducing-end tolerance than PglB (some galactose/GlcNAc/Datdh sugars), though native S. pneumoniae Glc-end CPS needs PglS.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'eukaryotic-glycoeng': function () {
      return svgWrap(
        'Eukaryotic Host Glycoengineering (Pichia, CHO, Plant)',
        'Knocks out host glycosyltransferases and introduces mammalian enzymes inside ER/Golgi for uniform N/O-glycans',
        proteinBlob(42, 86, 130, 52, C.t2Bg, C.t2, 'Nascent Protein', 'ER N-X-S/T') +
        arrow(178, 112, 266, 'KO: OCH1 / FUT8', 'Add: ManI/GnTI/ST', C.t2) +
        '<rect x="276" y="76" width="160" height="72" rx="10" fill="' + C.card + '" stroke="' + C.t2 + '" stroke-width="1.6"/>' +
        '<text x="356" y="100" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="' + C.ink + '">Engineered Golgi</text>' +
        '<text x="356" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.t2 + '">GlycoFi / SimpleCell</text>' +
        '<text x="356" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="' + C.muted + '">GlycoDelete / Plant</text>' +
        arrow(444, 112, 530, 'Secreted', 'Humanized glycan', C.t2) +
        hex(560, 112, 16, C.t2Bg, C.t2, 'G2S2') +
        '<line x1="576" y1="112" x2="616" y2="112" stroke="' + C.t2 + '" stroke-width="2.2"/>' +
        proteinBlob(616, 86, 110, 52, C.t1Bg, C.t1, 'mAb / Biologic', 'Uniform glycoform') +
        boxNote(20, 174, 720, 'Produces homogeneous therapeutic glycoproteins (e.g., afucosylated mAbs); distinct from bacterial capsular polysaccharide vaccines.', C.slate, C.card, C.line)
      );
    },
    'apngt-cytoplasmic': function () {
      return threeStep(
        'Cytoplasmic N-Glycosyltransferases (ApNGT / HMW1C)',
        'Soluble cytoplasmic enzymes transfer single UDP-Glc/UDP-Gal directly onto Asn sequons without lipid-linked intermediates',
        { left: 'UDP-Glucose', group: 'NDP-sugar' },
        { top: 'ApNGT / HMW1C', bot: 'E. coli cytosol' },
        { title: 'Mono-Glc-Asn', sub: 'No Und-PP needed' },
        { top: 'Optional extend', bot: 'Glycosyltransferases' },
        { bond: 'Glc-beta-Asn', carrier: 'Carrier', site: 'N-X-S/T' },
        'Simple soluble expression bypassing periplasm and membrane OSTs; building large branched bacterial CPS remains an active frontier.',
        C.t4Bg, C.t4, C.t4
      );
    },
    'engase-oxazoline': function () {
      return threeStep(
        'ENGase Glycosynthase Remodeling (EndoS2 + Glycan Oxazoline)',
        'Trims heterogeneous Fc glycans to core GlcNAc, then mutant ENGase transfers pre-made sugar oxazolines without hydrolysis',
        { left: 'Heterog. mAb', group: 'GlcNAc-core' },
        { top: 'WT EndoS/S2', bot: 'Trim to GlcNAc' },
        { title: 'Glycosynthase', sub: 'EndoS2-D184M + Oxaz.' },
        { top: 'pH 7.0-7.4', bot: '>95% conversion' },
        { bond: 'Man-β1,4-GlcNAc', carrier: 'IgG Fc', site: 'Homogeneous' },
        'Rapidly converts heterogeneous antibodies into single defined glycoforms (e.g., sialylated or azido-tagged ADCs).',
        C.t2Bg, C.t2, C.t2
      );
    },
    'opme-polymerase': function () {
      return threeStep(
        'One-Pot Multienzyme (OPME) & Capsular Polymerase Synthesis',
        'Cascades of sugar kinases, pyrophosphorylases, and bacterial polymerases build defined CPS chains from simple monosaccharides',
        { left: 'Monosaccharides', group: 'NTPs / ATP' },
        { top: 'OPME Cascade', bot: 'In situ NDP-sugar' },
        { title: 'CPS Polymerase', sub: 'CsaB / CsxA / Nm' },
        { top: 'Controlled DP', bot: 'Donor:Acceptor ratio' },
        { bond: 'Native CPS', carrier: 'Linker / Carrier', site: 'Defined length' },
        'Eliminates pathogen fermentation and yields reproducible MenA/MenC/MenX/Hib chain lengths with intact O-acetyl patterns.',
        C.t2Bg, C.t2, C.t2
      );
    },
    'sortase-a': function () {
      return threeStep(
        'Sortase A (SrtA) Transpeptidation',
        'Staphylococcus aureus SrtA cleaves LPXTG Thr-Gly bond to form an acyl-enzyme intermediate attacked by oligoglycine-glycan',
        { left: 'Carrier-LPXTG', group: 'Thr-Gly' },
        { top: 'SrtA + Ca2+', bot: 'Cys184 attack' },
        { title: 'Acyl-Enzyme', sub: 'LPXT-S-SrtA' },
        { top: 'Gly3-Glycan', bot: 'pH 7.5, 20-37 C' },
        { bond: 'LPXT-Gly3', carrier: 'Carrier', site: 'C/N-terminus' },
        'Site-specific single-tag conjugation preserving internal epitopes; engineered eSrtA variants cut reaction time and Ca2+ need.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'mtgase': function () {
      return threeStep(
        'Microbial Transglutaminase (mTGase) Site-Selective Coupling',
        'Forms stable isopeptide bonds between specific carrier Gln residues (e.g., Q295 on deglycosylated IgG) and amine-glycans',
        { left: 'Carrier-Gln', group: '-CONH2' },
        { top: 'mTGase', bot: '-NH3 release' },
        { title: 'Acyl-Enzyme', sub: 'Q-tag selective' },
        { top: 'H2N-(CH2)n-Gly', bot: 'pH 7.0-8.0' },
        { bond: 'isopeptide', carrier: 'mAb / CRM197', site: 'Q295 / Q-tag' },
        'Cofactor-independent, scalable industrial enzyme; yields tightly controlled glycan-to-antibody ratios without disulfide reduction.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'fge-aldehyde': function () {
      return threeStep(
        'Formylglycine-Generating Enzyme (FGE / Aldehyde Tag) + HIPS',
        'FGE oxidizes Cys inside genetically encoded CXPXR motif to reactive formylglycine (fGly) for oxime or HIPS ligation',
        { left: 'Carrier-CXPXR', group: 'Cys-SH' },
        { top: 'FGE (in vivo/vitro)', bot: 'O2 + Cu2+' },
        { title: 'Formylglycine', sub: '-CH=O aldehyde' },
        { top: 'HIPS / H2N-O-Gly', bot: 'C-C or oxime' },
        { bond: 'C-C / oxime', carrier: 'Carrier / mAb', site: '6-aa tag' },
        'HIPS (hydrazino-Pictet-Spengler; iso-PS) forms hydrolytically rock-solid C-C bonds stable under acidic endosomal conditions.',
        C.t3Bg, C.t3, C.t3
      );
    },
    'cfgps-ivax': function () {
      return svgWrap(
        'Cell-Free Glycoprotein Synthesis (CFGpS / iVAX)',
        'One-pot E. coli lysate co-expresses carrier protein alongside PglB/OST and Und-PP-glycans for on-demand vaccine synthesis',
        '<rect x="34" y="64" width="180" height="86" rx="10" fill="' + C.t4Bg + '" stroke="' + C.t4 + '" stroke-width="1.5"/>' +
        '<text x="124" y="92" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="' + C.ink + '">Enriched S30 Extract</text>' +
        '<text x="124" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.slate + '">LLO (Und-PP-CPS)</text>' +
        '<text x="124" y="125" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="' + C.slate + '">Active OST (PglB)</text>' +
        arrow(222, 108, 306, '+ Carrier DNA', 'TX-TL, 30 C', C.t4) +
        '<rect x="316" y="76" width="144" height="64" rx="10" fill="' + C.card + '" stroke="' + C.t4 + '" stroke-width="1.5"/>' +
        '<text x="388" y="102" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="600" fill="' + C.ink + '">Co-Translational</text>' +
        '<text x="388" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="' + C.t4 + '">Glycosylation</text>' +
        arrow(468, 108, 540, '1-24 h', 'Freeze-dryable', C.t4) +
        hex(566, 108, 15, C.t4Bg, C.t4, 'PS') +
        '<line x1="581" y1="108" x2="622" y2="108" stroke="' + C.t4 + '" stroke-width="2.2"/>' +
        proteinBlob(622, 82, 108, 52, C.t2Bg, C.t2, 'iVAX Dose', 'On-demand') +
        boxNote(20, 174, 720, 'Portable point-of-care promise; currently shares OST reducing-end specificity and scale/cost hurdles relative to live fermentation.', C.slate, C.card, C.line)
      );
    },
    'butelase-lpla': function () {
      return threeStep(
        'Peptide Asparaginyl Ligase (Butelase 1 / OaAEP1) & LplA',
        'Ultra-fast plant ligases recognize compact N-H-V tripeptide motif leaving minimal native peptide scars at ligation junctions',
        { left: 'Carrier-NHV', group: 'Asn-His-Val' },
        { top: 'Butelase / OaAEP1', bot: 'Trace enzyme' },
        { title: 'Acyl-Enzyme', sub: 'High kcat' },
        { top: 'G-V-Glycan', bot: 'pH 6.0-6.5' },
        { bond: 'Asn-Gly', carrier: 'Carrier', site: 'Minimal scar' },
        'Much faster kinetics and shorter recognition tag than Sortase A; emerging for precision glycopeptide and vaccine assembly.',
        C.t4Bg, C.t4, C.t4
      );
    },
    'aga-synthetic': function () {
      return svgWrap(
        'Synthetic Oligosaccharide & Automated Glycan Assembly (AGA / Quimi-Hib)',
        'Solid-phase iterative glycosylation builds atomically defined carbohydrate antigens free of batch heterogeneity',
        '<rect x="38" y="84" width="60" height="52" rx="6" fill="' + C.t1Bg + '" stroke="' + C.t1 + '" stroke-width="1.6"/>' +
        '<text x="68" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="' + C.t1 + '">Solid</text>' +
        '<text x="68" y="121" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="' + C.t1 + '">Resin</text>' +
        arrow(104, 110, 198, 'Iterative Cycles', 'Protect / Couple', C.t1) +
        hex(222, 110, 15, C.t1Bg, C.t1, 'S1') +
        '<line x1="237" y1="110" x2="249" y2="110" stroke="' + C.t1 + '" stroke-width="1.6"/>' +
        hex(264, 110, 15, C.t1Bg, C.t1, 'S2') +
        '<line x1="279" y1="110" x2="291" y2="110" stroke="' + C.t1 + '" stroke-width="1.6"/>' +
        hex(306, 110, 15, C.t1Bg, C.t1, 'S3') +
        '<line x1="321" y1="110" x2="333" y2="110" stroke="' + C.t1 + '" stroke-width="1.6"/>' +
        hex(348, 110, 15, C.t1Bg, C.t1, 'Sn') +
        arrow(372, 110, 474, 'Cleave & Deprotect', 'Defined linker', C.t1) +
        pill(526, 110, 'pure oligos', C.t1Bg, C.t1Bd, C.t1) +
        '<line x1="572" y1="110" x2="616" y2="110" stroke="' + C.t1 + '" stroke-width="2.2"/>' +
        proteinBlob(616, 84, 112, 52, C.t2Bg, C.t2, 'TT / CRM197', 'Licensed Hib') +
        boxNote(20, 174, 720, 'Quimi-Hib is the first licensed fully synthetic carbohydrate vaccine. AGA accelerates S. pneumoniae and multi-epitope candidates.', C.t1, C.t1Bg, C.t1Bd)
      );
    },
    'maps-biotin': function () {
      return svgWrap(
        'MAPS (Multiple Antigen Presenting System — Rhizavidin–Biotin)',
        'High-affinity non-covalent assembly pairs biotinylated CPS with rhizavidin-fused protein antigens in a single complex',
        glycanChain(48, 110, C.t2Bg, C.t2, 'Biotinylated CPS') +
        pill(136, 110, 'Biotin', C.t3Bg, C.t3Bd, C.t3) +
        arrow(178, 110, 290, 'Kd ~ 10^-15 M', 'Non-covalent', C.t2) +
        '<rect x="300" y="78" width="142" height="64" rx="12" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.6"/>' +
        '<text x="371" y="102" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="' + C.t2 + '">Rhizavidin</text>' +
        '<text x="371" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">Dimer fused to Ag</text>' +
        '<text x="371" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="' + C.muted + '">Preserves PS/Prot</text>' +
        arrow(450, 110, 526, 'Self-assembly', 'Clean mixing', C.t2) +
        '<circle cx="628" cy="110" r="46" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        hex(608, 92, 12, C.t1Bg, C.t1, 'PS') +
        hex(648, 94, 12, C.t3Bg, C.t3, 'B') +
        proteinBlob(590, 108, 76, 30, C.card, C.t2, 'Protein Ag', '') +
        boxNote(20, 174, 720, 'Avoids harsh covalent crosslinking. Adult AFX3772 (24v) shelved Oct 2024; GSK pivoted to preclinical Pn-MAPS30plus.', C.slate, C.card, C.line)
      );
    },
    'geomv-gmma': function () {
      return svgWrap(
        'Glycoengineered Outer Membrane Vesicles (geOMVs / GMMA)',
        'Hypervesiculating Gram-negative bacteria bud nanoparticles natively displaying heterologous CPS/O-Ag and outer-membrane PAMPs',
        '<circle cx="145" cy="110" r="46" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.8"/>' +
        '<circle cx="145" cy="110" r="34" fill="' + C.card + '" stroke="' + C.t2Bd + '" stroke-width="1"/>' +
        '<text x="145" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="600" fill="' + C.t2 + '">Gram- host</text>' +
        '<text x="145" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.6" fill="' + C.slate + '">ΔtolR ΔhtrB/msbB</text>' +
        arrow(202, 110, 314, 'Blebbing', 'In vivo display', C.t2) +
        '<circle cx="388" cy="110" r="38" fill="' + C.t1Bg + '" stroke="' + C.t1 + '" stroke-width="1.8"/>' +
        '<line x1="388" y1="72" x2="388" y2="57" stroke="' + C.t1 + '" stroke-width="2"/>' +
        '<circle cx="388" cy="53" r="5" fill="' + C.t1 + '"/>' +
        '<line x1="422" y1="92" x2="436" y2="85" stroke="' + C.t1 + '" stroke-width="2"/>' +
        '<circle cx="440" cy="83" r="5" fill="' + C.t1 + '"/>' +
        '<line x1="354" y1="92" x2="340" y2="85" stroke="' + C.t1 + '" stroke-width="2"/>' +
        '<circle cx="336" cy="83" r="5" fill="' + C.t1 + '"/>' +
        '<line x1="422" y1="128" x2="436" y2="135" stroke="' + C.t1 + '" stroke-width="2"/>' +
        '<circle cx="440" cy="137" r="5" fill="' + C.t1 + '"/>' +
        '<text x="388" y="114" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="' + C.t1 + '">geOMV</text>' +
        arrow(454, 110, 540, '30-100 nm', 'Self-adjuvanted', C.t1) +
        proteinBlob(550, 82, 178, 56, C.card, C.t2, 'T-Dependent Immunity', 'Low-cost fermentation') +
        boxNote(20, 174, 720, 'Shigella GMMA (altSonflex1-2-3 Phase 1/2) & E. coli geOMV; LPS detoxification (ΔhtrB/ΔmsbB/ΔlpxM) curbs reactogenicity.', C.slate, C.card, C.line)
      );
    },
    'vlp-nanoparticle': function () {
      return svgWrap(
        'Self-Assembling VLP & Protein Nanoparticle Glycoconjugates',
        'Multivalent icosahedral cages (Qbeta, AP205, mi3, Nano-B5) maximize B-cell receptor crosslinking and lymph node trafficking',
        glycanChain(52, 110, C.t3Bg, C.t3, 'CPS / Glycan') +
        arrow(160, 110, 274, 'SpyTag/Click/PglL', 'High valency', C.t3) +
        '<circle cx="366" cy="110" r="42" fill="' + C.t3Bg + '" stroke="' + C.t3 + '" stroke-width="1.8"/>' +
        '<polygon points="366,73 403,91.5 403,128.5 366,147 329,128.5 329,91.5" fill="' + C.card + '" stroke="' + C.t3 + '" stroke-width="1.3"/>' +
        '<text x="366" y="108" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="' + C.t3 + '">Qbeta / mi3</text>' +
        '<text x="366" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.4" fill="' + C.slate + '">60-180 copies</text>' +
        arrow(420, 110, 520, 'Drain to LN', '20-50 nm size', C.t3) +
        proteinBlob(530, 82, 198, 56, C.t1Bg, C.t1, 'Strong B-Cell Crosslink', 'Nano-B5: in vivo assembly') +
        boxNote(20, 174, 720, 'Drastically boosts immunogenicity of weakly immunogenic tumor-associated and bacterial carbohydrate antigens preclinically.', C.slate, C.card, C.line)
      );
    },
    'glycolipid-self-adj': function () {
      return svgWrap(
        'Fully Synthetic Self-Adjuvanting Glycolipid Conjugates',
        'Single-molecule vaccines integrate carbohydrate B-cell epitope, peptide T-helper epitope, and TLR2/4 lipid agonist (Pam3Cys/MPLA)',
        hex(76, 110, 18, C.t4Bg, C.t4, 'Gly') +
        '<text x="76" y="142" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">B-cell epitope</text>' +
        '<line x1="94" y1="110" x2="180" y2="110" stroke="' + C.t4 + '" stroke-width="2.2"/>' +
        pill(137, 92, 'linker', C.t4Bg, C.t4Bd, C.t4) +
        proteinBlob(180, 88, 170, 44, C.t2Bg, C.t2, 'T-Helper Peptide', 'MHC-II (PADRE/TT)') +
        '<line x1="350" y1="110" x2="430" y2="110" stroke="' + C.t3 + '" stroke-width="2.2"/>' +
        '<rect x="430" y="84" width="160" height="52" rx="8" fill="' + C.t3Bg + '" stroke="' + C.t3 + '" stroke-width="1.6"/>' +
        '<text x="510" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.8" font-weight="600" fill="' + C.t3 + '">Pam3Cys / MPLA</text>' +
        '<text x="510" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="' + C.slate + '">TLR2 / TLR4 agonist</text>' +
        arrow(596, 110, 646, '', '', C.t1) +
        '<circle cx="690" cy="110" r="32" fill="' + C.t1Bg + '" stroke="' + C.t1 + '" stroke-width="1.5"/>' +
        '<text x="690" y="113" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="600" fill="' + C.t1 + '">APC</text>' +
        boxNote(20, 174, 720, 'Carrier-free single defined chemical entity eliminates carrier-induced epitopic suppression; limited so far to preclinical models.', C.slate, C.card, C.line)
      );
    },
    'leps-liposome': function () {
      return svgWrap(
        'LEPS (Liposomal Encapsulation of Polysaccharides)',
        'Encapsulates native unmodified CPS inside lipid vesicles displaying surface-anchored carrier proteins via metal-chelate lipids',
        glycanChain(52, 110, C.t4Bg, C.t4, 'Native CPS') +
        arrow(160, 110, 272, 'Encapsulate', 'No cleavage', C.t4) +
        '<circle cx="378" cy="110" r="46" fill="' + C.t4Bg + '" stroke="' + C.t4 + '" stroke-width="2.5"/>' +
        '<circle cx="378" cy="110" r="35" fill="' + C.card + '" stroke="' + C.t4Bd + '" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        hex(378, 110, 13, C.t1Bg, C.t1, 'CPS') +
        '<rect x="415" y="96" width="38" height="28" rx="6" fill="' + C.t2Bg + '" stroke="' + C.t2 + '" stroke-width="1.4"/>' +
        '<text x="434" y="113" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" font-weight="600" fill="' + C.t2 + '">His</text>' +
        arrow(464, 110, 540, 'Co-delivery', 'Ni-NTA / Co-PoP', C.t4) +
        proteinBlob(550, 82, 178, 56, C.card, C.t4, 'T-Dependent Response', 'Preserves O-Ac & MW') +
        boxNote(20, 174, 720, 'Preserves full-length native CPS independent of reducing end; requires manufacturing/stability validation for clinical scale.', C.slate, C.card, C.line)
      );
    },
    'ribosomal-gce': function () {
      return svgWrap(
        'Direct Ribosomal Incorporation of Glycosylated Amino Acids',
        'Distinguishes retracted 2004 in vivo GCE claim from emerging cell-free Flexizyme/FIT ribosomal glycopeptide synthesis',
        '<rect x="26" y="64" width="320" height="94" rx="10" fill="' + C.redBg + '" stroke="' + C.redBd + '" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<text x="186" y="86" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="' + C.red + '">RETRACTED (2004 -> 2009)</text>' +
        '<text x="186" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="' + C.ink + '">Zhang, Wong &amp; Schultz (Science)</text>' +
        '<text x="186" y="124" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">Claimed live-cell amber suppression</text>' +
        '<text x="186" y="140" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">with beta-GlcNAc-Ser tRNA synthetase</text>' +
        '<rect x="378" y="64" width="356" height="94" rx="10" fill="' + C.t4Bg + '" stroke="' + C.t4 + '" stroke-width="1.6"/>' +
        '<text x="556" y="86" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="' + C.ink + '">EMERGING: Cell-Free Flexizyme / FIT</text>' +
        '<text x="556" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="' + C.t4 + '">Pre-charged glyco-aa-tRNA (vitro)</text>' +
        '<text x="556" y="124" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">Short defined glycopeptides / macrocycles</text>' +
        '<text x="556" y="140" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="' + C.slate + '">Steric limits prevent full CPS chains</text>' +
        boxNote(20, 174, 720, 'CRITICAL DISTINCTION: Do not conflate the retracted 2004 in vivo GCE paper with modern verified cell-free Flexizyme/FIT peptide translation.', C.red, C.redBg, C.redBd)
      );
    }
  };

  function fallbackDiagram(protocol) {
    var m = (protocol && protocol.mechanism) || {};
    var name = (protocol && (protocol.shortName || protocol.name)) || 'Glycoconjugation Mechanism';
    var link = m.linkageType || 'Covalent / Affinity Linkage';
    var rx = m.reactiveGroups || 'Glycan + Carrier';
    var stoich = m.stoichiometryControl || 'Protocol-dependent';
    var glc = m.compatibleWithGlucoseReducingEnd;
    var glcTxt = glc === true ? 'Glc-end: Yes' : (glc === 'conditional' ? 'Glc-end: Conditional' : 'Glc-end: No');
    return threeStep(
      name,
      'Generic mechanistic schematic synthesized from structured protocol metadata',
      { left: 'Glycan / CPS', group: String(rx).slice(0, 16) },
      { top: 'Activation', bot: m.phSensitivity ? String(m.phSensitivity).slice(0, 18) : 'Controlled pH' },
      { title: 'Intermediate', sub: String(stoich).slice(0, 22) },
      { top: 'Coupling', bot: glcTxt },
      { bond: String(link).slice(0, 14), carrier: 'Carrier', site: 'Glycoconjugate' },
      'Linkage: ' + link + ' | Reactive groups: ' + rx,
      C.t4Bg, C.t4, C.t4
    );
  }

  function render(diagramKey, protocol) {
    var key = String(diagramKey || '').toLowerCase().trim();
    if (DIAGRAMS[key]) return DIAGRAMS[key](protocol);
    // Fuzzy alias match
    var keys = Object.keys(DIAGRAMS);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (key && (key.indexOf(k) !== -1 || k.indexOf(key) !== -1)) {
        return DIAGRAMS[k](protocol);
      }
    }
    return fallbackDiagram(protocol);
  }

  global.GlycoDiagrams = {
    render: render,
    keys: Object.keys(DIAGRAMS)
  };
})(window);
