import test from 'node:test';
import assert from 'node:assert/strict';
import { getDictionary, parseStoredLanguage } from '../i18n';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  createInitialInquiryState,
  toggleMaterialSelection,
  validateInquiry,
  WHATSAPP_NUMBER,
} from './inquiry';
import { getYardStatusIST } from './yardStatus';

test('parseStoredLanguage defaults safely to en and accepts gu', () => {
  assert.equal(parseStoredLanguage('gu'), 'gu');
  assert.equal(parseStoredLanguage('en'), 'en');
  assert.equal(parseStoredLanguage(null), 'en');
  assert.equal(parseStoredLanguage('invalid'), 'en');
});

test('getYardStatusIST accurately evaluates IST 8:00 AM - 8:00 PM window', () => {
  // 04:00 UTC = 09:30 IST (Open)
  const openMorning = getYardStatusIST(new Date('2026-12-14T04:00:00Z'));
  assert.equal(openMorning.istHour, 9);
  assert.equal(openMorning.isOpen, true);

  // 02:00 UTC = 07:30 IST (Closed before 8 AM)
  const earlyMorning = getYardStatusIST(new Date('2026-12-14T02:00:00Z'));
  assert.equal(earlyMorning.istHour, 7);
  assert.equal(earlyMorning.isOpen, false);

  // 15:30 UTC = 21:00 IST (Closed after 8 PM)
  const lateNight = getYardStatusIST(new Date('2026-12-14T15:30:00Z'));
  assert.equal(lateNight.istHour, 21);
  assert.equal(lateNight.isOpen, false);
});

test('toggleMaterialSelection toggles items while preserving catalog order', () => {
  let selected = toggleMaterialSelection([], 'kapchi');
  assert.deepEqual(selected, ['kapchi']);

  selected = toggleMaterialSelection(selected, 'reti');
  assert.deepEqual(selected, ['reti', 'kapchi']);

  selected = toggleMaterialSelection(selected, 'tiles');
  assert.deepEqual(selected, ['reti', 'kapchi', 'tiles']);

  selected = toggleMaterialSelection(selected, 'kapchi');
  assert.deepEqual(selected, ['reti', 'tiles']);
});

test('validateInquiry catches missing materials and short/empty delivery area', () => {
  const empty = createInitialInquiryState();
  const resEmpty = validateInquiry(empty);
  assert.equal(resEmpty.isValid, false);
  assert.equal(resEmpty.errors.materials, true);
  assert.equal(resEmpty.errors.deliveryArea, true);

  const missingArea = validateInquiry({
    materials: ['reti'],
    loadType: 'dumper',
    deliveryArea: ' ',
    notes: '',
  });
  assert.equal(missingArea.isValid, false);
  assert.equal(missingArea.errors.materials, false);
  assert.equal(missingArea.errors.deliveryArea, true);

  const valid = validateInquiry({
    materials: ['reti', 'eat'],
    loadType: 'tractor',
    deliveryArea: 'Palanpur Patia',
    notes: 'Morning load',
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.errors.materials, false);
  assert.equal(valid.errors.deliveryArea, false);
});

test('buildWhatsAppMessage formats English inquiry for Dharmeshbhai with 4 load scales', () => {
  const en = getDictionary('en');
  const message = buildWhatsAppMessage(
    {
      materials: ['reti', 'kapchi'],
      loadType: 'dumper',
      deliveryArea: 'Palanpur Patia',
      notes: '20mm kapchi, morning 9 AM',
    },
    en
  );

  assert.match(message, /Namaste Dharmeshbhai/);
  assert.match(message, /River Sand \(Reti \/ રેતી\)/);
  assert.match(message, /Crushed Stone Grit \(Kapchi \/ કપચી\)/);
  assert.match(message, /Order Size: 1 Dumper \(Bulk\)/);
  assert.match(message, /Delivery Area: Palanpur Patia/);
  assert.match(message, /Notes: 20mm kapchi, morning 9 AM/);
});

test('buildWhatsAppMessage formats Gujarati inquiry accurately without notes line when empty', () => {
  const gu = getDictionary('gu');
  const message = buildWhatsAppMessage(
    {
      materials: ['eat', 'tiles'],
      loadType: 'project',
      deliveryArea: 'રાંદેર',
      notes: '   ',
    },
    gu
  );

  assert.match(message, /નમસ્તે ધર્મેશભાઈ/);
  assert.match(message, /માટીની ઈંટ/);
  assert.match(message, /સિરામિક રૂફિંગ ટાઇલ્સ/);
  assert.match(message, /જથ્થો: મલ્ટી-ડમ્પર પ્રોજેક્ટ/);
  assert.match(message, /ડિલિવરી વિસ્તાર: રાંદેર/);
  assert.equal(message.includes(`• ${gu.inquiry.whatsappTemplate.notesLabel}:`), false);
});

test('buildWhatsAppUrl encodes text cleanly against official number', () => {
  const url = buildWhatsAppUrl('Hello Surat\nReti + Kapchi');
  assert.equal(
    url,
    `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Surat%0AReti%20%2B%20Kapchi`
  );
  assert.equal(buildWhatsAppUrl('   '), `https://wa.me/${WHATSAPP_NUMBER}`);
});

test('index.html embeds valid HomeAndConstructionBusiness and FAQPage JSON-LD schema', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const html = readFileSync('index.html', 'utf8');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'JSON-LD script block must exist in index.html');
  const parsed = JSON.parse(match[1]);
  assert.equal(parsed['@context'], 'https://schema.org');
  assert.ok(Array.isArray(parsed['@graph']) && parsed['@graph'].length === 2);

  const store = parsed['@graph'][0];
  assert.deepEqual(store['@type'], ['HomeAndConstructionBusiness', 'LocalBusiness']);
  assert.equal(store.name, 'SC Satshyam Carting Agent');
  assert.equal(store.alternateName, 'Satyashyam Carting Agent');
  assert.equal(store.founder.name, 'Dharmeshbhai Narsinhbhai Kacha');
  assert.equal(store.telephone, '+91 99799 66877');
  assert.equal(store.aggregateRating.ratingValue, '5.0');
  assert.ok(store.areaServed.includes('Palanpur Patia'));

  const faq = parsed['@graph'][1];
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, 4);

  assert.equal(existsSync('public/robots.txt'), true);
  assert.equal(existsSync('public/sitemap.xml'), true);
});

