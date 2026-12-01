// Commercial articles ("Del inmueble a la inversión" package): the real-estate activity itself, at
// /es/inversion-inmobiliaria/<slug>. Spanish only, verbatim from the team-approved text (no Tontin event yet).
// Same publication gate as the guides: `legal: 'pending'` = noindex, out of the sitemap, 404 in production.
// Links to other pages use the guide number (n) or the article id ('C01', 'C02'), shown only while live.

const LINKS = [
  { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
  { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
];
const PT_LINKS = [
  { href: 'https://www.purplebalcony.com/', label: 'Conhecer o nosso modelo imobiliário' },
  { href: 'https://blog.purplebalcony.com/', label: 'Explorar os guias de investimento' },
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
    // European Portuguese translation, same structure; pending the client's review like the Spanish text.
    pt: {
      slug: 'oportunidades-imobiliarias-portugal',
      title: 'A arte de identificar oportunidades imobiliárias',
      description: 'Descubra onde começa uma oportunidade imobiliária em Portugal e como a Purple Balcony transforma imóveis com potencial em projetos de investimento.',
      h1: 'As grandes oportunidades começam antes da obra',
      intro: [
        'Uma habitação antiga, uma distribuição que admite melhorias ou um imóvel num bairro com atratividade residencial. Onde outros veem uma propriedade que precisa de obras, existe a possibilidade de desenvolver um novo projeto imobiliário.',
        'Na Purple Balcony somos promotores imobiliários. A nossa atividade começa com a aquisição de imóveis que depois reabilitamos e comercializamos no mercado português.',
      ],
      sections: [
        {
          h: 'O valor de conhecer o território',
          p: [
            'A localização é um dos elementos fundamentais de uma operação imobiliária. Os serviços, as acessibilidades, o contexto urbano e as características do mercado residencial influenciam o potencial de uma habitação.',
            'A partir do Barreiro, desenvolvemos a nossa atividade imobiliária desde 2019, num território ligado a Lisboa e com identidade residencial própria.',
            'Conhecer o contexto permite compreender melhor as possibilidades de transformação e de comercialização de cada imóvel.',
          ],
          figure: {
            src: '/assets/p1.webp',
            width: 1280,
            height: 720,
            alt: 'Vista aérea dos moinhos de Alburrica, no Barreiro, junto ao estuário do Tejo.',
            caption: 'Barreiro, na margem sul do Tejo.',
          },
        },
        {
          h: 'Olhar para além do que existe',
          p: [
            'Uma habitação não tem de manter para sempre o seu aspeto original.',
            'Uma distribuição mais funcional, uma melhor iluminação ou a atualização das suas instalações podem mudar consideravelmente a experiência de quem nela vive.',
            'O interesse económico de uma reabilitação está na relação entre o preço de aquisição, o custo da transformação e o valor que o mercado pode reconhecer ao imóvel concluído.',
          ],
          guideCta: { n: 'C02', label: 'O potencial de transformar uma habitação' },
          cycle: {
            title: 'Muito antes de se tornar um investimento',
            stages: [
              ['Localização', 'Compreender o contexto e as características do mercado residencial.'],
              ['Potencial de transformação', 'Identificar as possibilidades de melhorar uma habitação.'],
              ['Atividade imobiliária', 'Ligar aquisição, reabilitação e comercialização.'],
            ],
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubra as nossas oportunidades imobiliárias' },
          },
        },
        {
          h: 'Participar desde o início',
          p: [
            'Na Purple Balcony participamos com capital próprio nos projetos que desenvolvemos e oferecemos aos investidores a possibilidade de entrarem através de um contrato de associação em participação.',
            'Cada oportunidade tem as suas próprias características económicas, duração prevista e condições de participação.',
            'A maioria dos nossos projetos permite participar a partir de 1 000 €.',
          ],
          guideCta: { n: 8, label: 'Saiba como participar nos nossos projetos' },
        },
      ],
      faqs: [],
      closing: {
        h: 'Descubra onde começa o seu próximo investimento',
        p: 'Explore as nossas oportunidades imobiliárias e conheça os imóveis que fazem parte da nossa atividade em Portugal.',
        links: [{ href: 'https://www.purplebalcony.com/investors', label: 'Descobrir os nossos projetos imobiliários' }, ...PT_LINKS],
        guideLinks: [
          { n: 18, label: 'Do preço de compra ao valor de venda' },
          { n: 13, label: 'Como gerimos cada projeto imobiliário' },
          { n: 20, label: 'Novas oportunidades imobiliárias para a sua empresa' },
        ],
        note: 'O investimento está sujeito às condições de cada projeto. O capital e os resultados não estão garantidos.',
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
    pt: {
      slug: 'investimento-reabilitacao-imobiliaria',
      title: 'Uma nova vida para os imóveis',
      description: 'Descubra como a Purple Balcony transforma habitações em Portugal através de projetos de reabilitação imobiliária e como pode participar nestas operações.',
      h1: 'De uma habitação antiga a um novo começo',
      intro: [
        'Transformar um imóvel é muito mais do que renovar as suas paredes. É repensar os seus espaços, recuperar as suas possibilidades e adaptá-lo às necessidades de quem procura casa.',
        'Na Purple Balcony desenvolvemos projetos imobiliários que percorrem todo esse processo: da aquisição à reabilitação e à venda.',
        'Uma atividade imobiliária real na qual também pode participar.',
      ],
      showcase: {
        title: 'Uma nova vida para cada espaço',
        images: [
          { src: '/assets/guias/apartamento-portugues-antes-rehabilitacion-ilustracion.webp', alt: 'Representação ilustrativa do interior de um apartamento português antes de uma reabilitação.', caption: 'Antes · Um espaço por transformar' },
          { src: '/assets/guias/apartamento-portugues-despues-rehabilitacion-ilustracion.webp', alt: 'Representação ilustrativa do mesmo apartamento depois da reabilitação.', caption: 'Depois · Uma nova forma de o habitar' },
        ],
        imageNote: 'Apenas representação visual.',
        disclaimer: 'Sequência gerada com inteligência artificial para ilustrar o conceito de reabilitação imobiliária. Não documenta uma obra real da Purple Balcony.',
        cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubra os nossos projetos' },
      },
      sections: [
        {
          h: 'Uma nova forma de habitar o mesmo espaço',
          p: [
            'A reabilitação permite repensar a funcionalidade de uma habitação.',
            'Uma cozinha integrada, espaços mais bem aproveitados, acabamentos contemporâneos ou instalações renovadas são exemplos de como uma intervenção pode mudar a perceção e o uso de um imóvel.',
            'Cada propriedade apresenta possibilidades diferentes. O objetivo é desenvolver uma habitação que encontre o seu lugar no mercado residencial.',
          ],
        },
        {
          h: 'A transformação como atividade económica',
          p: [
            'O valor de uma reabilitação não se limita ao seu resultado estético.',
            'O custo de aquisição, o investimento necessário para executar as obras e o preço de comercialização fazem parte de uma mesma operação económica.',
            'A atividade da promotora consiste em gerir esse percurso, desde as primeiras decisões até à venda do imóvel.',
            'O resultado dependerá dos custos efetivos, da execução do projeto e das condições do mercado.',
          ],
          guideCta: { n: 18, label: 'Como se determina o resultado de um projeto' },
        },
        {
          h: 'Um investimento que ganha forma',
          p: [
            'Como associado, pode participar economicamente nos projetos desenvolvidos pela Purple Balcony sem assumir pessoalmente a gestão da reabilitação.',
            'Durante as obras, os nossos relatórios mensais permitem conhecer a evolução de cada projeto, os trabalhos em curso e os próximos passos.',
            'Nós gerimos a atividade imobiliária e participamos também com capital próprio.',
          ],
          guideCta: { n: 7, label: 'Descubra como acompanhamos a evolução de cada projeto' },
        },
      ],
      faqs: [],
      closing: {
        h: 'Descubra o potencial da transformação',
        p: 'Cada imóvel tem uma história e novas possibilidades.',
        p2: 'Conheça os projetos da Purple Balcony e descubra como participar na nossa atividade imobiliária em Portugal.',
        links: [{ href: 'https://www.purplebalcony.com/investors', label: 'Explorar as oportunidades de investimento' }, ...PT_LINKS],
        guideLinks: [
          { n: 'C01', label: 'Como identificamos oportunidades imobiliárias' },
          { n: 8, label: 'Participar numa operação imobiliária' },
          { n: 13, label: 'Como gerimos cada projeto imobiliário' },
        ],
        note: 'A evolução de cada projeto e o seu resultado económico dependem das condições da operação. O capital investido não está garantido.',
      },
      sources: [],
    },
  },
];

// Each language has its own folder; Spanish keeps its slug at the top level, Portuguese in `article.pt.slug`.
export const COMMERCIAL_FOLDER = { es: '/inversion-inmobiliaria', pt: '/investimento-imobiliario', en: '/real-estate-investment' };
const slugOf = (article, locale) => (locale === 'es' ? article.slug : article[locale]?.slug);
export const commercialPath = (article, locale = 'es') => `${COMMERCIAL_FOLDER[locale]}/${slugOf(article, locale)}`;
export const findCommercial = (slug, locale = 'es') => COMMERCIAL_ARTICLES.find((a) => slugOf(a, locale) === slug);
