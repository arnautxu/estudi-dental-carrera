const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const landing = require('../api/landing');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
function render(key) {
  let html;
  landing({ query: { key } }, {
    setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(value) { html = value; }
  });
  return html;
}

for (const lang of ['ca', 'es']) {
  const home = read(lang === 'es' ? 'es/index.html' : 'index.html');
  test(lang + ': only the homepage and Lleida preload the matching entrance photograph', () => {
    const entranceLinks = text => [...text.matchAll(/<link [^>]+href="\/assets\/img\/home\/hero[^>]+>/g)].map(m => m[0]);
    for (const html of [home, render(lang + '-lleida')]) {
      const links = entranceLinks(html);
      assert.equal(links.length, 2);
      for (const [file, media] of [['hero-mobile.webp', '(max-width: 768px)'], ['hero.webp', '(min-width: 769px)']]) {
        const link = links.find(l => l.includes('/home/' + file + '"'));
        assert.ok(link && link.includes('media="' + media + '"'));
        for (const attr of ['rel="preload"', 'as="image"', 'type="image/webp"', 'fetchpriority="high"']) {
          assert.ok(link.includes(attr));
        }
      }
    }
    for (const suffix of ['tremp', 'whitening', 'implants']) {
      assert.deepEqual(entranceLinks(render(lang + '-' + suffix)), []);
    }
  });

  test(lang + ': below-fold photographs and optional animation do not hold up the first view', () => {
    const photos = [...home.matchAll(/<picture class="(?:service-card__backdrop|location-card__bg)[^>]*>([\s\S]*?)<\/picture>/g)];
    assert.equal(photos.length, 3);
    for (const [, photo] of photos) {
      const webp = photo.match(/srcset="([^"]+\.webp)"/)[1];
      assert.ok(photo.includes('src="' + webp.replace('.webp', '.jpg') + '"'));
      for (const attr of ['loading="lazy"', 'decoding="async"', 'alt=""', 'fetchpriority="low"']) {
        assert.ok(photo.includes(attr));
      }
      assert.match(photo, /width="\d+" height="\d+"/);
    }
    const script = home.match(/<script [^>]*motion\.min\.js[^>]*>/)[0];
    assert.match(script, /\basync\b/);
    assert.match(script, /integrity="sha384-/);
  });
}
