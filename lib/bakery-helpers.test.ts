import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMarqueeLabels,
  buildTelHref,
  getMenuItemsByCategory,
  getPhoneModalCopy,
  stepSlideIndex,
  toggleMenuState,
} from './bakery-helpers';

test('buildMarqueeLabels shows offer text when non-empty', () => {
  const result = buildMarqueeLabels('Save 15% on morning boxes', ['Croissant', 'Sourdough']);
  assert.ok(result.includes('Save 15% on morning boxes'));
  assert.ok(!result.includes('Croissant'));
});

test('buildMarqueeLabels falls back to item names when offer is blank', () => {
  const result = buildMarqueeLabels('   ', ['Butter Croissant', 'Country Sourdough']);
  assert.deepEqual(result, ['Butter Croissant', 'Country Sourdough']);
});

test('getMenuItemsByCategory returns only items matching the selected tab', () => {
  const breads = getMenuItemsByCategory('Breads');
  assert.ok(breads.length >= 3);
  assert.ok(breads.every((item) => item.category === 'Breads'));

  const drinks = getMenuItemsByCategory('Drinks');
  assert.ok(drinks.length >= 3);
  assert.ok(drinks.every((item) => item.category === 'Drinks'));
});

test('buildTelHref strips formatting spaces and punctuation safely', () => {
  assert.equal(buildTelHref('+1 (503) 555-0194'), 'tel:+15035550194');
});

test('getPhoneModalCopy adapts messaging for reserve, named order, and general order', () => {
  const reserve = getPhoneModalCopy('reserve');
  assert.equal(reserve.title, 'Reserve a table');

  const item = getPhoneModalCopy('order', 'Butter Croissant');
  assert.equal(item.title, 'Order Butter Croissant');

  const general = getPhoneModalCopy('order');
  assert.equal(general.title, 'Order by phone');
});

test('stepSlideIndex wraps forward and backward safely', () => {
  assert.equal(stepSlideIndex(0, 4, -1), 3);
  assert.equal(stepSlideIndex(3, 4, 1), 0);
  assert.equal(stepSlideIndex(1, 4, 1), 2);
  assert.equal(stepSlideIndex(0, 0, 1), 0);
});

test('toggleMenuState enforces mutual exclusion between mobile menu and croissant button', () => {
  assert.equal(toggleMenuState('none', 'mobile-nav'), 'mobile-nav');
  assert.equal(toggleMenuState('mobile-nav', 'croissant'), 'croissant');
  assert.equal(toggleMenuState('croissant', 'mobile-nav'), 'mobile-nav');
  assert.equal(toggleMenuState('croissant', 'croissant'), 'none');
});
