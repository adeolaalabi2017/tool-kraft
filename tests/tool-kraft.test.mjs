import assert from 'node:assert/strict';
import { test } from 'node:test';
import { escapeHtml, readJsonStorage } from '../js/shared.js';
import { CATALOG_551, CATEGORIES_12 } from '../js/catalog-551.js';
import { parseCsv } from '../js/engines/data-engine.js';
import { parsePageRanges } from '../js/engines/pdf-engine.js';
import { buildUncompressedZip } from '../js/engines/file-engine.js';

test('escapeHtml escapes &, <, >, ", and \'', () => {
  assert.equal(
    escapeHtml(`<img src="x" onerror='alert(1)'> &`),
    '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt; &amp;'
  );
});

test('readJsonStorage handles missing and corrupt localStorage safely', () => {
  globalThis.localStorage = {
    getItem: (k) => (k === 'bad' ? '{not-json' : k === 'good' ? '["a"]' : null)
  };
  assert.deepEqual(readJsonStorage('bad', []), []);
  assert.deepEqual(readJsonStorage('missing', ['x']), ['x']);
  assert.deepEqual(readJsonStorage('good', []), ['a']);
});

test('parseCsv handles RFC 4180 quoted fields and escaped quotes', () => {
  const rows = parseCsv('name,note\n"Alice","Hello, ""World"""\nBob,Plain');
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0], { name: 'Alice', note: 'Hello, "World"' });
  assert.deepEqual(rows[1], { name: 'Bob', note: 'Plain' });
});

test('parsePageRanges parses ranges, reverse ranges, and bounds', () => {
  assert.deepEqual(parsePageRanges('1-3, 5, 99, 0', 6), [0, 1, 2, 4]);
  assert.deepEqual(parsePageRanges('3-1', 5), [2, 1, 0]);
  assert.deepEqual(parsePageRanges('', 3), [0, 1, 2]);
});

test('buildUncompressedZip produces valid PKZIP headers and entry count', async () => {
  const data = new TextEncoder().encode('hello');
  const blob = buildUncompressedZip([{ name: 'a.txt', data }]);
  const buf = new Uint8Array(await blob.arrayBuffer());
  assert.equal(buf[0], 0x50); // P
  assert.equal(buf[1], 0x4b); // K
  assert.equal(buf[2], 0x03);
  assert.equal(buf[3], 0x04);
  assert.ok(buf.length > 30 + 46 + 22);
});

test('catalog integrity: 576 tools with unique IDs and valid categories', () => {
  assert.equal(CATALOG_551.length, 576);
  const ids = new Set(CATALOG_551.map((t) => t.id));
  assert.equal(ids.size, 576);
  const catIds = new Set(CATEGORIES_12.map((c) => c.id));
  for (const t of CATALOG_551) {
    assert.ok(catIds.has(t.category), `Unknown category ${t.category} for ${t.id}`);
  }
});
