import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECS_DIR = path.resolve(__dirname, '..', 'specs');

function loadSpec(name) {
  return JSON.parse(readFileSync(path.join(SPECS_DIR, name), 'utf8'));
}

export function calcKdpCover({ trimWidthIn = 6, trimHeightIn = 9, pageCount = 180, paperType = 'white' } = {}) {
  const specs = loadSpec('kdp-paperback-specs.json');
  const thickness = specs.paper_thickness_in_per_page[paperType];
  if (!thickness) throw new Error(`Unknown paperType: ${paperType}`);

  const pages = Math.max(24, Math.min(828, Math.round(pageCount)));
  const spineIn = pages * thickness;
  const fullWidthIn = specs.bleed_in * 2 + trimWidthIn * 2 + spineIn;
  const fullHeightIn = specs.bleed_in * 2 + trimHeightIn;
  const gutterTier = specs.inside_gutter_tiers.find((t) => pages >= t.min_pages && pages <= t.max_pages);

  return {
    trimWidthIn,
    trimHeightIn,
    pageCount: pages,
    paperType,
    spineWidthIn: Number(spineIn.toFixed(4)),
    fullCoverWidthIn: Number(fullWidthIn.toFixed(4)),
    fullCoverHeightIn: Number(fullHeightIn.toFixed(4)),
    fullCoverWidthPx300: Math.round(fullWidthIn * specs.dpi),
    fullCoverHeightPx300: Math.round(fullHeightIn * specs.dpi),
    insideMarginMinIn: gutterTier ? gutterTier.inside_margin_no_bleed_in : 0.875,
    spineTextAllowed: pages >= specs.minimum_spine_text_pages,
  };
}

export function calcEtsyDpi({ widthPx = 4800, heightPx = 7200, frameWidthIn = 16, frameHeightIn = 24 } = {}) {
  const sLong = Math.max(widthPx, heightPx);
  const sShort = Math.min(widthPx, heightPx);
  const tLong = Math.max(frameWidthIn, frameHeightIn);
  const tShort = Math.min(frameWidthIn, frameHeightIn);

  const effectiveDpi = Math.round(Math.min(sLong / tLong, sShort / tShort));
  const retainedPct = Math.round(
    Math.min((sShort / sLong) / (tShort / tLong), (tShort / tLong) / (sShort / sLong)) * 100
  );
  return {
    widthPx,
    heightPx,
    frameIn: `${frameWidthIn}x${frameHeightIn}`,
    effectiveDpi,
    sharp300: effectiveDpi >= 280,
    retainedPct,
    cropPct: Math.max(0, 100 - retainedPct),
  };
}

export function calcAudiobook({
  totalMinutes = 630,
  m4bKbps = 64,
  sourceMp3Kbps = 192,
  speed = 1.5,
} = {}) {
  const mins = Math.max(1, Number(totalMinutes) || 1);
  const adjustedMinutes = Math.round(mins / speed);
  const m4bMB = Number(((m4bKbps * mins * 60) / 8192).toFixed(1));
  const mp3MB = Number(((sourceMp3Kbps * mins * 60) / 8192).toFixed(1));
  const savingsPct = mp3MB > 0 ? Math.round((1 - m4bMB / mp3MB) * 100) : 0;

  return {
    baseMinutes: mins,
    speed,
    adjustedMinutes,
    m4bKbps,
    m4bMB,
    sourceMp3Kbps,
    mp3MB,
    savingsPct,
  };
}

export function calcStitch({
  widthStitches = 140,
  heightStitches = 140,
  fabricId = 'aida-14',
  strands = 2,
  stitchCount = null,
} = {}) {
  const specs = loadSpec('dmc-cross-stitch-specs.json');
  const fabric = specs.fabrics.find((f) => f.id === fabricId);
  if (!fabric) throw new Error(`Unknown fabricId: ${fabricId}`);

  const eff = fabric.effective_stitches_per_inch;
  const margin = specs.framing_margin_each_side_in;
  const finishedWidthIn = Number((widthStitches / eff).toFixed(2));
  const finishedHeightIn = Number((heightStitches / eff).toFixed(2));
  const cutWidthIn = Number((finishedWidthIn + margin * 2).toFixed(2));
  const cutHeightIn = Number((finishedHeightIn + margin * 2).toFixed(2));
  const totalStitches = stitchCount != null ? Math.round(stitchCount) : Math.round(widthStitches * heightStitches);
  const key = Number(strands) === 3 ? '3_strand' : '2_strand';
  const perSkein = fabric.approx_stitches_per_skein[key];
  const estimatedSkeins = Math.max(1, Math.ceil((totalStitches * 1.15) / perSkein));

  return {
    fabricId,
    effectiveStitchesPerIn: eff,
    finishedWidthIn,
    finishedHeightIn,
    finishedWidthCm: Number((finishedWidthIn * 2.54).toFixed(1)),
    finishedHeightCm: Number((finishedHeightIn * 2.54).toFixed(1)),
    cutWidthIn,
    cutHeightIn,
    strands: Number(strands) === 3 ? 3 : 2,
    totalStitches,
    estimatedSkeinsWith15PctBuffer: estimatedSkeins,
  };
}

export function calcQrPrint({
  scanDistanceCm = 30,
  dpi = 300,
  ecc = 'M',
  hasCenterLogo = false,
} = {}) {
  const specs = loadSpec('qr-code-print-specs.json');
  const withLogo = hasCenterLogo === true || hasCenterLogo === 'true' || hasCenterLogo === 1;
  const recommendedEcc = withLogo ? 'H' : (specs.error_correction_levels[ecc] ? ecc : 'M');
  const baseCm = Math.max(specs.minimum_print_cm, Number(scanDistanceCm) / specs.scan_distance_ratio);
  const multiplier = withLogo ? specs.logo_size_multiplier : 1.0;
  const recommendedCm = Number((baseCm * multiplier).toFixed(2));
  const recommendedIn = Number((recommendedCm / 2.54).toFixed(2));
  const minPixels = Math.ceil(recommendedIn * Number(dpi || 300));
  return {
    scanDistanceCm: Number(scanDistanceCm),
    dpi: Number(dpi || 300),
    recommendedEcc,
    quietZoneModules: specs.recommended_quiet_zone_modules,
    recommendedWidthCm: recommendedCm,
    recommendedWidthIn: recommendedIn,
    minPixelsAtDpi: minPixels,
    vectorSvgRecommended: true,
  };
}

export function calc1099Nec({
  amountUsd = 2450,
  taxClass = 'individual',
  isLegalOrMedical = false,
  hasValidTin = true,
  useLegacy600 = false,
} = {}) {
  const specs = loadSpec('irs-1099-nec-2026-specs.json');
  const legacy = useLegacy600 === true || useLegacy600 === 'true';
  const legalMed = isLegalOrMedical === true || isLegalOrMedical === 'true';
  const tinOk = hasValidTin !== false && hasValidTin !== 'false';
  const thresholdUsd = legacy ? specs.prior_or_state_threshold_usd : specs.federal_threshold_2026_usd;
  const cls = String(taxClass || 'individual').toUpperCase();
  const isExemptCorp = (cls === 'C' || cls === 'S' || cls === 'CCORP' || cls === 'SCORP') && !legalMed;
  const amt = Number(amountUsd) || 0;
  const reportable = amt >= thresholdUsd && !isExemptCorp;
  const backupWithholdingRequired = reportable && !tinOk;
  return {
    amountUsd: amt,
    thresholdUsd,
    taxClass: cls,
    isLegalOrMedical: legalMed,
    reportable,
    status: !reportable ? (isExemptCorp ? 'exempt_corp' : 'below_threshold') : (backupWithholdingRequired ? 'action_needed_missing_tin' : 'filing_ready'),
    backupWithholdingRate: backupWithholdingRequired ? specs.backup_withholding_rate : 0,
    filingDueDate: specs.filing_due_date_2026_tax_year,
  };
}

export function calcDtmfKey({
  key = '5',
  sampleRate = 48000,
  windowMs = 40,
} = {}) {
  const specs = loadSpec('audio-dtmf-redaction-specs.json');
  const target = String(key || '5').toUpperCase();
  let r = -1;
  let c = -1;
  for (let ri = 0; ri < specs.key_matrix.length; ri++) {
    const ci = specs.key_matrix[ri].indexOf(target);
    if (ci >= 0) { r = ri; c = ci; break; }
  }
  if (r < 0 || c < 0) throw new Error(`Unknown DTMF key: ${key}`);
  const sr = Number(sampleRate) || 48000;
  const wMs = Number(windowMs) || 40;
  return {
    key: target,
    lowHz: specs.low_frequencies_hz[r],
    highHz: specs.high_frequencies_hz[c],
    sampleRate: sr,
    windowSamples: Math.round((sr * wMs) / 1000),
    bleepToneHz: specs.bleep_tone_hz,
    bleepLevelDbfs: specs.bleep_level_dbfs,
    recommendedSafetyCollarMs: specs.recommended_safety_collar_ms,
  };
}

function parseFlags(args) {
  const out = {};
  for (let i = 0; i < args.length; i += 2) {
    const k = args[i]?.replace(/^--/, '');
    const v = args[i + 1];
    if (k && v !== undefined) out[k] = Number.isNaN(Number(v)) ? v : Number(v);
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [, , cmd, ...rest] = process.argv;
  const opts = parseFlags(rest);
  if (cmd === 'kdp') {
    console.log(JSON.stringify(calcKdpCover(opts), null, 2));
  } else if (cmd === 'etsy') {
    console.log(JSON.stringify(calcEtsyDpi(opts), null, 2));
  } else if (cmd === 'audiobook') {
    console.log(JSON.stringify(calcAudiobook(opts), null, 2));
  } else if (cmd === 'stitch') {
    console.log(JSON.stringify(calcStitch(opts), null, 2));
  } else if (cmd === 'qr') {
    console.log(JSON.stringify(calcQrPrint(opts), null, 2));
  } else if (cmd === 'nec1099') {
    console.log(JSON.stringify(calc1099Nec(opts), null, 2));
  } else if (cmd === 'dtmf') {
    console.log(JSON.stringify(calcDtmfKey(opts), null, 2));
  } else {
    console.log('Usage:\n  node scripts/calc.mjs kdp --trimWidthIn 6 --trimHeightIn 9 --pageCount 180 --paperType white\n  node scripts/calc.mjs etsy --widthPx 4800 --heightPx 7200 --frameWidthIn 16 --frameHeightIn 24\n  node scripts/calc.mjs audiobook --totalMinutes 630 --m4bKbps 64 --sourceMp3Kbps 192 --speed 1.5\n  node scripts/calc.mjs stitch --widthStitches 140 --heightStitches 140 --fabricId aida-14 --strands 2\n  node scripts/calc.mjs qr --scanDistanceCm 30 --dpi 300 --hasCenterLogo true\n  node scripts/calc.mjs nec1099 --amountUsd 2450 --taxClass individual --hasValidTin false\n  node scripts/calc.mjs dtmf --key 5 --sampleRate 48000 --windowMs 40');
  }
}
