const { whiteningPage, paths } = require('./whitening');

const carnet = 'https://www.carnetjove.cat/ca/cjm/1579/descomptes/cj-clinica-dental-carrera-lleida';

function stamp(page) {
  page.dateModified = '2026-12-31';
  page.updatedLabel = page.lang === 'es' ? '31 de diciembre de 2026' : '31 de desembre de 2026';
}

// An illustrative plan for one missing tooth, not a quotation or tariff.
function implantBudget(es) {
  return es ? {
    caption: 'Ejemplo de presupuesto para reponer un diente con una corona sobre implante',
    columns: ['Partida', 'Qué puede incluir', 'Qué conviene confirmar'],
    rows: [
      ['Estudio', 'Exploración y pruebas de imagen indicadas.', '¿Las pruebas ya realizadas sirven para planificar el caso?'],
      ['Cirugía', 'Colocación del implante en el hueso.', '¿Incluye el implante y la intervención? ¿Hace falta algún procedimiento previo?'],
      ['Provisional', 'Una solución temporal si está indicada durante la cicatrización.', '¿Se necesita en mi caso y figura en el total?'],
      ['Diente definitivo', 'Pilar de conexión y corona que se ve al sonreír.', '¿Aparecen ambos componentes y se indica el material de la corona?'],
      ['Seguimiento', 'Controles de la cicatrización y ajuste de la mordida.', '¿Qué revisiones están incluidas y cuándo empieza el mantenimiento aparte?']
    ]
  } : {
    caption: 'Exemple de pressupost per reposar una dent amb una corona sobre implant',
    columns: ['Partida', 'Què pot incloure', 'Què convé confirmar'],
    rows: [
      ['Estudi', 'Exploració i proves d’imatge indicades.', 'Les proves que ja tinc serveixen per planificar el cas?'],
      ['Cirurgia', 'Col·locació de l’implant a l’os.', 'Inclou l’implant i la intervenció? Em cal algun procediment previ?'],
      ['Provisional', 'Una solució temporal si està indicada durant la cicatrització.', 'Em cal en el meu cas i figura en el total?'],
      ['Dent definitiva', 'Pilar de connexió i corona que es veu en somriure.', 'Hi consten tots dos components i s’indica el material de la corona?'],
      ['Seguiment', 'Controls de la cicatrització i ajust de la mossegada.', 'Quines revisions s’hi inclouen i quan es comença a pagar el manteniment a part?']
    ]
  };
}

function applyTreatments(pages) {
  for (const lang of ['ca', 'es']) {
    const es = lang === 'es';
    const aesthetics = pages[lang + '-aesthetic'];
    const whitening = pages[lang + '-whitening'] = whiteningPage(aesthetics);
    const lleida = pages[lang + '-lleida'];
    const implants = pages[lang + '-implants'];
    const perio = pages[lang + '-perio'];
    const visit = es ? '/es/guias/primera-visita-dentista-lleida.html' : '/guies/primera-visita-dentista-lleida.html';
    const whiteningId = es ? 'blanqueamiento' : 'blanquejament';
    const veneerId = es ? 'carillas' : 'carilles';
    [whitening, aesthetics, lleida, implants, perio].forEach(stamp);

    // Keep established fragment URLs working and reserve the parent for
    // comparison of techniques. Link to the local consultation from each entry.
    const options = aesthetics.sections.find(s => s.id === whiteningId);
    options.paragraphs.push(es
      ? 'Para comparar las sesiones en clínica con las férulas en casa, consulta <a href="/' + whitening.path + '">cómo planificamos el blanqueamiento dental en Lleida</a>.'
      : 'Per comparar les sessions a la clínica amb les fèrules a casa, consulta <a href="/' + whitening.path + '">com planifiquem el blanquejament dental a Lleida</a>.');
    const veneers = aesthetics.sections.find(s => s.id === veneerId);
    veneers.paragraphs.push(es
      ? 'Si solo quieres corregir el borde de un incisivo, pregunta qué parte del diente habría que preparar con cada opción. En la guía sobre <a href="/es/guias/carillas-composite-porcelana.html">carillas de composite y porcelana</a> explicamos qué cambios se pueden probar y cómo se mantienen.'
      : 'Si només vols corregir la vora d’una incisiva, pregunta quina part de la dent caldria preparar amb cada opció. A la guia de <a href="/guies/facetes-composite-porcellana.html">facetes de composite i porcellana</a> expliquem quins canvis es poden provar i com es mantenen.');

    const treatments = lleida.sections.find(s => s.id === (es ? 'tratamientos' : 'tractaments'));
    const block = treatments.blocks.find(b => b.href === '/' + aesthetics.path + '#' + whiteningId);
    block.href = '/' + whitening.path;
    block.text = es
      ? 'Comparamos el tratamiento en clínica y con férulas en casa según el color de los dientes y las restauraciones.'
      : 'Comparem el tractament a la clínica i amb fèrules a casa segons el color de les dents i les restauracions.';
    const veneerBlock = treatments.blocks.find(b => b.href === '/' + aesthetics.path + '#' + veneerId);
    veneerBlock.title = es ? 'Carillas dentales y composite' : 'Facetes dentals i composite';
    // The cards already link to every service. Avoid reciting the same list.
    treatments.paragraphs = [treatments.paragraphs[0], es
      ? 'Si tienes dudas sobre la forma o el color de los dientes, puedes <a href="/es/estetica-dental.html">comparar las opciones de estética dental</a> antes de pedir hora.'
      : 'Si tens dubtes sobre la forma o el color de les dents, pots <a href="/estetica-dental.html">comparar les opcions d’estètica dental</a> abans de demanar hora.'];

    const budget = implants.sections.find(s => s.id === (es ? 'presupuesto-implantes' : 'pressupost-implants'));
    budget.paragraphs[0] = es
      ? 'Para comparar dos propuestas, comprueba si el importe llega hasta el diente definitivo. Si uno de los presupuestos termina en la cirugía y el otro incluye también la corona, los totales cubren fases distintas.'
      : 'Per comparar dues propostes, comprova si l’import arriba fins a la dent definitiva. Si un pressupost acaba amb la cirurgia i l’altre inclou també la corona, els totals cobreixen fases diferents.';
    budget.comparison = implantBudget(es);
    delete budget.items;
    const hygiene = perio.sections.find(s => s.id === (es ? 'limpieza-dental' : 'neteja-dental'));
    hygiene.paragraphs.push(es
      ? 'Si tienes el <a href="' + carnet + '">Carnet Jove</a>, consulta las condiciones para la primera visita y una limpieza anual gratuitas en Lleida. Presenta el carnet en recepción. Puedes ver <a href="' + visit + '#precio">cómo se confirma el precio de la visita</a> antes de reservar.'
      : 'Si tens el <a href="' + carnet + '">Carnet Jove</a>, consulta les condicions per a la primera visita i una neteja anual gratuïtes a Lleida. Presenta el carnet a recepció. Pots veure <a href="' + visit + '#preu">com es confirma el preu de la visita</a> abans de reservar.');
  }
}

function linkGuides(guides) {
  for (const lang of ['ca', 'es']) {
    const es = lang === 'es';
    const stains = guides[es ? 'manchas-dientes' : 'taques-dents'];
    stains.relatedService.href = '/' + paths[lang];
    const implant = guides[es ? 'implante-o-puente' : 'implant-o-pont'];
    const prosthesis = guides[es ? 'protesis-fija-removible-es' : 'protesi-fixa-removible-ca'];
    const budget = es ? '/es/implantes-dentales.html#presupuesto-implantes' : '/implants-dentals.html#pressupost-implants';
    const addBudgetLink = (guide, id, copy) => {
      const section = guide.sections.find(s => s.id === id);
      if (!section.paragraphs.some(text => text.includes(budget))) section.paragraphs.push(copy);
    };
    addBudgetLink(implant, es ? 'un-diente-presupuesto' : 'una-dent-pressupost', es
      ? 'Consulta el <a href="' + budget + '">ejemplo de presupuesto de un implante para un diente</a> y comprueba dónde figuran el pilar y la corona.'
      : 'Consulta l’<a href="' + budget + '">exemple de pressupost d’un implant per a una dent</a> i comprova on consten el pilar i la corona.');
    addBudgetLink(prosthesis, es ? 'soportes' : 'suports', es
      ? 'Si te proponen una corona sobre implante, este <a href="' + budget + '">desglose de la cirugía y la prótesis</a> te ayuda a distinguir el soporte de la parte visible.'
      : 'Si et proposen una corona sobre implant, aquest <a href="' + budget + '">desglossament de la cirurgia i la pròtesi</a> t’ajuda a distingir el suport de la part visible.');
  }
}

module.exports = { applyTreatments, linkGuides };
