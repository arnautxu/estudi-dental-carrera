// Service information already offered on /serveis.html and /es/servicios.html.
// Reuse the aesthetics team's public profile and clinic details. The choice
// between an in-office treatment and trays, cost and timing depend on the visit.
const paths = {
  ca: 'blanquejament-dental-lleida.html',
  es: 'es/blanqueamiento-dental-lleida.html'
};

const ca = {
  h1: 'Blanquejament dental a Lleida',
  description: 'Neteja o blanquejament? A Lleida valorem les taques i la sensibilitat. Compara el tractament a la clínica i amb fèrules a casa i què inclou el pressupost.',
  eyebrow: 'Estètica dental · Lleida',
  lead: 'Si vols aclarir el somriure, primer cal saber què li dona color. A la consulta del carrer Major distingim les taques superficials del to natural de les dents.',
  serviceType: 'Valoració i blanquejament dental professional',
  imageAlt: 'Material preparat per a la visita al gabinet dental de Lleida',
  introKicker: 'Abans de començar',
  introTitle: 'Em convé una neteja o un blanquejament?',
  intro: [
    'Si el que et molesta són taques superficials de cafè o te, una <a href="/periodoncia-endodoncia.html#neteja-dental">neteja dental</a> pot ser suficient. Si després de la higiene et continua preocupant el to de les dents naturals, podem valorar un blanquejament.',
    'Si només ha canviat de color una dent, explica’ns quan ho vas notar i si hi has rebut algun cop. Abans de tractar tot el somriure, convé aclarir què passa en aquella peça.'
  ],
  sectionNavLabel: 'El blanquejament pas a pas',
  trust: [
    { title: 'Color de partida', text: 'Quines dents vols aclarir i per què?' },
    { title: 'Restauracions', text: 'Quines peces conservaran el to actual?' },
    { title: 'Seguiment', text: 'Com comprovarem el canvi i les molèsties?' }
  ],
  aside: 'Quan demanis hora, indica si ja has provat algun blanquejament. Si tens les fèrules d’un tractament anterior, porta-les a la consulta.',
  sections: [
    {
      id: 'valoracio', jumpLabel: 'Primera visita', title: 'Què revisem abans de triar el tractament?',
      paragraphs: [
        'A la <a href="/guies/primera-visita-dentista-lleida.html">primera visita a Lleida</a> mirem les dents i les genives. Si tens càries, molèsties amb el fred o genives irritades, valorem què cal resoldre abans de començar.',
        'Imagina que tens una corona en una incisiva. Les dents naturals del costat es poden aclarir, però la corona conservarà el color. També passa amb els empastaments i les facetes. T’ensenyem on es podria notar la diferència perquè decideixis si el canvi et compensa.'
      ]
    },
    {
      id: 'opcions', jumpLabel: 'Clínica o fèrules', title: 'A la clínica o amb fèrules a casa?',
      paragraphs: ['T’expliquem quina opció s’adapta al que hem vist a la boca i com encaixaria en el teu dia a dia.'],
      blocks: [
        { title: 'A la clínica', text: 'L’equip protegeix les genives i aplica el producte a les dents. Durant la sessió pots avisar de seguida si alguna zona et molesta.' },
        { title: 'A casa, amb supervisió', text: 'Amb unes fèrules fetes a mida, t’expliquem com posar-hi el producte, quant de temps dur-les i quan tornar per comprovar l’evolució.' }
      ]
    },
    {
      id: 'pressupost', jumpLabel: 'Preu i pressupost', title: 'Quant costa un blanquejament dental a Lleida?',
      paragraphs: [
        'El preu depèn del sistema indicat i del seguiment previst. Recepció et pot confirmar l’import de la primera visita abans de reservar. Després de l’exploració podràs comparar les opcions amb el pressupost al davant.'
      ],
      items: [
        'Quantes sessions a la clínica es preveuen?',
        'Si faig el tractament a casa, s’hi inclouen les fèrules i el producte?',
        'Quins controls entren en el preu? Si cal una higiene prèvia, es pressuposta a part?'
      ],
      ctaText: 'Vols saber quina opció et convé i què inclouria en el teu cas?'
    },
    {
      id: 'sensibilitat', jumpLabel: 'Sensibilitat i controls', title: 'Què faig si noto sensibilitat?',
      paragraphs: [
        'Pots notar sensibilitat temporal al fred o irritació de les genives. Si et molesta, contacta amb la clínica perquè puguem revisar la pauta i l’ajust de les fèrules. No augmentis la quantitat de producte ni el temps d’aplicació pel teu compte.',
        'A la revisió comparem el color amb el punt de partida i comentem com t’hi has trobat. L’efecte varia i pot disminuir amb el temps. Abans de repetir el tractament, convé valorar de nou les dents i les genives.'
      ]
    }
  ],
  faqs: [
    { q: 'Puc saber quants tons s’aclariran les dents?', a: 'Podem comparar el color inicial i parlar del canvi que busques. La resposta varia entre dents i no es pot garantir un to final concret.' },
    { q: 'Em puc fer un blanquejament si porto facetes?', a: 'El producte no aclareix les facetes. Revisem quines dents són naturals i si el tractament podria fer més visible una diferència de color.' },
    { q: 'I si tinc una data concreta al calendari?', a: 'Comenta-la quan demanis hora. La revisió inicial, la tècnica i els controls condicionen el calendari. Abans de començar t’explicarem si hi ha prou marge.' }
  ],
  related: [
    { href: '/guies/taques-dents.html', type: 'Guia', label: 'Per què tinc taques a les dents?' },
    { href: '/guies/sensibilitat-dental-fred.html', type: 'Guia', label: 'Quan el fred molesta' },
    { href: '/estetica-dental.html', type: 'Tractaments', label: 'Comparar blanquejament, facetes i composite' }
  ],
  ctaTitle: 'Què t’agradaria canviar del teu somriure?',
  ctaText: 'A la clínica de Lleida podem mirar plegats el color de les dents i explicar-te les opcions. Recepció et confirmarà el dia i l’hora.'
};

const es = {
  h1: 'Blanqueamiento dental en Lleida',
  description: '¿Limpieza o blanqueamiento? En Lleida valoramos las manchas y la sensibilidad. Compara el tratamiento en clínica y con férulas en casa y qué incluye el precio.',
  eyebrow: 'Estética dental · Lleida',
  lead: 'Para aclarar la sonrisa, primero hay que saber de dónde viene el color. En la consulta de la calle Major distinguimos las manchas superficiales del tono natural de los dientes.',
  serviceType: 'Valoración y blanqueamiento dental profesional',
  imageAlt: 'Material preparado para la visita en el gabinete dental de Lleida',
  introKicker: 'Antes de empezar',
  introTitle: '¿Me conviene una limpieza o un blanqueamiento?',
  intro: [
    'Si lo que te molesta son manchas superficiales de café o té, una <a href="/es/periodoncia-endodoncia.html#limpieza-dental">limpieza dental</a> puede ser suficiente. Si después de la higiene te sigue preocupando el tono de los dientes naturales, podemos valorar un blanqueamiento.',
    'Si solo ha cambiado de color un diente, cuéntanos cuándo lo notaste y si has recibido algún golpe en esa zona. Antes de tratar toda la sonrisa, conviene aclarar qué pasa en esa pieza.'
  ],
  sectionNavLabel: 'El blanqueamiento paso a paso',
  trust: [
    { title: 'Color de partida', text: '¿Qué dientes te gustaría aclarar y por qué?' },
    { title: 'Restauraciones', text: '¿Qué piezas mantendrán su tono actual?' },
    { title: 'Seguimiento', text: '¿Cómo revisaremos el cambio y las molestias?' }
  ],
  aside: 'Cuando pidas cita, comenta si ya has probado algún blanqueamiento. Si tienes las férulas de un tratamiento anterior, tráelas a la consulta.',
  sections: [
    {
      id: 'valoracion', jumpLabel: 'Primera visita', title: '¿Qué revisamos antes de elegir el tratamiento?',
      paragraphs: [
        'En la <a href="/es/guias/primera-visita-dentista-lleida.html">primera visita en Lleida</a> examinamos los dientes y las encías. Si tienes caries, molestias con el frío o las encías irritadas, valoramos qué conviene resolver antes de empezar.',
        'Imagina que llevas una corona en un incisivo. Los dientes naturales de al lado pueden aclararse, pero la corona mantendrá su color. También ocurre con los empastes y las carillas. Te enseñamos dónde podría notarse la diferencia para que decidas si te compensa el cambio.'
      ]
    },
    {
      id: 'opciones', jumpLabel: 'Clínica o férulas', title: '¿En la clínica o con férulas en casa?',
      paragraphs: ['Te explicamos qué opción encaja con lo que hemos visto en la boca y cómo se adaptaría a tu día a día.'],
      blocks: [
        { title: 'En la clínica', text: 'El equipo protege las encías y aplica el producto en los dientes. Durante la sesión puedes avisar en el momento si alguna zona te molesta.' },
        { title: 'En casa, con supervisión', text: 'Con unas férulas hechas a medida, te explicamos cómo colocar el producto, cuánto tiempo llevarlas y cuándo volver para comprobar la evolución.' }
      ]
    },
    {
      id: 'presupuesto', jumpLabel: 'Precio y presupuesto', title: '¿Cuánto cuesta un blanqueamiento dental en Lleida?',
      paragraphs: [
        'El precio depende del sistema indicado y del seguimiento previsto. Recepción puede confirmarte el importe de la primera visita antes de reservar. Tras la exploración podrás comparar las opciones con el presupuesto delante.'
      ],
      items: [
        '¿Cuántas sesiones en la clínica se prevén?',
        'Si hago el tratamiento en casa, ¿están incluidos el producto y las férulas?',
        '¿Qué controles entran en el precio? Si necesito una limpieza previa, ¿se presupuesta aparte?'
      ],
      ctaText: '¿Quieres saber qué opción te conviene y qué incluiría en tu caso?'
    },
    {
      id: 'sensibilidad', jumpLabel: 'Sensibilidad y controles', title: '¿Qué hago si noto sensibilidad?',
      paragraphs: [
        'Puedes notar sensibilidad temporal al frío o irritación en las encías. Si tienes molestias, contacta con la clínica para que podamos revisar la pauta y el ajuste de las férulas. No aumentes la cantidad de producto ni el tiempo de aplicación por tu cuenta.',
        'En la revisión comparamos el color con el punto de partida y comentamos cómo te ha ido. El efecto varía y puede disminuir con el tiempo. Antes de repetir el tratamiento, conviene volver a valorar los dientes y las encías.'
      ]
    }
  ],
  faqs: [
    { q: '¿Puedo saber cuántos tonos se aclararán los dientes?', a: 'Podemos comparar el color inicial y hablar del cambio que buscas. Cada diente responde de una manera y no se puede garantizar un tono final concreto.' },
    { q: '¿Puedo hacerme un blanqueamiento si llevo carillas?', a: 'El producto no aclara las carillas. Revisamos qué dientes son naturales y si el tratamiento podría hacer más visible una diferencia de color.' },
    { q: '¿Y si tengo una fecha concreta en el calendario?', a: 'Coméntala al pedir cita. La revisión inicial, la técnica y los controles condicionan el calendario. Antes de empezar te explicaremos si hay margen suficiente.' }
  ],
  related: [
    { href: '/es/guias/manchas-dientes.html', type: 'Guía', label: '¿Por qué tengo manchas en los dientes?' },
    { href: '/es/guias/sensibilidad-dental-frio.html', type: 'Guía', label: 'Cuando el frío molesta' },
    { href: '/es/estetica-dental.html', type: 'Tratamientos', label: 'Comparar blanqueamiento, carillas y composite' }
  ],
  ctaTitle: '¿Qué te gustaría cambiar de tu sonrisa?',
  ctaText: 'En la clínica de Lleida podemos ver juntos el color de los dientes y explicarte las opciones. Recepción te confirmará el día y la hora.'
};

function whiteningPage(aesthetics) {
  const { lang, professional, editorial, sources } = aesthetics;
  const content = lang === 'es' ? es : ca;
  return {
    lang, type: 'service', primaryClinic: 'lleida', professional, editorial,
    sources: sources.filter(source => !source.href.endsWith('/veneers')),
    path: paths[lang], alternatePath: paths[lang === 'es' ? 'ca' : 'es'],
    title: content.h1 + ' | Estudi Dental Carrera',
    image: 'assets/img/editorial/taques-dents-lleida.webp', imageWidth: 1440, imageHeight: 1080,
    ...content
  };
}

module.exports = { whiteningPage, paths };
