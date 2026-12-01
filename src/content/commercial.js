// Commercial articles ("Del inmueble a la inversión" package): the real-estate activity itself, at
// /es/inversion-inmobiliaria/<slug>. Spanish only, verbatim from the team-approved text (no Tontin event yet).
// Same publication gate as the guides: `legal: 'pending'` = noindex, out of the sitemap, 404 in production.
// Links to other pages use the guide number (n) or the article id ('C01', 'C02'), shown only while live.

const LINKS = [
  { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
  { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
];

export const COMMERCIAL_ARTICLES = [
  {
    id: 'C01',
    slug: 'oportunidades-inmobiliarias-portugal',
    event: null,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'El arte de identificar oportunidades inmobiliarias',
      description: 'Descubre dónde comienza una oportunidad inmobiliaria en Portugal y cómo Purple Balcony transforma inmuebles con potencial en proyectos de inversión.',
      h1: 'Las grandes oportunidades empiezan antes de la reforma',
      intro: [
        'Una vivienda antigua, una distribución que admite mejoras o un inmueble situado en un barrio con atractivo residencial. Donde otros ven una propiedad que necesita reformas, existe la posibilidad de desarrollar un nuevo proyecto inmobiliario.',
        'En Purple Balcony somos promotores inmobiliarios. Nuestra actividad comienza con la adquisición de inmuebles que posteriormente rehabilitamos y comercializamos en el mercado portugués.',
      ],
      sections: [
        {
          h: 'El valor de conocer el territorio',
          p: [
            'La ubicación es uno de los elementos fundamentales de una operación inmobiliaria. Los servicios, las comunicaciones, el entorno urbano y las características del mercado residencial influyen en el potencial de una vivienda.',
            'Desde el Barreiro, desarrollamos nuestra actividad inmobiliaria desde 2019, en un territorio conectado con Lisboa y con identidad residencial propia.',
            'Conocer el entorno permite comprender mejor las posibilidades de transformación y comercialización de cada inmueble.',
          ],
          // The Barreiro aerial already used on www and the blog home (Alburrica windmills); pending Pedro's OK.
          figure: {
            src: '/assets/p1.webp',
            width: 1280,
            height: 720,
            alt: 'Vista aérea de los molinos de Alburrica, en Barreiro, junto al estuario del Tajo.',
            caption: 'Barreiro, en la orilla sur del Tajo.',
          },
        },
        {
          h: 'Mirar más allá de lo que existe',
          p: [
            'Una vivienda no tiene por qué conservar para siempre su aspecto original.',
            'Una distribución más funcional, una mejor iluminación o una actualización de sus instalaciones pueden cambiar considerablemente la experiencia de quienes la habitan.',
            'El interés económico de una rehabilitación reside en la relación entre el precio de adquisición, el coste de transformación y el valor que el mercado puede reconocer al inmueble terminado.',
          ],
          guideCta: { n: 'C02', label: 'El potencial de transformar una vivienda' },
          // General concepts of the model, not a proprietary assessment protocol.
          cycle: {
            title: 'Mucho antes de convertirse en una inversión',
            stages: [
              ['Ubicación', 'Comprender el entorno y las características del mercado residencial.'],
              ['Potencial de transformación', 'Identificar las posibilidades de mejorar una vivienda.'],
              ['Actividad inmobiliaria', 'Relacionar adquisición, rehabilitación y comercialización.'],
            ],
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubre nuestras oportunidades inmobiliarias' },
          },
        },
        {
          h: 'Participar desde el comienzo',
          p: [
            'En Purple Balcony participamos con capital propio en los proyectos que desarrollamos y ofrecemos a los inversores la posibilidad de incorporarse mediante un contrato de asociación en participación.',
            'Cada oportunidad tiene sus propias características económicas, duración prevista y condiciones de participación.',
            'La mayoría de nuestros proyectos permite participar desde 1.000 €.',
          ],
          guideCta: { n: 8, label: 'Conoce cómo participar en nuestros proyectos' },
        },
      ],
      faqs: [],
      closing: {
        h: 'Descubre dónde empieza tu próxima inversión',
        p: 'Explora nuestras oportunidades inmobiliarias y conoce los inmuebles que forman parte de nuestra actividad en Portugal.',
        links: [{ href: 'https://www.purplebalcony.com/investors', label: 'Descubrir nuestros proyectos inmobiliarios' }, ...LINKS],
        guideLinks: [
          { n: 18, label: 'Del precio de compra al valor de venta' },
          { n: 13, label: 'Cómo gestionamos cada proyecto inmobiliario' },
          { n: 20, label: 'Nuevas oportunidades inmobiliarias para tu empresa' },
        ],
        note: 'La inversión está sujeta a las condiciones de cada proyecto. El capital y los resultados no están garantizados.',
      },
      sources: [],
    },
  },
  {
    id: 'C02',
    slug: 'inversion-rehabilitacion-inmobiliaria',
    event: null,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Una nueva vida para los inmuebles',
      description: 'Descubre cómo Purple Balcony transforma viviendas en Portugal mediante proyectos de rehabilitación inmobiliaria y cómo puedes participar en estas operaciones.',
      h1: 'De una vivienda antigua a un nuevo comienzo',
      intro: [
        'Transformar un inmueble es mucho más que renovar sus paredes. Es replantear sus espacios, recuperar sus posibilidades y adaptarlo a las necesidades de quienes buscan una vivienda.',
        'En Purple Balcony desarrollamos proyectos inmobiliarios que recorren todo ese proceso: desde la adquisición hasta la rehabilitación y posterior venta.',
        'Una actividad inmobiliaria real en la que también puedes participar.',
      ],
      // Until Pedro sends real before/after photos of the same property: the AI pair of guide 11, labelled as such.
      showcase: {
        title: 'Una nueva vida para cada espacio',
        images: [
          { src: '/assets/guias/apartamento-portugues-antes-rehabilitacion-ilustracion.webp', alt: 'Representación ilustrativa del interior de un apartamento portugués antes de una rehabilitación.', caption: 'Antes · Un espacio por transformar' },
          { src: '/assets/guias/apartamento-portugues-despues-rehabilitacion-ilustracion.webp', alt: 'Representación ilustrativa del mismo apartamento después de la rehabilitación.', caption: 'Después · Una nueva forma de habitarlo' },
        ],
        imageNote: 'Solo representación visual.',
        disclaimer: 'Secuencia generada mediante inteligencia artificial para ilustrar el concepto de rehabilitación inmobiliaria. No documenta una obra real de Purple Balcony.',
        cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubre nuestros proyectos' },
      },
      sections: [
        {
          h: 'Una nueva manera de habitar el mismo espacio',
          p: [
            'La rehabilitación permite reconsiderar la funcionalidad de una vivienda.',
            'Una cocina integrada, espacios mejor aprovechados, acabados contemporáneos o instalaciones renovadas son ejemplos de cómo una intervención puede cambiar la percepción y el uso de un inmueble.',
            'Cada propiedad presenta posibilidades diferentes. El objetivo es desarrollar una vivienda que encuentre su lugar en el mercado residencial.',
          ],
        },
        {
          h: 'La transformación como actividad económica',
          p: [
            'El valor de una rehabilitación no se limita a su resultado estético.',
            'El coste de adquisición, la inversión necesaria para ejecutar las obras y el precio de comercialización forman parte de una misma operación económica.',
            'La actividad de la promotora consiste en gestionar ese recorrido, desde las primeras decisiones hasta la venta del inmueble.',
            'El resultado dependerá de los costes efectivos, la ejecución del proyecto y las condiciones del mercado.',
          ],
          guideCta: { n: 18, label: 'Cómo se determina el resultado de un proyecto' },
        },
        {
          h: 'Una inversión que toma forma',
          p: [
            'Como asociado, puedes participar económicamente en los proyectos desarrollados por Purple Balcony sin asumir personalmente la gestión de la rehabilitación.',
            'Durante las obras, nuestros informes mensuales permiten conocer cómo evoluciona cada proyecto, qué trabajos se desarrollan y cuáles son los próximos pasos.',
            'Nosotros gestionamos la actividad inmobiliaria y participamos también con capital propio.',
          ],
          guideCta: { n: 7, label: 'Descubre cómo seguimos la evolución de cada proyecto' },
        },
      ],
      faqs: [],
      closing: {
        h: 'Descubre el potencial de la transformación',
        p: 'Cada inmueble tiene una historia y nuevas posibilidades.',
        p2: 'Conoce los proyectos de Purple Balcony y descubre cómo participar en nuestra actividad inmobiliaria en Portugal.',
        links: [{ href: 'https://www.purplebalcony.com/investors', label: 'Explorar las oportunidades de inversión' }, ...LINKS],
        guideLinks: [
          { n: 'C01', label: 'Cómo identificamos oportunidades inmobiliarias' },
          { n: 8, label: 'Participar en una operación inmobiliaria' },
          { n: 13, label: 'Cómo gestionamos cada proyecto inmobiliario' },
        ],
        note: 'La evolución de cada proyecto y su resultado económico dependen de las condiciones de la operación. El capital invertido no está garantizado.',
      },
      sources: [],
    },
  },
];

// Each language has its own folder; Spanish keeps its slug at the top level, Portuguese in `article.pt.slug`.
export const COMMERCIAL_FOLDER = { es: '/inversion-inmobiliaria', pt: '/investimento-imobiliario' };
const slugOf = (article, locale) => (locale === 'es' ? article.slug : article[locale]?.slug);
export const commercialPath = (article, locale = 'es') => `${COMMERCIAL_FOLDER[locale]}/${slugOf(article, locale)}`;
export const findCommercial = (slug, locale = 'es') => COMMERCIAL_ARTICLES.find((a) => slugOf(a, locale) === slug);
