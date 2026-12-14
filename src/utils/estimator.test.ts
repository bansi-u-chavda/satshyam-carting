import test from 'node:test';
import assert from 'node:assert/strict';
import { getDictionary } from '../i18n';
import {
  calculateSiteEstimate,
  clampEstimatorArea,
  formatEstimateNote,
} from './estimator';
import { filterMaterialsByCategory } from './inquiry';

test('clampEstimatorArea enforces safe minimum and maximum bounds', () => {
  assert.equal(clampEstimatorArea(10), 50);
  assert.equal(clampEstimatorArea(99999), 25000);
  assert.equal(clampEstimatorArea(Number.NaN), 1000);
  assert.equal(clampEstimatorArea(1250.4), 1250);
});

test('calculateSiteEstimate computes realistic RCC slab and masonry loads', () => {
  const rcc = calculateSiteEstimate('rcc', 1000);
  assert.deepEqual(rcc.materials, ['reti', 'kapchi']);
  assert.equal(rcc.recommendedLoad, 'dumper');
  assert.equal(rcc.items[0].value, 2);
  assert.equal(rcc.items[1].value, 4);

  const smallPlaster = calculateSiteEstimate('plaster', 300);
  assert.deepEqual(smallPlaster.materials, ['reti']);
  assert.equal(smallPlaster.recommendedLoad, 'retail');
  assert.equal(smallPlaster.items[0].value, 0.5);

  const masonry = calculateSiteEstimate('masonry', 500);
  assert.deepEqual(masonry.materials, ['reti', 'eat']);
  assert.equal(masonry.recommendedLoad, 'tractor');
  assert.equal(masonry.items[0].value, 4800);

  const roof = calculateSiteEstimate('roofing', 1000);
  assert.deepEqual(roof.materials, ['tiles']);
  assert.equal(roof.recommendedLoad, 'dumper');
  assert.equal(roof.items[0].value, 1450);
});

test('formatEstimateNote produces readable English and Gujarati WhatsApp notes', () => {
  const rcc = calculateSiteEstimate('rcc', 1000);
  const enNote = formatEstimateNote(rcc, getDictionary('en'));
  assert.match(enNote, /RCC Slab Pour/);
  assert.match(enNote, /1,000 sq\. ft\./);
  assert.match(enNote, /River Sand/);
  assert.match(enNote, /Crushed Stone Grit/);

  const guNote = formatEstimateNote(rcc, getDictionary('gu'));
  assert.match(guNote, /RCC સ્લેબ કામ/);
  assert.match(guNote, /નદીની રેતી/);
  assert.match(guNote, /બ્રાસ/);
});

test('filterMaterialsByCategory returns exact materials per construction stage', () => {
  assert.deepEqual(filterMaterialsByCategory('all'), [
    'reti',
    'eat',
    'kapchi',
    'tiles',
  ]);
  assert.deepEqual(filterMaterialsByCategory('rcc'), ['reti', 'kapchi']);
  assert.deepEqual(filterMaterialsByCategory('masonry'), ['reti', 'eat']);
  assert.deepEqual(filterMaterialsByCategory('roofing'), ['tiles']);
});
