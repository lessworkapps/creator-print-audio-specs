import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calc1099Nec, calcAudiobook, calcDtmfKey, calcEtsyDpi, calcKdpCover, calcQrPrint, calcStitch } from '../scripts/calc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECS_DIR = path.resolve(__dirname, '..', 'specs');

const etsySpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'etsy-wall-art-ratios.json'), 'utf8'));
assert.equal(etsySpec.print_ratios.length, 6);
assert.equal(etsySpec.listing_photo_specs.hero_thumbnail_4_3_px.width, 2700);
assert.equal(etsySpec.listing_photo_specs.hero_thumbnail_4_3_px.height, 2025);

const kdpSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'kdp-paperback-specs.json'), 'utf8'));
assert.equal(kdpSpec.paper_thickness_in_per_page.white, 0.002252);
assert.equal(kdpSpec.paper_thickness_in_per_page.cream, 0.0025);
assert.equal(kdpSpec.inside_gutter_tiers.length, 5);

const abSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'audiobook-m4b-specs.json'), 'utf8'));
assert.equal(abSpec.narration_words_per_hour.acx_standard, 9300);
assert.equal(abSpec.m4b_aac_bitrates_kbps.length, 3);

const kdp = calcKdpCover({ trimWidthIn: 6, trimHeightIn: 9, pageCount: 180, paperType: 'white' });
assert.equal(kdp.spineWidthIn, 0.4054);
assert.equal(kdp.insideMarginMinIn, 0.5);
assert.equal(kdp.fullCoverWidthPx300, 3797);
assert.equal(kdp.fullCoverHeightPx300, 2775);

const etsy = calcEtsyDpi({ widthPx: 4800, heightPx: 7200, frameWidthIn: 16, frameHeightIn: 24 });
assert.equal(etsy.effectiveDpi, 300);
assert.equal(etsy.cropPct, 0);

const ab = calcAudiobook({ totalMinutes: 630, m4bKbps: 64, sourceMp3Kbps: 192, speed: 1.5 });
assert.equal(ab.adjustedMinutes, 420);
assert.equal(ab.savingsPct, 67);

const stitchSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'dmc-cross-stitch-specs.json'), 'utf8'));
assert.equal(stitchSpec.dmc_skein.length_meters, 8.0);
assert.equal(stitchSpec.fabrics.length, 8);
assert.equal(stitchSpec.perler_pegboards.length, 2);

const st = calcStitch({ widthStitches: 140, heightStitches: 140, fabricId: 'aida-14', strands: 2 });
assert.equal(st.finishedWidthIn, 10);
assert.equal(st.cutWidthIn, 16);
assert.equal(st.estimatedSkeinsWith15PctBuffer, 13);

const qrSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'qr-code-print-specs.json'), 'utf8'));
assert.equal(qrSpec.recommended_quiet_zone_modules, 4);
assert.equal(qrSpec.label_templates.length, 3);
const qr = calcQrPrint({ scanDistanceCm: 30, dpi: 300, hasCenterLogo: true });
assert.equal(qr.recommendedEcc, 'H');
assert.equal(qr.recommendedWidthCm, 3.6);
assert.equal(qr.minPixelsAtDpi, 426);

const necSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'irs-1099-nec-2026-specs.json'), 'utf8'));
assert.equal(necSpec.federal_threshold_2026_usd, 2000);
assert.equal(necSpec.iris_csv_max_rows_per_file, 100);
const nec = calc1099Nec({ amountUsd: 2450, taxClass: 'individual', hasValidTin: false });
assert.equal(nec.reportable, true);
assert.equal(nec.backupWithholdingRate, 0.24);
const necCorp = calc1099Nec({ amountUsd: 5000, taxClass: 'S', isLegalOrMedical: false });
assert.equal(necCorp.reportable, false);

const pdfuaSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'pdf-ua-ada-title-ii-specs.json'), 'utf8'));
assert.equal(pdfuaSpec.doj_ada_title_ii_deadlines.population_under_50k_and_special_districts, '2027-04-26');
assert.equal(pdfuaSpec.required_checks.length, 11);

const dtmfSpec = JSON.parse(readFileSync(path.join(SPECS_DIR, 'audio-dtmf-redaction-specs.json'), 'utf8'));
assert.equal(dtmfSpec.low_frequencies_hz.length, 4);
const dtmf = calcDtmfKey({ key: '5', sampleRate: 48000, windowMs: 40 });
assert.equal(dtmf.lowHz, 770);
assert.equal(dtmf.highHz, 1336);
assert.equal(dtmf.windowSamples, 1920);

console.log('ALL_SPEC_TESTS_PASSED', { kdp: kdp.fullCoverWidthPx300 + 'x' + kdp.fullCoverHeightPx300, etsyDpi: etsy.effectiveDpi, abSavingsPct: ab.savingsPct, stitchCutIn: st.cutWidthIn + 'x' + st.cutHeightIn, qrMinPx: qr.minPixelsAtDpi, nec2026: nec.status, pdfuaChecks: pdfuaSpec.required_checks.length, dtmf5: `${dtmf.lowHz}+${dtmf.highHz}Hz` });
