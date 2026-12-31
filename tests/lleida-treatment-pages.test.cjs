const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pages } = require('../data/landing-pages');
const { guides } = require('../data/guides');
const landing = require('../api/landing');
const guide = require('../api/guide');
const { redirects, rewrites } = require('../vercel.json');
const root = path.join(__dirname, '..');
const source = name => fs.readFileSync(path.join(root, name), 'utf8');
const sitemap = source('sitemap.xml');
const origin = 'https://www.estudidentalcarrera.com/';

function render(key) {
  let html;
  const handler = pages[key] ? landing : guide;
  handler({ query: { key } }, {
    setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(value) { html = value; }
  });
  return html;
}

for (const lang of ['ca', 'es']) {
  const es = lang === 'es';
  const whitening = pages[lang + '-whitening'];
  const href = '/' + whitening.path;
  const stainsKey = es ? 'manchas-dientes' : 'taques-dents';
  const contact = es ? '/es/sedes.html#contacto-carrera' : '/seus.html#contacte-carrera';
  const implants = pages[lang + '-implants'];
  const budgetId = es ? 'presupuesto-implantes' : 'pressupost-implants';
  test(lang + ': whitening has its own discoverable, bilingual service URL at the Lleida clinic', () => {
    const html = render(lang + '-whitening');
    const pageUrl = origin + whitening.path;
    assert.ok(rewrites.some(r => r.source === href && r.destination === '/api/landing?key=' + lang + '-whitening'));
    assert.equal(sitemap.split('<loc>' + pageUrl + '</loc>').length - 1, 1);
    const entry = sitemap.split('<url>').find(row => row.startsWith('<loc>' + pageUrl + '</loc>'));
    for (const locale of ['ca', 'es', 'x-default']) {
      const pair = 'hreflang="' + locale + '" href="' + origin + pages[(locale === 'es' ? 'es' : 'ca') + '-whitening'].path + '"';
      assert.ok(entry.includes(pair), pair);
      assert.ok(html.includes(pair), pair);
    }
    assert.ok(fs.existsSync(path.join(root, whitening.image)));
    assert.ok(html.includes('href="' + contact + '"'));
    assert.ok(html.includes('tel:+34973268826'));
    assert.ok(html.includes('Carrer Major, 74-76'));
    assert.ok(!/\b(?:undefined|null|NaN)\b/.test(html.split('<main')[1].split('</main>')[0]));
    assert.ok(html.includes('href="/' + guides[stainsKey].path + '"'));
    assert.notEqual(whitening.title, pages[lang + '-aesthetic'].title);
    assert.notEqual(whitening.h1, guides[stainsKey].h1);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const service = graph.find(node => node['@type'] === 'Service');
    assert.equal(service.url, pageUrl);
    assert.equal(service.provider['@id'], graph.find(node => node['@type'] === 'Dentist')['@id']);
    assert.equal(service.provider['@id'], origin + '#lleida');
    assert.ok(whitening.sources.some(s => s.href.includes('nhs.uk/tests-and-treatments/teeth-whitening/')));
  });
  test(lang + ': existing aesthetics anchors survive and treatment pages are linked in context', () => {
    const aesthetics = render(lang + '-aesthetic');
    for (const id of es ? ['blanqueamiento', 'carillas'] : ['blanquejament', 'carilles']) {
      assert.ok(aesthetics.includes('id="' + id + '"'));
    }
    for (const html of [aesthetics, render(lang + '-lleida'), render(stainsKey)]) {
      assert.ok(html.includes('href="' + href + '"'));
    }
    const services = es ? 'es/servicios.html' : 'serveis.html';
    const links = [...source(services).matchAll(/href="([^"]+)"/g)].map(m => new URL(m[1], origin + services).href);
    assert.ok(links.includes(origin + whitening.path));
    const cleaning = render(lang + '-perio');
    assert.ok(cleaning.includes('www.carnetjove.cat/ca/cjm/1579/'));
    assert.ok(cleaning.includes('primera-visita-dentista-lleida.html#' + (es ? 'precio' : 'preu')));
  });
  test(lang + ': itemized implant example is reachable from both decision guides', () => {
    const budget = implants.sections.find(s => s.id === budgetId);
    assert.equal(budget.comparison.rows.length, 5);
    assert.doesNotMatch(JSON.stringify(budget.comparison), /€|EUR/);
    const html = render(lang + '-implants');
    assert.ok(html.includes('<caption>' + budget.comparison.caption + '</caption>'));
    assert.ok(html.includes('id="' + budgetId + '"'));
    for (const k of es ? ['implante-o-puente', 'protesis-fija-removible-es'] : ['implant-o-pont', 'protesi-fixa-removible-ca']) {
      assert.equal(render(k).split('href="/' + implants.path + '#' + budgetId + '"').length - 1, 1);
    }
  });
  test(lang + ': emergency advice precedes local contact, contents and photography', () => {
    const key = es ? 'dolor-muelas-urgencia-es' : 'mal-queixal-urgencia-ca';
    const html = render(key).split('<article>')[1].split('</article>')[0];
    const warning = html.indexOf('112');
    const jump = html.indexOf('href="#lleida"');
    assert.ok(warning > 0 && warning < jump && jump < html.indexOf('class="guide-toc"'));
    assert.ok(jump < html.indexOf('class="guide-figure"'));
    assert.ok(html.includes('<section id="lleida"'));
    assert.ok(html.split('<section id="lleida"')[1].split('</section>')[0].includes('href="tel:+34973268826"'));
    assert.ok(!render(stainsKey).includes('class="guide-urgent"'));
  });
}

test('both homepages link directly to the two clinics in the current language', () => {
  for (const prefix of ['', 'es/']) {
    const hero = source(prefix + 'index.html').match(/<p class="hero__subtitle reveal">(.*?)<\/p>/)[1];
    const links = [...hero.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map(([, href, city]) =>
      [city, new URL(href, origin + prefix).href]);
    assert.deepEqual(links, [['Lleida', origin + prefix + 'clinica-dental-lleida.html'],
      ['Tremp', origin + prefix + 'dentista-tremp.html']]);
  }
});

test('estudidentaltremp.com opens the clinic directly while preserving language and contact links', () => {
  for (const host of ['estudidentaltremp.com', 'www.estudidentaltremp.com']) {
    const rules = redirects.filter(rule => rule.has?.some(h => h.type === 'host' && h.value === host));
    for (const url of ['/', '/index.html', '/es', '/es/', '/es/index.html', '/contacte', '/es/contacte']) {
      const es = url.startsWith('/es');
      const rule = rules.find(r => r.source === url || r.source === '/(.*)' || (es && r.source === '/es/(.*)'));
      const destination = url.endsWith('/contacte')
        ? es ? 'es/sedes.html#contacto-tremp' : 'seus.html#contacte-tremp'
        : (es ? 'es/' : '') + 'dentista-tremp.html';
      assert.equal(rule.destination, origin + destination, host + url);
      assert.equal(rule.permanent, true);
    }
  }
});

test('the direct clinic redirect does not change the separate dentaltremp domains', () => {
  for (const host of ['dentaltremp.com', 'www.dentaltremp.com', 'dentaltremp.cat', 'www.dentaltremp.cat']) {
    const rules = redirects.filter(rule => rule.has?.some(h => h.type === 'host' && h.value === host));
    const home = rules.find(r => ['/', '/(.*)'].includes(r.source));
    const spanish = rules.find(r => ['/es/', '/es/(.*)', '/(.*)'].includes(r.source));
    assert.equal(home.destination, origin, host);
    assert.equal(spanish.destination, origin + 'es/', host);
  }
});
