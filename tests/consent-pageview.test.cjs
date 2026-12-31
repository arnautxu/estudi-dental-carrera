const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const source = name => fs.readFileSync(path.join(root, name), 'utf8');
const main = source('assets/js/main.js');
const consent = main.slice(main.indexOf('(function initConsent()'), main.indexOf('/* ---------- CONVERSION EVENT TRACKING'));
const origin = 'https://www.estudidentalcarrera.com';
const ga = 'G-23SQ9SDX52';

function rendered(handler, key) {
  let html;
  handler({ query: { key } }, {
    setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(value) { html = value; }
  });
  return html;
}

function simulate({ html = source('index.html'), saved = null, blocked = false, base = origin } = {}) {
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('window.dataLayer'))[1];
  const storage = {
    getItem() { if (blocked === 'both') throw new Error('blocked'); return saved; },
    setItem(key, value) { if (blocked) throw new Error('blocked'); saved = value; }
  };
  const page = {
    URL, localStorage: storage, setTimeout() {},
    location: new URL(base + '/es/sedes.html?utm_source=google&utm_medium=organic&utm_campaign=gbp_lleida&utm_content=website&message=private&gclid=AdId&utm_term=private#contacto-carrera'),
    document: {
      readyState: 'interactive', title: 'Sedes', documentElement: { lang: 'es' },
      referrer: 'https://www.google.es/search?q=private',
      addEventListener() {}, querySelectorAll: () => []
    },
    fetch: async () => ({ ok: false })
  };
  page.window = page;
  vm.createContext(page);
  vm.runInContext(script, page);
  vm.runInContext(consent, page);
  const calls = () => JSON.parse(JSON.stringify(page.dataLayer.map(args => [...args])));
  const views = () => calls().filter(args => args[0] === 'event' && args[1] === 'page_view');
  return { calls, views, settings: page.EDCConsent, page };
}

test('every page family defers automatic views and counts exactly one on a saved grant', () => {
  const staticHtml = ['', 'es'].flatMap(dir => fs.readdirSync(path.join(root, dir))
    .filter(name => name.endsWith('.html')).map(name => source(path.join(dir, name))));
  for (const html of [...staticHtml, rendered(require('../api/guide'), 'index-es'), rendered(require('../api/landing'), 'ca-lleida')]) {
    assert.equal(html.split('gtag/js?id=' + ga).length - 1, 1);
    assert.ok(html.includes('main.min.js?v=20261231-pageview'));
    const { calls, views, settings } = simulate({ html, saved: '{"analytics":true,"campaigns":false}' });
    const configs = calls().filter(c => c[0] === 'config');
    assert.equal(configs.length, 1);
    assert.equal(configs[0][2].send_page_view, false);
    assert.equal(views().length, 1);
    settings.accept();
    settings.reject();
    settings.set({ analytics: true });
    assert.equal(views().length, 1);
  }
});

test('first opt-in counts the current page after consent and keeps only campaign attribution', () => {
  for (const saved of [null, '{}', '{bad', '{"analytics":false}', '{"analytics":"true"}']) {
    const { calls, views, settings } = simulate({ saved });
    assert.equal(views().length, 0);
    assert.equal(settings.get().analytics, false);
    settings.set({ maps: true });
    settings.reject();
    assert.equal(views().length, 0);
    settings.set({ analytics: true });
    assert.deepEqual(views(), [['event', 'page_view', { send_to: ga, page_title: 'Sedes' }]]);
    assert.deepEqual(calls().at(-2), ['consent', 'update', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    }]);
    assert.deepEqual(calls().at(-3), ['set', {
      page_location: origin + '/es/sedes.html?utm_source=google&utm_medium=organic&utm_campaign=gbp_lleida&utm_content=website',
      page_referrer: 'https://www.google.es/'
    }]);
    assert.doesNotMatch(JSON.stringify(calls()), /AdId|private|contacto-carrera/);
    settings.set({ analytics: true });
    settings.set({ maps: false });
    assert.equal(views().length, 1);
  }
});

test('campaigns alone never count as analytics and withdrawing them drops click attribution', () => {
  const { calls, views, settings } = simulate();
  settings.set({ campaigns: true });
  assert.match(calls().at(-2)[1].page_location, /gclid=AdId/);
  assert.equal(views().length, 0);
  settings.set({ campaigns: false, analytics: true });
  assert.doesNotMatch(calls().at(-3)[1].page_location, /gclid/);
  assert.equal(views().length, 1);
});

test('blocked storage respects the current choice for this document, including revocation', () => {
  for (const blocked of ['both', 'write']) {
    const { views, settings } = simulate({ blocked, saved: '{"analytics":true}' });
    assert.equal(views().length, blocked === 'both' ? 0 : 1);
    settings.set({ analytics: true });
    assert.equal(settings.get().analytics, true);
    assert.equal(views().length, 1);
    settings.reject();
    assert.equal(settings.get().analytics, false);
    settings.set({ maps: true });
    assert.equal(settings.get().analytics, false);
    assert.equal(views().length, 1);
  }
});

test('local and preview hosts disable the production Google tag', () => {
  for (const base of ['http://127.0.0.1:4176', 'https://example.vercel.app']) {
    const { views, settings, page } = simulate({ base });
    settings.accept();
    assert.equal(page['ga-disable-' + ga], true);
    assert.equal(views().length, 0);
  }
});
