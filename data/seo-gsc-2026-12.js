// 28 Dec 2026: Search Console, 28 days to 27 Dec. For "<treatment> lleida" the map
// listing (Lleida landing) ranks 2–3, but the service pages rank 20–48. Titles and
// H1 for implants and orthodontics already lead with Lleida (15 Nov). This pass:
// - aesthetics leads with Lleida (blanqueamiento dental lleida 101 impr., pos. 15;
//   carillas dentales lleida 90 impr., pos. 24) and shows the Lleida clinic details;
// - periodontics names "neteja/limpieza dental" (neteja dental lleida, pos. 9–14);
// - guides and the Lleida landing link to service pages with "<treatment> a Lleida"
//   anchors instead of generic ones;
// - two guide titles are shortened so they are not cut in results.
// Only facts already published on the site are used. No prices, outcomes or claims.
const UPDATED = { dateModified: '2026-12-28', ca: '28 de desembre de 2026', es: '28 de diciembre de 2026' };

function stamp(item, es) {
  item.dateModified = UPDATED.dateModified;
  item.updatedLabel = es ? UPDATED.es : UPDATED.ca;
}

function applyGscDecember(pages) {
  for (const lang of ['ca', 'es']) {
    const es = lang === 'es';
    const guidePrefix = es ? '/es/guias/' : '/guies/';

    const aesthetic = pages[`${lang}-aesthetic`];
    aesthetic.primaryClinic = 'lleida';
    aesthetic.title = es ? 'Blanqueamiento dental y carillas en Lleida | Estudi Dental Carrera' : 'Blanquejament dental i facetes a Lleida | Estudi Dental Carrera';
    aesthetic.h1 = es ? 'Blanqueamiento dental y carillas en Lleida' : 'Blanquejament dental i facetes a Lleida';
    aesthetic.description = es
      ? 'Blanqueamiento dental y carillas en Lleida con la Dra. Isabel Sierra: valoramos color, encías y mordida antes de proponer cambios. También en Tremp.'
      : 'Blanquejament dental i facetes a Lleida amb la Dra. Isabel Sierra: valorem color, genives i mossegada abans de proposar canvis. També a Tremp.';
    const veneers = aesthetic.sections.find(section => section.id === (es ? 'carillas' : 'carilles'));
    if (veneers) veneers.title = es ? 'Carillas dentales en Lleida: composite y cerámica' : 'Facetes dentals a Lleida: composite i ceràmica';
    const whitening = aesthetic.sections.find(section => section.id === (es ? 'blanqueamiento' : 'blanquejament'));
    const visitHref = `${guidePrefix}primera-visita-dentista-lleida.html`;
    if (whitening && !whitening.paragraphs.some(text => text.includes(visitHref))) {
      whitening.paragraphs.push(es
        ? `Antes de decidir, puedes leer <a href="${guidePrefix}manchas-dientes.html">si una mancha necesita limpieza o blanqueamiento</a> y <a href="${visitHref}">cómo es la primera visita en Lleida</a>.`
        : `Abans de decidir, pots llegir <a href="${guidePrefix}taques-dents.html">si una taca necessita neteja o blanquejament</a> i <a href="${visitHref}">com és la primera visita a Lleida</a>.`);
    }
    if (!aesthetic.faqs.some(faq => /Lleida/.test(faq.q))) {
      aesthetic.faqs.push(es
        ? { q: '¿Dónde puedo pedir una valoración de blanqueamiento o carillas en Lleida?', a: 'En Estudi Dental Carrera, en carrer Major, 74-76, 3.º 3.ª, de Lleida. Puedes llamar al 973 26 88 26, escribir por WhatsApp o enviar el formulario. La cita queda confirmada cuando recepción concreta el día y la hora.' }
        : { q: 'On puc demanar una valoració de blanquejament o facetes a Lleida?', a: 'A Estudi Dental Carrera, al carrer Major, 74-76, 3r 3a, de Lleida. Pots trucar al 973 26 88 26, escriure per WhatsApp o enviar el formulari. La cita queda confirmada quan recepció concreta el dia i l’hora.' });
    }
    stamp(aesthetic, es);

    const perio = pages[`${lang}-perio`];
    perio.title = es ? 'Periodoncia, endodoncia y limpieza dental en Lleida | Carrera' : 'Periodòncia, endodòncia i neteja dental a Lleida | Carrera';
    stamp(perio, es);

    // Lleida landing: name every treatment page with its "<treatment> a Lleida" anchor.
    const local = pages[`${lang}-lleida`];
    const prefix = es ? '/es/' : '/';
    const oldLink = es ? 'los <a href="/es/implantes-dentales.html">implantes y sus alternativas</a>' : 'els <a href="/implants-dentals.html">implants i les seves alternatives</a>';
    const newLink = es
      ? 'los <a href="/es/implantes-dentales.html">implantes dentales en Lleida</a>, el <a href="/es/estetica-dental.html">blanqueamiento dental y las carillas en Lleida</a>, la <a href="/es/periodoncia-endodoncia.html">periodoncia y la endodoncia en Lleida</a>'
      : 'els <a href="/implants-dentals.html">implants dentals a Lleida</a>, el <a href="/estetica-dental.html">blanquejament dental i les facetes a Lleida</a>, la <a href="/periodoncia-endodoncia.html">periodòncia i l’endodòncia a Lleida</a>';
    for (const section of local.sections) {
      section.paragraphs = section.paragraphs.map(text => text.replace(oldLink, newLink));
    }
    if (!local.sections.some(section => section.paragraphs.some(text => text.includes(`${prefix}estetica-dental.html`)))) {
      throw new Error('Lleida landing: aesthetics link not placed');
    }
  }
  return pages;
}

// Service-link label shown twice in every guide (sidebar and "next step").
function serviceLabel(href, es) {
  const [target, anchor] = href.split('#');
  if (/implant/.test(target)) return es ? 'Implantes dentales en Lleida' : 'Implants dentals a Lleida';
  if (/ortodoncia/.test(target)) return es ? 'Ortodoncia en Lleida' : 'Ortodòncia a Lleida';
  if (/estetica-dental/.test(target)) {
    if (/blanque/.test(anchor || '')) return es ? 'Blanqueamiento dental en Lleida' : 'Blanquejament dental a Lleida';
    if (/carill/.test(anchor || '')) return es ? 'Carillas dentales en Lleida' : 'Facetes dentals a Lleida';
    return es ? 'Blanqueamiento y carillas en Lleida' : 'Blanquejament i facetes a Lleida';
  }
  if (/periodoncia-endodoncia/.test(target)) {
    if (anchor === 'endodoncia') return es ? 'Endodoncia en Lleida' : 'Endodòncia a Lleida';
    if (anchor === 'periodoncia') return es ? 'Periodoncia en Lleida' : 'Periodòncia a Lleida';
    if (/neteja|limpieza/.test(anchor || '')) return es ? 'Limpieza dental en Lleida' : 'Neteja dental a Lleida';
    return es ? 'Periodoncia y endodoncia en Lleida' : 'Periodòncia i endodòncia a Lleida';
  }
  return null;
}

function applyGuideAnchors(guides) {
  for (const guide of Object.values(guides)) {
    if (!guide.relatedService) continue;
    const label = serviceLabel(guide.relatedService.href, guide.lang === 'es');
    if (label) guide.relatedService.label = label;
  }

  // Titles cut in results (83–87 and 73–74 characters). H1 stays as it is.
  const titles = {
    'primera-visita-dentista-lleida-ca': 'Primera visita al dentista a Lleida: què inclou | Carrera',
    'primera-visita-dentista-lleida-es': 'Primera visita al dentista en Lleida: qué incluye | Carrera',
    'triar-dentista-lleida-ca': 'Com triar el millor dentista a Lleida: què valorar | Carrera',
    'elegir-dentista-lleida-es': 'Cómo elegir el mejor dentista en Lleida: qué valorar | Carrera',
  };
  for (const [key, title] of Object.entries(titles)) {
    if (guides[key]) guides[key].title = title;
  }
  const descriptions = {
    'primera-visita-dentista-lleida-ca': 'Primera visita al dentista a Lleida: dura una hora aproximadament, revisem el problema i et fem una proposta. És de pagament i t’indiquem l’import abans.',
    'primera-visita-dentista-lleida-es': 'Primera visita al dentista en Lleida: dura una hora aproximadamente, revisamos el problema y te hacemos una propuesta. Es de pago y te indicamos el importe antes.',
  };
  for (const [key, description] of Object.entries(descriptions)) {
    if (guides[key]) guides[key].description = description;
  }
  return guides;
}

module.exports = { applyGscDecember, applyGuideAnchors };
