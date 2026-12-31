const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pages } = require('../data/landing-pages');
const { guides } = require('../data/guides');
const landing = require('../api/landing');
const origin = 'https://www.estudidentalcarrera.com';
const sitemap = fs.readFileSync(path.join(__dirname, '../sitemap.xml'), 'utf8');

for (const [key, page] of Object.entries(pages)) {
  test(`${key}: canonical, language pair, schema and internal links remain valid`, () => {
    let html;
    landing({ query: { key } }, { setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(value) { html = value; } });
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}/${page.path}"`));
    assert.ok(sitemap.includes(`${origin}/${page.path}</loc>`));
    const alternate = Object.values(pages).find(p => p.path === page.alternatePath);
    assert.equal(alternate.alternatePath, page.path);
    assert.notEqual(alternate.lang, page.lang);
    assert.ok(!/<meta[^>]+noindex/i.test(html));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(graph['@graph'].some(item => item['@type'] === 'WebPage' && item.url === `${origin}/${page.path}`));
    for (const link of page.related) {
      const [target, anchor] = link.href.slice(1).split('#');
      const generated = [...Object.values(pages), ...Object.values(guides)].some(p => p.path === target)
        || ['blog.html', 'es/blog.html'].includes(target);
      const localFile = path.join(__dirname, '..', target);
      assert.ok(generated || fs.existsSync(localFile), link.href);
      if (anchor) assert.ok(fs.readFileSync(localFile, 'utf8').includes(`id="${anchor}"`), link.href);
    }
    for (const asset of html.matchAll(/(?:src|href)="\/(assets\/[^"?]+\.min\.(?:js|css))/g)) {
      assert.ok(fs.existsSync(path.join(__dirname, '../public', asset[1])), `Run npm run build: ${asset[1]}`);
    }
    const expectedClinic = page.location?.id === 'tremp' ? 'tremp' : page.type === 'location' ? 'carrera' : null;
    if (expectedClinic) assert.ok(html.includes(`#${page.lang === 'es' ? 'contacto' : 'contacte'}-${expectedClinic}`));
  });
}

test('only the public Vercel alias redirects, leaving preview hosts available', () => {
  const config = require('../vercel.json');
  const rule = config.redirects.find(r => r.has?.some(h => h.value === 'estudi-dental-carrera.vercel.app'));
  assert.equal(rule.destination, `${origin}/:path*`);
  assert.equal(rule.permanent, true);
  assert.equal(rule.has.length, 1);
  assert.equal(config.redirects.some(r => r.has?.some(h => h.value.includes('.*'))), false);
});

for (const [key, page] of Object.entries(pages).filter(([, page]) => page.location?.id === 'lleida')) {
  test(`${key}: rendered arrival information uses the current Lleida hours`, () => {
    let html;
    landing({ query: { key } }, { setHeader() {}, status() { return this; }, send(value) { html = value; } });
    assert.doesNotMatch(html, /(?:9 a 20|9 a 14) h/);
    assert.ok(html.includes(page.lang === 'ca'
      ? 'Horari: dilluns a dimecres 9–19 h; dijous i divendres 9–17 h. Dissabtes i diumenges, tancat.'
      : 'Horario: lunes a miércoles 9–19 h; jueves y viernes 9–17 h. Sábados y domingos, cerrado.'));
  });

  test(`${key}: the first visit keeps three steps and separate links to the guide and appointment`, () => {
    let html;
    landing({ query: { key } }, { setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(value) { html = value; } });
    const section = html.match(/<section id="primera-visita"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section);
    assert.doesNotMatch(section, /\bundefined\b/);
    const steps = section.match(/<ol class="lleida-steps">([\s\S]*?)<\/ol>/)?.[1];
    assert.ok(steps);
    assert.equal((steps.match(/<li>/g) || []).length, 3);
    assert.equal((steps.match(/<h3>[^<]+<\/h3>/g) || []).length, 3);
    const guide = page.lang === 'es' ? '/es/guias/' : '/guies/';
    const contact = page.lang === 'es' ? '/es/sedes.html#contacto-carrera' : '/seus.html#contacte-carrera';
    assert.ok(section.includes(`href="${guide}primera-visita-dentista-lleida.html"`));
    assert.ok(section.includes(`href="${contact}"`));
    assert.doesNotMatch(steps, /primera-visita-dentista-lleida/);
  });
}
