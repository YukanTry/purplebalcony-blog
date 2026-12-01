// Cluster 1 guides ("El contrato y sus impuestos"). Spanish is the original; each text is the version approved
// editorially in Tontin, verbatim. `legal: 'approved'` only after the lawyer/accountant and Pedro sign it off:
// until then a guide stays out of production, the sitemap and the blog index (see isGuideLive).

import { IRS_PT_MAINLAND_2026 as IRS_2026 } from './irs.js';
import { IRC_PT_MAINLAND as IRC } from './irc.js';
import { GUIDES_PT } from './guides-pt.js';
import { GUIDES_EN } from './guides-en.js';

// Marginal rate of the guide 17 example: one of the 2026 brackets, taken from the central table.
const EXAMPLE_MARGINAL_RATE_PCT = IRS_2026.marginalRates[5][1];


const CTA = [
  { href: 'https://www.purplebalcony.com/investors', label: 'Consultar las oportunidades de inversión' },
  { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo de inversión' },
  { href: 'https://blog.purplebalcony.com/', label: 'Explorar el blog de Purple Balcony' },
];

export const GUIDES = [
  {
    n: 3,
    slug: "que-debe-incluir-el-contrato",
    event: 88939,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: "Contrato de asociación en participación inmobiliario",
      description: "Conoce qué debe incluir un contrato de asociación en participación inmobiliario en Portugal, qué cláusulas debes revisar y cómo funciona en Purple Balcony.",
      h1: "Contrato de asociación en participación inmobiliario: qué debe incluir",
      intro: [
        "Antes de participar en un proyecto inmobiliario en Portugal, el contrato de asociación en participación te permite conocer las condiciones de tu aportación y cómo participarás en los resultados. Conviene comprobar el importe, el reparto de beneficios y pérdidas, los límites de responsabilidad, la duración del proyecto y la información que recibirás durante su desarrollo.",
        "Imagina que has encontrado una vivienda que se va a rehabilitar y quieres participar en la operación sin adquirir directamente el inmueble. El siguiente paso es entender qué establece el contrato que vincula tu inversión con ese proyecto.",
        "En Purple Balcony, cada inversión tiene su propio contrato, que puedes leer antes de transferir el dinero. Conocer las condiciones desde el principio te ayuda a entender qué papel tienes como asociado, cómo se gestionará la operación y de qué dependerá el resultado económico. Firmar un contrato no garantiza la recuperación del capital.",
      ],
      sections: [
        {
          h: "Qué exige la ley portuguesa para formalizar el contrato",
          p: [
            "La asociación en participación está regulada por los artículos 21 a 31 del Decreto-Lei 231/81, de 28 de julio, publicado en el Diário da República de Portugal.",
            "El artículo 23.1 no impone una forma especial al contrato, excepto cuando la naturaleza de los bienes aportados la exige. Para una aportación dineraria, como las contempladas en Purple Balcony, esa excepción no resulta aplicable por la naturaleza del aporte.",
            "Hay condiciones que merecen especial atención. Según el artículo 23.2, las cláusulas que excluyen al asociado de las pérdidas o establecen una responsabilidad ilimitada solo pueden probarse por escrito. El artículo 24.4 establece que debe atribuirse contractualmente un valor monetario a la aportación.",
          ],
        },
        {
          h: "Las cláusulas que conviene revisar antes de invertir",
          p: [
            "Comprueba cuánto debes aportar y cuándo, porque el retraso puede suspender tus derechos salvo pacto contrario (art. 24.5). Revisa cómo se distribuyen los beneficios y las pérdidas: si no se establece un criterio, entran en juego las reglas supletorias del artículo 25.3, que pueden llevar a un reparto por mitades.",
            "El artículo 25.4 limita, como regla general, la participación en las pérdidas al valor de la aportación, aunque una cláusula escrita puede establecer una responsabilidad ilimitada.",
            "Comprueba también el objeto y la duración de la operación: el artículo 27 contempla la extinción al completarse su objeto.",
            "Finalmente, revisa las condiciones de información y rendición de cuentas previstas en los artículos 26 y 31. Estas cláusulas ayudan a comprender tanto las posibilidades económicas del proyecto como las obligaciones que asumes.",
          ],
          table: {
            caption: "Consulta rápida de las cláusulas del contrato",
            head: ["Cláusula", "Qué debe revisar el inversor", "Referencia"],
            rows: [
              ["Aportación", "Importe y condiciones de aportación", "Art. 24"],
              ["Forma del contrato", "Formalización y cláusulas que requieren prueba escrita", "Art. 23"],
              ["Beneficios", "Criterios de reparto", "Art. 25"],
              ["Pérdidas", "Límites y excepciones contractuales", "Arts. 23 y 25"],
              ["Duración", "Objeto y causas de extinción", "Art. 27"],
              ["Información", "Derechos de información del asociado", "Art. 26"],
              ["Rendición de cuentas", "Condiciones y periodicidad", "Art. 31"],
            ],
          },
        },
        {
          h: "Cómo funciona el contrato de Purple Balcony",
          p: [
            "En Purple Balcony vinculamos cada inversión a un proyecto concreto mediante un contrato con plazo definido.",
            "Puedes acceder al documento en la aplicación, leer las condiciones y firmarlo antes de realizar la transferencia. No publicamos un modelo genérico para descargar: cada inversor recibe el contrato correspondiente a su operación.",
            "Durante la obra enviamos un informe el día 1 de cada mes y, al finalizar, presentamos la liquidación según el resultado del proyecto.",
            "Este modelo no es un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Tampoco se enmarca en el régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503. El capital no está garantizado: puedes perderlo parcial o totalmente y permanece invertido hasta el final del proyecto.",
          ],
        },
      ],
      faqs: [
        ["¿Tengo que firmar el contrato ante notario?", "La ley portuguesa no exige una forma especial por tratarse de una asociación en participación. Cuando la aportación es en dinero, no resulta aplicable la excepción por la naturaleza de los bienes del artículo 23.1."],
        ["¿Puedo descargar un modelo de contrato de Purple Balcony?", "No publicamos un modelo genérico. Recibes el documento completo de tu proyecto en la aplicación antes de firmarlo."],
        ["¿Qué ocurre si el contrato no indica cómo se reparten los beneficios?", "Se aplican las reglas supletorias del artículo 25 del Decreto-Lei 231/81. Conviene conocer el criterio concreto establecido para tu participación antes de aportar capital."],
        ["¿Puede el contrato establecer pérdidas superiores a mi aportación?", "La regla general del artículo 25.4 limita las pérdidas al valor aportado. Una cláusula de responsabilidad ilimitada puede modificar ese límite y solo puede probarse por escrito, por lo que debes revisar las condiciones concretas."],
        ["¿Cómo conozco la evolución de mi inversión?", "Purple Balcony envía un informe mensual durante la obra, el día 1 de cada mes. Al finalizar el proyecto se presenta la liquidación según su resultado."],
        ["¿El contrato garantiza que recuperaré mi inversión?", "No. La existencia de un contrato no elimina los riesgos económicos de la operación ni garantiza la recuperación del capital."],
      ],
      closing: {
        h: "Conoce las condiciones de tu próximo proyecto inmobiliario",
        p: "Si te interesa participar en una rehabilitación inmobiliaria, puedes explorar las oportunidades de Purple Balcony y conocer las condiciones de cada proyecto. Antes de realizar cualquier aportación, tendrás acceso al contrato correspondiente. Comprender cómo se establece tu participación, qué información recibirás y qué riesgos asumes forma parte de conocer la oportunidad.",
        links: [
          { href: "https://blog.purplebalcony.com/es/artigo-contrato-associacao-participacao", label: "Conocer la asociación en participación" },
          { href: "https://www.purplebalcony.com/investors", label: "Consultar las oportunidades de inversión" },
          { href: "https://www.purplebalcony.com/", label: "Conocer el modelo de Purple Balcony" },
        ],
      },
      sourcesTitle: "Fuentes jurídicas",
      sources: [
        { label: "Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal", detail: "Artículo 23: forma del contrato. Artículo 24: aportaciones del asociado. Artículo 25: participación en ganancias y pérdidas. Artículo 26: obligaciones del asociante. Artículo 27: extinción de la asociación. Artículo 31: rendición de cuentas." },
        { label: "Reglamento (UE) 2020/1503" },
      ],
    },
  },
  {
    n: 4,
    slug: 'derechos-y-deberes-de-las-partes',
    event: 88940,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Asociante y asociado: derechos y deberes en Portugal',
      description: 'Descubre qué obligaciones tiene Purple Balcony como asociante, qué derechos tienes como asociado y cómo se reparten las responsabilidades durante la inversión.',
      h1: 'Asociante y asociado: derechos y deberes de cada parte',
      intro: [
        'En una asociación en participación inmobiliaria, el asociante gestiona la actividad económica y el asociado aporta capital y participa en sus resultados según el contrato. En Purple Balcony, nosotros gestionamos el proyecto inmobiliario, mientras tú tienes derecho a recibir información y a conocer las cuentas de la operación.',
        'Imagina que participas en la rehabilitación de una vivienda. No necesitas coordinar personalmente a quienes ejecutan la obra ni encargarte de su posterior venta. Sin embargo, delegar la gestión no significa renunciar a conocer lo que sucede con el proyecto.',
        'La legislación portuguesa establece obligaciones para quien dirige la actividad y reconoce determinados derechos a quien participa en ella. Entender esta relación te permite valorar qué responsabilidades asumes, cuáles corresponden a Purple Balcony y cómo puedes seguir la evolución de tu inversión sin intervenir en la gestión ordinaria del inmueble. La participación en los resultados conlleva riesgos económicos.',
      ],
      sections: [
        {
          h: 'Qué responsabilidades asumimos como asociante',
          p: [
            'El artículo 26 del Decreto-Lei 231/81, de 28 de julio, publicado en el Diário da República de Portugal, exige al asociante actuar con la diligencia de un gestor prudente y ordenado.',
            'También debe preservar las bases esenciales de la asociación: no puede paralizar la actividad ni modificar su objeto o la forma jurídica de explotación sin consentimiento del asociado.',
            'Debe abstenerse de competir con la actividad objeto de la asociación, salvo pacto permitido, y facilitar la información que justifiquen la naturaleza y el objeto del contrato.',
            'Si el contrato exige consentimiento previo para determinados actos y el asociante actúa sin obtenerlo, responde por los daños causados, conforme al artículo 26.3.',
            'Esta distribución de responsabilidades permite distinguir la gestión de la operación de los derechos contractuales del inversor.',
          ],
        },
        {
          h: 'Qué derechos y obligaciones tienes como asociado',
          p: [
            'Como asociado, debes realizar la aportación acordada. El artículo 24.5 prevé la suspensión de tus derechos si te retrasas en efectuarla, salvo pacto contrario.',
            'Tu participación en los resultados se rige por el contrato. La regla general del artículo 25.4 limita las pérdidas al valor aportado, pero cabe pactar responsabilidad ilimitada, cuya prueba exige forma escrita según el artículo 23.2.',
            'Los artículos 26 y 31 reconocen el derecho a recibir información y cuentas. Estas últimas deben presentarse en las fechas previstas para la participación y, al menos, anualmente.',
            'También puedes dar o negar tu consentimiento cuando el contrato lo exija. Si participan varios asociados, cada uno puede ejercer individualmente los derechos de información y control, salvo regulación contractual distinta (artículo 22.2).',
          ],
        },
        {
          h: 'Cómo se traduce esta relación en un proyecto de Purple Balcony',
          p: [
            'En Purple Balcony nos encargamos de gestionar la rehabilitación y la venta del inmueble.',
            'Como inversor, puedes seguir el desarrollo del proyecto mediante los informes mensuales, sin asumir la dirección cotidiana de la obra. El contrato establece las condiciones de tu participación y permite distinguir qué decisiones corresponden al gestor y cuáles requieren tu consentimiento.',
            'Esta separación entre gestión y aportación de capital es una característica del modelo, pero no elimina los riesgos. El capital permanece invertido hasta el final del proyecto y no está garantizado: puedes perder parte o la totalidad de tu aportación.',
            'Según el encuadre del modelo de Purple Balcony, no se trata de un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués, y no se enmarca en el régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Tengo que tomar decisiones sobre la obra como inversor?', 'No intervienes en la gestión ordinaria de la rehabilitación. Purple Balcony dirige la operación y tú puedes seguirla mediante los informes y ejercer los derechos que establezcan la ley y el contrato.'],
        ['¿Qué ocurre si cambian los socios o administradores de Purple Balcony?', 'Según el artículo 26.4 del Decreto-Lei 231/81, esos cambios no afectan a la asociación en participación, salvo disposición legal o contractual en contrario.'],
        ['¿Respondo por las obligaciones de otros inversores del proyecto?', 'El artículo 22.1 establece que la solidaridad entre asociados no se presume. Debes comprobar las condiciones de tu propio contrato.'],
        ['¿Puedo solicitar información sin depender de otros asociados?', 'Sí. El artículo 22.2 permite ejercer individualmente los derechos de información y control, salvo que el contrato establezca otra regulación.'],
        ['¿Qué ocurre si me retraso en realizar mi aportación?', 'El artículo 24.5 prevé la suspensión de tus derechos como asociado mientras exista el retraso, salvo pacto en contrario.'],
        ['¿La obligación de gestionar con diligencia garantiza beneficios?', 'No. Las obligaciones del asociante no garantizan la rentabilidad ni la recuperación de tu capital. El resultado depende de la operación inmobiliaria.'],
      ],
      closing: {
        h: 'Conoce las oportunidades de Purple Balcony',
        p: 'Si te interesa participar en un proyecto inmobiliario sin encargarte personalmente de su gestión, puedes conocer las oportunidades de Purple Balcony. Revisar quién asume las responsabilidades de la operación, qué información recibirás y qué derechos establece el contrato te ayudará a comprender las condiciones y los riesgos de tu participación.',
        links: CTA,
      },
      sourcesTitle: 'Fuentes jurídicas',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, publicado en el Diário da República de Portugal', detail: 'Artículo 22: pluralidad de asociados. Artículo 23: forma del contrato. Artículo 24: aportaciones del asociado. Artículo 25: participación en beneficios y pérdidas. Artículo 26: obligaciones del asociante. Artículo 31: rendición de cuentas.' },
      ],
    },
  },
  {
    n: 5,
    slug: 'asociacion-en-participacion-vs-sociedad',
    event: 88941,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Asociación en participación o sociedad: diferencias',
      description: 'Descubre las diferencias entre una asociación en participación y una sociedad mercantil, y cómo puedes participar en un proyecto inmobiliario de Purple Balcony.',
      h1: 'Asociación en participación o sociedad: las diferencias',
      intro: [
        'Una asociación en participación permite participar en los resultados de una actividad económica sin constituir una nueva sociedad ni adquirir acciones o participaciones sociales. En Purple Balcony utilizamos este contrato para vincular tu aportación a un proyecto inmobiliario concreto, sin que te conviertas en socio de nuestra empresa.',
        'Imagina que encuentras una vivienda cuya rehabilitación te interesa como oportunidad de inversión. Puedes querer participar en el resultado de su transformación y venta sin entrar en el capital social de la promotora ni compartir la gestión de su actividad empresarial.',
        'Esta distinción es precisamente lo que caracteriza a nuestro modelo contractual. Nosotros nos encargamos de desarrollar la operación inmobiliaria y tú participas en sus resultados conforme a las condiciones acordadas.',
        'Entender la diferencia entre ser asociado y ser socio te ayuda a identificar qué derechos adquieres, qué responsabilidades asumes y a qué riesgos está expuesto tu capital.',
      ],
      sections: [
        {
          h: 'Participar en una actividad no es constituir una sociedad',
          p: [
            'En Portugal, el Decreto-Lei 231/81, de 28 de julio, regula la asociación en participación en sus artículos 21 a 31. Esta figura contractual no crea una persona jurídica independiente, ni exige constituir y registrar una nueva sociedad o establecer un capital social propio para la asociación.',
            'En una sociedad mercantil constituida, en cambio, existe una personalidad jurídica propia, un registro y un capital social conforme al tipo societario. La gestión corresponde a sus órganos sociales.',
            'El Supremo Tribunal de Justicia de Portugal distingue ambas figuras por la ausencia de patrimonio común y de voluntad de constituir una sociedad en la asociación en participación.',
            'Por eso, participar en los resultados de una actividad no equivale jurídicamente a adquirir una parte de la empresa que la desarrolla.',
          ],
          table: {
            caption: 'Asociación en participación y sociedad mercantil, comparadas',
            head: ['Característica', 'Asociación en participación', 'Sociedad mercantil'],
            rows: [
              ['Personalidad jurídica propia', 'No', 'Sí'],
              ['Registro societario propio', 'No', 'Sí'],
              ['Capital social propio', 'No', 'Según tipo societario'],
              ['Gestión', 'Asociante', 'Órganos sociales'],
              ['Relación con terceros', 'Asociante', 'Sociedad'],
              ['Acciones o participaciones sociales', 'No se adquieren', 'Según tipo societario'],
              ['Responsabilidad por pérdidas', 'Limitada por regla general a la aportación, salvo pacto distinto', 'Según tipo societario'],
            ],
          },
        },
        {
          h: 'Qué significa esta diferencia cuando participas en un proyecto',
          p: [
            'En una sociedad mercantil, es la propia sociedad la que actúa frente a terceros. En nuestro modelo de asociación en participación, Purple Balcony actúa en nombre propio: nosotros contratamos a los proveedores y gestionamos la venta del inmueble.',
            'Tu posición es contractual y no implica adquirir derechos como accionista o titular de participaciones sociales.',
            'También cambia el tratamiento de las pérdidas. El artículo 25.4 del Decreto-Lei 231/81 establece como regla general el límite de la aportación del asociado, aunque el artículo 23.2 contempla cláusulas de responsabilidad ilimitada cuya prueba debe constar por escrito.',
            'En una sociedad, la responsabilidad de los socios depende del tipo societario y de las circunstancias aplicables.',
            'Conviene distinguir estas reglas generales de las condiciones concretas de tu contrato: participar en el proyecto no garantiza recuperar el capital.',
          ],
        },
        {
          h: 'Por qué utilizamos la asociación en participación en Purple Balcony',
          p: [
            'Nuestro modelo vincula cada inversión a una operación inmobiliaria concreta mediante su propio contrato, sin necesidad de constituir una sociedad por cada rehabilitación.',
            'Nos ocupamos de comprar, rehabilitar y vender el inmueble, y también aportamos capital propio a cada proyecto.',
            'De esta manera, puedes participar en el resultado de la operación sin adquirir acciones de Purple Balcony ni asumir la gestión ordinaria de la actividad. Las condiciones económicas de tu participación quedan definidas en el contrato.',
            'El capital permanece invertido hasta el final del proyecto y puedes perder parte o la totalidad de tu aportación.',
            'Según el encuadre de nuestro modelo, no es un depósito bancario, no cuenta con la cobertura del Fondo de Garantía de Depósitos portugués y no se enmarca en el régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Me convierto en socio de Purple Balcony al invertir?', 'No. No adquieres acciones ni participaciones sociales de Purple Balcony. Tu derecho a participar en el resultado del proyecto nace del contrato de asociación en participación.'],
        ['¿Mi nombre figura en los contratos con proveedores o compradores?', 'No por tu condición de asociado. En las operaciones del proyecto, Purple Balcony actúa frente a proveedores y compradores en nombre propio.'],
        ['¿La asociación en participación tributa como una empresa independiente?', 'La asociación en participación no constituye por sí misma un contribuyente independiente. La tributación de los resultados corresponde a las partes conforme al régimen fiscal aplicable a cada una.'],
        ['¿Se crea una sociedad nueva para cada proyecto?', 'No mediante este contrato. La asociación en participación vincula al inversor con una actividad económica de Purple Balcony sin constituir una nueva persona jurídica.'],
        ['¿Tengo derecho a votar como accionista de Purple Balcony?', 'La asociación en participación no te concede derechos de voto como accionista. Tus derechos de información, control y eventual consentimiento se rigen por la ley y el contrato.'],
        ['¿No ser socio significa que mi aportación está protegida frente a las pérdidas?', 'No. La naturaleza contractual de la participación no garantiza la recuperación del capital. Debes conocer las condiciones de responsabilidad y participación en las pérdidas de tu contrato.'],
      ],
      closing: {
        h: 'Participa en proyectos inmobiliarios concretos',
        p: 'Si lo que te interesa es participar en una operación inmobiliaria concreta y no adquirir una parte de la empresa que la desarrolla, puedes conocer los proyectos de Purple Balcony. Explora las oportunidades, identifica el inmueble y consulta las condiciones contractuales que definen tu participación y los riesgos asociados a ella.',
        links: CTA,
      },
      sourcesTitle: 'Fuentes jurídicas y fiscales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio (Diário da República de Portugal)', detail: 'Artículo 21: noción de asociación en participación. Artículo 22: pluralidad de asociados. Artículo 23: forma del contrato. Artículo 25: participación en ganancias y pérdidas. Artículo 26: obligaciones del asociante.' },
        { label: 'Supremo Tribunal de Justicia de Portugal', detail: 'Jurisprudencia sobre la naturaleza jurídica de la asociación en participación y su distinción respecto de una sociedad.' },
        { label: 'Ordem dos Contabilistas Certificados', detail: 'Referencia sobre la naturaleza de la asociación en participación.' },
        { label: 'Ordem dos Contabilistas Certificados', detail: 'Referencia sobre el tratamiento contable y fiscal de la asociación en participación.' },
      ],
    },
  },
  {
    n: 6,
    slug: "no-es-deposito-ni-crowdfunding",
    event: 88942,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: "Inversión inmobiliaria: ni depósito ni crowdfunding",
      description: "Descubre qué diferencia la asociación en participación de un depósito, un préstamo y el crowdfunding regulado, y cómo funciona el modelo de Purple Balcony.",
      h1: "No es depósito, ni préstamo, ni crowdfunding regulado: ¿qué es entonces?",
      intro: [
        "En Purple Balcony utilizamos un contrato de asociación en participación, una figura jurídica prevista en la legislación portuguesa que permite participar en los resultados de una actividad económica. Tu aportación está vinculada a un proyecto inmobiliario concreto, no a un depósito bancario ni a un préstamo con un interés fijo garantizado.",
        "Imagina que te interesa una vivienda que va a ser rehabilitada y vendida. En lugar de comprarla personalmente, puedes participar en el resultado económico de esa operación mediante un contrato con la promotora que la desarrolla.",
        "Nosotros nos encargamos de adquirir el inmueble, rehabilitarlo y venderlo. Esta relación directa con el proyecto es una característica de nuestro modelo.",
        "Para entender qué estás contratando, conviene conocer tanto el origen del posible beneficio como las diferencias en materia de riesgos, disponibilidad del capital y condiciones de liquidación.",
      ],
      sections: [
        {
          h: "Qué diferencia nuestro modelo de otros productos financieros",
          p: [
            "Un depósito bancario y una participación en un proyecto inmobiliario tienen características distintas.",
            "Nuestra modalidad no está cubierta por el Fondo de Garantía de Depósitos portugués ni ofrece un interés garantizado. Tampoco funciona como un préstamo a interés fijo: el resultado depende de la operación y la liquidación se realiza al finalizar el proyecto. El plazo previsto no garantiza una fecha cierta de devolución.",
            "El crowdfunding regulado por el Reglamento (UE) 2020/1503 cuenta con un marco específico para los proveedores de servicios de financiación participativa.",
            "Según el encuadre que comunicamos en nuestra web, el modelo de Purple Balcony no está comprendido en ese régimen. Actuamos como promotora inmobiliaria, no como intermediaria entre el inversor y otra promotora.",
            "Esta diferencia no significa que la inversión esté libre de riesgos.",
          ],
          table: {
            caption: "Depósito, préstamo y asociación en participación, comparados",
            head: ["Característica", "Depósito bancario", "Préstamo a interés fijo", "Asociación en participación de Purple Balcony"],
            rows: [
              ["Origen del rendimiento", "Interés bancario", "Interés contractual", "Resultado del proyecto"],
              ["Rendimiento fijo", "Según condiciones", "Pactado", "No garantizado"],
              ["Vinculación con una rehabilitación", "No necesariamente", "No necesariamente", "Sí"],
              ["Disponibilidad del capital", "Según condiciones", "Según vencimiento", "Hasta finalizar el proyecto"],
              ["Fondo de Garantía de Depósitos", "Si reúne los requisitos", "No por ser un préstamo", "No"],
              ["Riesgo de pérdida", "Según cobertura y condiciones", "Riesgo de impago", "Pérdida parcial o total posible"],
            ],
          },
        },
        {
          h: "Una figura contractual reconocida por la legislación portuguesa",
          p: [
            "El artículo 21 del Decreto-Lei 231/81, de 28 de julio, publicado en el Diário da República de Portugal, regula la asociación en participación.",
            "Este contrato vincula a una persona con la actividad económica que desarrolla otra. La participación en los beneficios constituye un elemento esencial del contrato, mientras que la participación en las pérdidas puede excluirse mediante pacto.",
            "El artículo 25.4 establece como regla general que las pérdidas del asociado se limitan a su aportación. Sin embargo, el artículo 23.2 contempla cláusulas de responsabilidad ilimitada cuya prueba exige constancia escrita.",
            "Por eso, es necesario conocer las condiciones de cada contrato. Que esta figura jurídica esté prevista por la ley no supone, por sí solo, una garantía de seguridad financiera ni una validación de cualquier operación que la utilice.",
          ],
        },
        {
          h: "Del contrato al inmueble: cómo funciona en Purple Balcony",
          p: [
            "En Purple Balcony vinculamos cada aportación a una operación inmobiliaria concreta.",
            "Seleccionamos el inmueble, gestionamos su adquisición y rehabilitación, y nos encargamos de su posterior venta. También aportamos capital propio a cada proyecto.",
            "Como asociado, tu participación económica se determina conforme a las condiciones contractuales y al resultado de la operación.",
            "Así, el posible beneficio no procede de un interés bancario pactado como fijo, sino de la actividad inmobiliaria a la que se vincula tu contrato. Los costes de rehabilitación y el precio de venta influyen en ese resultado.",
            "El capital permanece invertido hasta el final del proyecto y no está garantizado: puedes perder parte o la totalidad de tu aportación.",
            "Las condiciones concretas de responsabilidad, duración y liquidación deben comprobarse en el contrato.",
          ],
          // Pending: Purple Balcony validates the exact operational order before this is published.
          steps: [
            "Selección y análisis del inmueble.",
            "Adquisición.",
            "Participación contractual del inversor.",
            "Rehabilitación.",
            "Venta.",
            "Liquidación conforme al resultado y las condiciones contractuales.",
          ],
        },
      ],
      faqs: [
        ["¿Es legal invertir mediante una asociación en participación en Portugal?", "La asociación en participación es una figura contractual prevista en el Decreto-Lei 231/81. La conformidad jurídica de cada operación depende también de su estructura, sus condiciones y la normativa aplicable."],
        ["¿Está garantizado mi capital en Purple Balcony?", "No. La inversión no está cubierta por el Fondo de Garantía de Depósitos portugués y puedes perder parte o la totalidad de tu aportación."],
        ["¿La rentabilidad prevista es un interés fijo?", "No. Es una previsión vinculada al resultado del proyecto inmobiliario. El importe que corresponda al inversor se determina conforme al contrato y se liquida al final del proyecto."],
        ["¿Purple Balcony actúa como intermediaria de crowdfunding?", "Purple Balcony actúa como promotora de las operaciones inmobiliarias en las que participas. Según el encuadre que comunica la empresa, su modelo no se encuentra dentro del régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503."],
        ["¿Puedo recuperar mi dinero antes de la venta del inmueble?", "El modelo contempla mantener el capital invertido hasta la finalización del proyecto. Las condiciones de duración, liquidación y posibles supuestos de terminación se establecen en el contrato."],
        ["¿Puedo asumir pérdidas superiores a lo que he aportado?", "Como regla general, la legislación portuguesa limita las pérdidas al valor aportado. Una cláusula de responsabilidad ilimitada puede modificar ese límite, por lo que debes comprobar las condiciones de tu contrato."],
      ],
      closing: {
        h: "Descubre el proyecto inmobiliario que hay detrás de tu inversión",
        p: "Si quieres conocer una forma de participar directamente, mediante contrato, en el resultado de una rehabilitación inmobiliaria, puedes explorar los proyectos de Purple Balcony.",
        p2: "Descubre qué inmueble hay detrás de cada oportunidad, cómo se desarrolla la operación y qué condiciones definen tu participación. Conocer el proyecto y sus riesgos es parte de comprender la inversión.",
        links: [
          { href: "https://www.purplebalcony.com/investors", label: "Consultar las oportunidades de inversión" },
          { href: "https://www.purplebalcony.com/who-we-are", label: "Conocer cómo trabajamos" },
          { href: "https://www.purplebalcony.com/", label: "Conocer el modelo de Purple Balcony" },
        ],
      },
      sourcesTitle: "Fuentes jurídicas e institucionales",
      sources: [
        { label: "Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal", detail: "Artículo 21: noción de asociación en participación. Artículo 23: forma del contrato y prueba escrita. Artículo 25: participación en ganancias y pérdidas." },
        { label: "Reglamento (UE) 2020/1503", detail: "Reglamento relativo a los proveedores europeos de servicios de financiación participativa para empresas." },
        { label: "Purple Balcony", detail: "Información institucional sobre el modelo comercial." },
        { label: "Purple Balcony: quiénes somos", detail: "Información sobre la actividad de la promotora." },
        { label: "Purple Balcony: oportunidades de inversión" },
      ],
    },
  },
  {
    n: 7,
    slug: 'informacion-durante-la-obra',
    event: 88943,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Rendición de cuentas e informes de obra en Purple Balcony',
      // 163 characters as approved; a 153-character proposal is waiting for the team's OK.
      description: 'Conoce cómo seguir tu inversión inmobiliaria en Purple Balcony, qué información recibes cada mes durante la rehabilitación y cómo se presentan las cuentas finales.',
      h1: 'Qué información recibe el asociado durante la obra',
      intro: [
        'En Purple Balcony recibes un informe el día 1 de cada mes mientras dura la obra, tanto por correo electrónico como en el área del inversor de la aplicación. Puedes conocer el estado de la rehabilitación, los próximos pasos, las dificultades del mes y las novedades que comparte el gestor del proyecto.',
        'Participar en una inversión inmobiliaria también significa querer saber qué está sucediendo con el inmueble después de firmar el contrato.',
        'Imagina que has decidido participar en la rehabilitación de una vivienda: no tienes que desplazarte hasta la obra para gestionar los trabajos, pero sí te interesa saber cómo avanza la operación.',
        'Nosotros nos encargamos de su gestión y te informamos durante el proceso. El seguimiento mensual permite conocer la evolución del proyecto, incluidos los aspectos que no avanzan según lo previsto.',
        'Es una forma de mantener el contacto con la actividad inmobiliaria a la que está vinculada tu aportación.',
      ],
      sections: [
        {
          h: 'Qué puedes conocer a través de cada informe mensual',
          p: [
            'El informe comienza con un resumen del estado de la obra, que te sitúa en el momento actual de la rehabilitación. A continuación, recoge los próximos pasos para que puedas entender qué trabajos vienen después y cómo continúa el proyecto.',
            'También incluye los desafíos del mes. No se trata únicamente de comunicar los avances, sino de explicar con claridad aquello que no va según lo previsto.',
            'Por ejemplo, si hipotéticamente una intervención se retrasa, conocer esa dificultad ayuda a interpretar la evolución de la obra sin confundir el calendario inicial con un resultado asegurado.',
            'Por último, incorporamos un mensaje del gestor del proyecto, la persona que sigue su desarrollo sobre el terreno.',
            'Así puedes conocer la marcha de la rehabilitación desde la perspectiva de quien está a cargo de ella.',
          ],
          // Illustrative structure of the report, not a screenshot of the platform.
          card: {
            title: 'Purple Balcony',
            subtitle: 'Informe mensual de seguimiento',
            blocks: [
              ['Resumen', 'Estado actual de la rehabilitación y situación del proyecto.'],
              ['Próximos pasos', 'Trabajos previstos para la siguiente etapa de la rehabilitación.'],
              ['Desafíos del mes', 'Dificultades y aspectos que requieren atención durante el desarrollo de la obra.'],
              ['Mensaje del gestor', 'Información de la persona que sigue el proyecto sobre el terreno.'],
            ],
            foot: ['Periodicidad: día 1 de cada mes.', 'Canales: correo electrónico y área del inversor.', 'Idiomas: portugués, inglés, español y francés.'],
            note: 'Representación ilustrativa de la estructura del informe.',
          },
        },
        {
          h: 'Sigue tu inversión desde el área del inversor',
          p: [
            'No necesitas estar cerca del inmueble para consultar el seguimiento de la obra.',
            'Enviamos los informes por correo electrónico el día 1 de cada mes y también los dejamos disponibles en el área del inversor de la aplicación de Purple Balcony. Los informes se ofrecen en portugués, inglés, español o francés.',
            'Puedes volver a consultar los informes anteriores porque quedan guardados en tu área del inversor.',
            'Leerlos en conjunto permite comprender mejor el recorrido de la rehabilitación, desde los trabajos que se han comunicado hasta las dificultades y los próximos pasos de cada periodo.',
            'La gestión de la obra sigue correspondiendo a Purple Balcony: tú puedes dedicar ese tiempo a conocer cómo se desarrolla el proyecto en el que participas.',
          ],
          steps: [
            'Participación en el proyecto mediante contrato.',
            'Recepción de informes mensuales durante la obra.',
            'Consulta del historial en el área del inversor.',
            'Finalización del proyecto.',
            'Liquidación conforme al resultado y al contrato.',
          ],
        },
        {
          h: 'Del seguimiento de la obra a la rendición de cuentas',
          p: [
            'El artículo 26.1.d del Decreto-Lei 231/81, de 28 de julio, obliga al asociante a facilitar información acorde con la naturaleza y el objeto del contrato.',
            'El artículo 31 establece la rendición de cuentas en las fechas previstas para la participación y, además, anualmente.',
            'Nuestros informes mensuales complementan el seguimiento de la inversión, sin sustituir la rendición formal de cuentas.',
            'Al finalizar el proyecto recibes la liquidación, con las cuentas de la operación, el tratamiento de tu capital y la parte del resultado que te corresponda según el contrato.',
            'El capital permanece invertido hasta el final del proyecto y no está garantizado: puedes perder parte o la totalidad de la aportación.',
            'No es un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se enmarca en el crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Cuándo recibo el informe de mi proyecto inmobiliario?', 'Recibes un informe el día 1 de cada mes mientras dura la obra. Lo enviamos por correo electrónico y queda disponible en el área del inversor.'],
        ['¿En qué idioma recibo los informes de Purple Balcony?', 'Los informes están disponibles en portugués, inglés, español o francés.'],
        ['¿Dónde puedo consultar los informes anteriores de mi inversión?', 'Los informes quedan guardados en el área del inversor de la aplicación de Purple Balcony. Puedes volver a consultarlos allí.'],
        ['¿El informe incluye información sobre retrasos y dificultades?', 'Sí. Incluye los desafíos del mes y explica aquello que no avanza como estaba previsto, además del resumen, los próximos pasos y el mensaje del gestor.'],
        ['¿El informe mensual sustituye la rendición de cuentas prevista por la ley?', 'No. El informe comunica la evolución de la obra, mientras que la rendición de cuentas responde a las obligaciones del artículo 31 del Decreto-Lei 231/81 y a las condiciones contractuales.'],
        ['¿Qué información recibo al terminar el proyecto?', 'Recibes la liquidación con las cuentas del proyecto, el tratamiento del capital y la parte del resultado que te corresponda conforme al contrato. La recuperación de tu aportación no está garantizada.'],
      ],
      closing: {
        h: 'Conoce cómo evoluciona tu inversión inmobiliaria',
        p: 'Si te interesa participar en una rehabilitación inmobiliaria y conocer su evolución sin encargarte personalmente de la gestión, explora los proyectos de Purple Balcony.',
        p2: 'Consulta las condiciones de cada oportunidad y descubre cómo se organiza el seguimiento de la obra. Conocer la actividad en la que participas también implica comprender sus riesgos.',
        links: CTA,
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 26.1.d: obligación del asociante de facilitar información conforme a la naturaleza y el objeto del contrato. Artículo 31: obligación de rendición de cuentas.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
        { label: 'Purple Balcony', detail: 'Información institucional sobre el modelo de inversión, las oportunidades y la aplicación.' },
      ],
    },
  },
  {
    n: 8,
    slug: 'como-invertir',
    event: 88944,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Cómo invertir por asociación en participación en Portugal',
      // 162 characters as approved; a 159-character proposal is waiting for the team's OK.
      description: 'Descubre cómo invertir en proyectos inmobiliarios de Purple Balcony: qué documentos necesitas, cómo elegir un inmueble, firmar el contrato y activar tu inversión.',
      h1: 'Cómo se invierte: del registro en la app a la firma del contrato',
      intro: [
        'Para invertir por asociación en participación con Purple Balcony, crea una cuenta en nuestra aplicación, valida tu identidad y elige un proyecto inmobiliario.',
        'Después podrás leer y firmar el contrato, realizar la transferencia y esperar a que nuestro equipo confirme el ingreso y active tu inversión. Necesitarás un número de identificación fiscal portugués (NIF), un documento de identidad y un IBAN.',
        'Quizá hayas encontrado una vivienda en rehabilitación que te interesa y quieras saber qué necesitas para participar en su resultado económico.',
        'No tienes que comprar personalmente el inmueble ni encargarte de la obra: nosotros gestionamos la operación inmobiliaria y tu participación queda definida en un contrato vinculado al proyecto.',
        'Todo el recorrido, desde el registro hasta la firma, se realiza a través de la aplicación. Antes de aportar dinero, podrás conocer las condiciones de la inversión, su duración y los riesgos que supone participar en ella.',
      ],
      // Shown right after the intro.
      process: {
        title: 'Del registro a tu primera inversión',
        subtitle: 'Conoce los pasos para participar en un proyecto inmobiliario de Purple Balcony.',
        steps: [
          ['Crea tu cuenta', 'Regístrate en la aplicación de Purple Balcony.'],
          ['Valida tu identidad', 'Presenta tu NIF portugués y tu documento de identidad. Nuestro equipo revisará la información.'],
          ['Elige tu proyecto inmobiliario', 'Consulta las oportunidades disponibles y las condiciones de participación. Indica el importe que quieres aportar.'],
          ['Lee y firma el contrato', 'Consulta las condiciones de la operación y firma el contrato de asociación en participación en la aplicación.'],
          ['Realiza la transferencia', 'Envía el importe a la cuenta indicada después de firmar el contrato.'],
          ['Activación de tu inversión', 'Nuestro equipo confirma la recepción de la transferencia y activa tu participación en el proyecto.'],
        ],
        ctas: [
          { href: 'https://app.purplebalcony.com/', label: 'Crear mi cuenta', primary: true },
          { href: 'https://www.purplebalcony.com/investors', label: 'Conocer las oportunidades' },
        ],
        note: 'El capital invertido no está garantizado. Consulta las condiciones y riesgos de cada proyecto.',
      },
      sections: [
        {
          h: 'Crea tu cuenta y prepara la documentación',
          p: [
            'El primer paso es registrarte en la aplicación de Purple Balcony.',
            'Para validar tu identidad necesitas el NIF portugués y el Cartão de Cidadão, o bien otro documento de identidad. También necesitarás el IBAN de la cuenta en la que se efectuarán los pagos correspondientes a tu inversión.',
            'Nuestro equipo revisa la información y aprueba la cuenta una vez completada la validación. Este proceso suele llevar pocos días hábiles, aunque el plazo puede variar.',
            'Tener la documentación preparada te permite comenzar el registro con los datos necesarios.',
            'Crear una cuenta no significa que hayas realizado una inversión: la participación se activa después de seleccionar el proyecto, firmar su contrato y confirmar la transferencia.',
          ],
          // Orientative only: it asks for nothing and stores nothing.
          checklist: {
            title: '¿Tienes todo preparado?',
            subtitle: 'Documentación necesaria para iniciar tu proceso de inversión.',
            items: ['NIF portugués.', 'Cartão de Cidadão u otro documento de identidad.', 'IBAN de la cuenta donde recibirás los pagos.'],
            done: 'Tienes preparada la documentación básica para iniciar el registro.',
            cta: { href: 'https://app.purplebalcony.com/', label: 'Crear mi cuenta' },
          },
        },
        {
          h: 'Elige un proyecto y conoce el contrato antes de invertir',
          p: [
            'Con tu cuenta validada puedes consultar los proyectos disponibles y elegir la operación inmobiliaria en la que te interesa participar.',
            'Indica el importe que quieres aportar según las condiciones de esa oportunidad. La mayoría de nuestros proyectos admite aportaciones desde 1.000 €, pero debes consultar el mínimo concreto antes de decidir.',
            'Por ejemplo, si una vivienda en rehabilitación encaja con tus intereses, puedes revisar las condiciones económicas de su proyecto y el contrato de asociación en participación correspondiente.',
            'Lee cómo se determina tu parte del resultado, qué duración se contempla y qué riesgos asumes.',
            'La firma se realiza en la aplicación antes de transferir el dinero. Una vez aprobada tu identidad, puedes firmar y ordenar la transferencia el mismo día, sin que ello garantice la activación inmediata.',
          ],
          cta: { href: 'https://www.purplebalcony.com/investors', label: 'Explorar los proyectos de Purple Balcony' },
        },
        {
          h: 'De la transferencia al seguimiento de tu inversión',
          p: [
            'Después de firmar el contrato, realiza la transferencia a la cuenta indicada. Cuando nuestro equipo confirma la recepción del dinero, activa tu inversión.',
            'A partir de entonces, durante la obra, recibes un informe el día 1 de cada mes por correo electrónico y en el área del inversor.',
            'Al finalizar el proyecto recibes la liquidación conforme al resultado y a las condiciones contractuales.',
            'El capital permanece invertido hasta el final del proyecto y no está garantizado: puedes perder parte o la totalidad de la aportación.',
            'No se trata de un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se encuentra dentro del régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
          steps: [
            'Inversión activa.',
            'Informes mensuales durante la rehabilitación.',
            'Consulta de informes en el área del inversor.',
            'Finalización del proyecto.',
            'Liquidación conforme al resultado y las condiciones contractuales.',
          ],
        },
      ],
      faqs: [
        ['¿Cuál es la inversión mínima en Purple Balcony?', 'La mayoría de los proyectos admite aportaciones desde 1.000 €. Comprueba el importe mínimo y las demás condiciones de la oportunidad concreta en la que te interesa participar.'],
        ['¿Qué documentos necesito para invertir?', 'Necesitas un NIF portugués, el Cartão de Cidadão u otro documento de identidad y el IBAN de la cuenta donde se efectuarán los pagos correspondientes a tu inversión.'],
        ['¿Cuánto tarda la validación de mi identidad?', 'Habitualmente lleva pocos días hábiles, aunque puede variar. La cuenta debe estar aprobada antes de continuar con la firma del contrato.'],
        ['¿Puedo leer el contrato antes de transferir el dinero?', 'Sí. Puedes consultar y firmar el contrato de asociación en participación en la aplicación antes de realizar la transferencia.'],
        ['¿Cuándo empieza mi inversión en el proyecto?', 'La inversión se activa cuando nuestro equipo confirma la recepción de la transferencia y realiza la activación. Firmar el contrato u ordenar la transferencia no equivale por sí solo a tener una inversión activa.'],
        ['¿Cómo puedo seguir el proyecto después de invertir?', 'Durante la obra recibes un informe el día 1 de cada mes por correo electrónico y en el área del inversor. Al finalizar el proyecto recibes la liquidación según el resultado y el contrato.'],
      ],
      closing: {
        h: 'Descubre las oportunidades inmobiliarias de Purple Balcony',
        p: 'Si quieres conocer las oportunidades inmobiliarias de Purple Balcony, explora los proyectos y consulta sus condiciones.',
        p2: 'Puedes crear tu cuenta y preparar la documentación necesaria para acceder al proceso de inversión. Antes de firmar y transferir dinero, revisa el contrato, la duración prevista y los riesgos de la operación.',
        links: [
          { href: 'https://app.purplebalcony.com/', label: 'Acceder a la aplicación de Purple Balcony' },
          { href: 'https://www.purplebalcony.com/investors', label: 'Consultar las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo de inversión' },
        ],
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Purple Balcony', detail: 'Web institucional, oportunidades de inversión y aplicación.' },
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 21: noción de asociación en participación. Artículo 23: forma del contrato. Artículo 24: aportaciones del asociado. Artículo 25: participación en ganancias y pérdidas. Artículo 26: obligaciones del asociante. Artículo 31: rendición de cuentas.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
      ],
    },
  },
  {
    n: 9,
    slug: 'fin-del-proyecto-y-pago',
    event: 88945,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Fin del proyecto inmobiliario: cuentas y pago al inversor',
      description: 'Descubre qué ocurre al vender el inmueble en Purple Balcony, cómo se cierran las cuentas del proyecto y cómo se calcula tu liquidación y la retención del IRS.',
      h1: 'Qué pasa cuando termina el proyecto: cuentas finales y pago',
      intro: [
        'En Purple Balcony, cuando se vende el inmueble que constituye el objeto de la asociación en participación, cerramos las cuentas de la operación y calculamos el resultado que corresponde a cada inversor.',
        'La liquidación se realiza mediante transferencia al IBAN indicado, conforme al contrato. Si el proyecto genera ganancias, el importe recibido distingue el capital recuperado del rendimiento y tiene en cuenta la retención fiscal aplicable.',
        'Imagina que has seguido la rehabilitación de una vivienda a través de nuestros informes mensuales y llega el momento de su venta.',
        'Es entonces cuando los ingresos de la operación y sus costes permiten determinar el resultado del proyecto.',
        'Conocer cómo funciona este cierre te ayuda a entender qué estás financiando desde el principio y cómo se calcula tu participación. La venta no garantiza que recuperes todo el capital ni que obtengas la rentabilidad prevista.',
      ],
      sections: [
        {
          h: 'De la venta del inmueble al cierre de las cuentas',
          p: [
            'La venta del inmueble culmina la actividad inmobiliaria a la que está vinculada tu aportación.',
            'En el modelo de Purple Balcony, es la realización del objeto del contrato, una de las causas de extinción de la asociación en participación previstas en el artículo 27.a del Decreto-Lei 231/81, de 28 de julio.',
            'Después de la venta cerramos las cuentas del proyecto y determinamos su resultado.',
            'El artículo 25.6 de ese decreto establece que la participación se refiere a los resultados calculados conforme a los criterios legales o los usos comerciales, teniendo en cuenta las circunstancias de la empresa.',
            'El artículo 31 regula la rendición de cuentas del asociante.',
            'Así, la liquidación refleja el resultado de la actividad inmobiliaria y las condiciones contractuales de tu participación.',
          ],
          steps: [
            'Venta del inmueble.',
            'Cierre de las cuentas del proyecto.',
            'Determinación del resultado.',
            'Cálculo de la participación del asociado.',
            'Aplicación de las retenciones fiscales correspondientes.',
            'Liquidación mediante transferencia al IBAN indicado, cuando exista un importe a pagar.',
          ],
        },
        {
          h: 'Qué recibes al finalizar: capital, ganancia y retención del IRS',
          p: [
            'El Código del IRS portugués clasifica los rendimientos del asociado como rendimientos de capital en su artículo 5.2.l.',
            'Para una persona física residente fiscal en Portugal que invierte fuera de una actividad empresarial, consideremos el supuesto de la retención general del 28 %, prevista en el artículo 71.1.a.',
            'Veamos un ejemplo ilustrativo: aportas 5.000 € y tu parte de la ganancia asciende a 500 €. Si recuperas íntegramente el capital y se aplica esa retención, descontamos 140 € de IRS sobre la ganancia.',
            'Recibes 5.360 € por transferencia. La devolución de los 5.000 € aportados no constituye rendimiento en este supuesto.',
            'Los importes sirven únicamente para explicar el cálculo. No corresponden a un proyecto real ni representan una previsión de rentabilidad. El tratamiento fiscal puede variar según la situación del inversor.',
          ],
          // Illustrative liquidation statement (static, readable without JavaScript), then the embedded calculator.
          example: {
            rows: [
              ['Capital aportado y recuperado', '5.000 €'],
              ['Ganancia bruta hipotética', '+500 €'],
              ['Retención de IRS del 28 %', '−140 €'],
              ['Ganancia neta', '360 €'],
            ],
            total: ['Liquidación total', '5.360 €'],
            bar: { capital: 5000, net: 360 },
            note: 'Ejemplo hipotético para una persona física residente fiscal en Portugal, suponiendo recuperación íntegra del capital y aplicación de la retención general. No representa una rentabilidad prevista ni un resultado histórico.',
          },
          calculator: true,
        },
        {
          h: 'Cómo se realiza el pago y qué sucede si el resultado es negativo',
          p: [
            'Una vez cerradas las cuentas, efectuamos la liquidación mediante transferencia al IBAN que has indicado.',
            'La venta y el pago son momentos distintos: el calendario de liquidación debe consultarse en las condiciones contractuales del proyecto.',
            'Si la operación genera pérdidas, puedes recuperar menos de lo aportado o perder todo tu capital.',
            'El artículo 25.4 del Decreto-Lei 231/81 establece como regla general el límite de la aportación, aunque el artículo 23.2 contempla cláusulas de responsabilidad ilimitada cuya prueba exige constancia escrita. Debes revisar las condiciones de tu contrato.',
            'El capital permanece invertido hasta el final del proyecto y no está garantizado.',
            'No es un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se enmarca en el régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Qué ocurre si el proyecto inmobiliario termina con pérdidas?', 'La liquidación refleja las pérdidas que te correspondan según el contrato. Puedes perder parte o todo el capital. La legislación establece como regla general el límite de la aportación, con la excepción contractual prevista en el artículo 23.2 del Decreto-Lei 231/81.'],
        ['¿Recibo las cuentas finales del proyecto?', 'Sí. La rendición de cuentas es una obligación del asociante regulada por el artículo 31 del Decreto-Lei 231/81. Recibes la liquidación correspondiente a tu participación.'],
        ['¿Tengo que declarar lo que recibo en el IRS portugués?', 'En el supuesto general descrito para residentes fiscales en Portugal, los rendimientos sujetos a retención definitiva normalmente no se incluyen en la declaración salvo que se opte por el englobamento, cuando esté permitido. Esto no implica estar dispensado de presentar la declaración por otros ingresos u obligaciones.'],
        ['¿La retención se calcula también sobre el capital que recupero?', 'En el ejemplo de esta guía, el 28 % se aplica a la ganancia bruta, no a la devolución de la aportación original. El tratamiento depende del régimen fiscal aplicable.'],
        ['¿Cuándo recibiré el dinero después de la venta?', 'La liquidación se realiza después del cierre de cuentas. Consulta las condiciones del contrato de tu proyecto, sin asumir que el pago se produce el mismo día de la venta.'],
        ['¿En qué cuenta recibiré la liquidación de Purple Balcony?', 'El pago correspondiente se realiza por transferencia al IBAN indicado para tu inversión, según el resultado y las condiciones del contrato.'],
      ],
      closing: {
        h: 'Conoce las oportunidades inmobiliarias de Purple Balcony',
        p: 'Antes de participar en un proyecto inmobiliario de Purple Balcony, puedes conocer la operación que desarrollamos y consultar sus condiciones de inversión.',
        p2: 'Comprender cómo se calculan las cuentas finales, qué parte del resultado te corresponde y qué riesgos asumes te permite valorar cada oportunidad desde el inicio hasta su liquidación.',
        links: CTA,
      },
      sourcesTitle: 'Fuentes jurídicas y fiscales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 23.2: cláusulas de responsabilidad ilimitada y prueba escrita. Artículo 25.4: participación en las pérdidas. Artículo 25.6: criterios para determinar los resultados. Artículo 27.a: extinción por realización completa del objeto. Artículo 31: rendición de cuentas.' },
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5: rendimientos de capital. Artículo 71: tasas liberatorias. Artículo 58: dispensa de presentación de declaración.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común.' },
        { label: 'Purple Balcony', detail: 'Web institucional y oportunidades de inversión.' },
      ],
    },
  },
  {
    n: 10,
    slug: 'retrasos-en-obra-o-venta',
    event: 88946,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: '¿Qué pasa si se retrasa un proyecto inmobiliario?',
      description: 'Descubre cómo afectan los retrasos de obra o venta a tu inversión inmobiliaria en Purple Balcony, qué información recibes y qué ocurre con el capital aportado.',
      h1: '¿Y si la obra se atrasa o el inmueble tarda en venderse?',
      intro: [
        'Si la rehabilitación se retrasa o el inmueble tarda más de lo previsto en venderse, una inversión inmobiliaria en Purple Balcony puede prolongarse. El capital permanece invertido hasta la liquidación conforme al contrato, y el resultado final depende de los costes de la operación y del precio de venta.',
        'Durante la obra, te comunicamos las dificultades y los avances mediante informes mensuales.',
        'Una vivienda puede estar lista para salir al mercado y, aun así, necesitar más tiempo para encontrar comprador. También puede surgir una dificultad durante la rehabilitación que obligue a revisar el calendario de trabajo.',
        'Son situaciones distintas, pero ambas pueden afectar al tiempo durante el cual tu capital está comprometido.',
        'En Purple Balcony gestionamos la compra, la rehabilitación y la venta de los inmuebles, y aportamos capital propio a cada proyecto.',
        'Conocer qué ocurre cuando los plazos cambian forma parte de comprender la inversión antes de participar.',
      ],
      sections: [
        {
          h: 'Un retraso puede cambiar el plazo y el resultado del proyecto',
          p: [
            'Que una obra necesite más tiempo no significa necesariamente que la operación vaya a terminar con pérdidas.',
            'El resultado depende de los costes finales y del precio al que se venda el inmueble.',
            'Por ejemplo, si una vivienda ya rehabilitada tarda en encontrar comprador, el inversor podría tener que esperar más tiempo para conocer el resultado. Una demora también puede aumentar los gastos de la operación y reducir su margen.',
            'El artículo 27 del Decreto-Lei 231/81, de 28 de julio, contempla la realización completa del objeto de la asociación en participación como una de sus causas de extinción, junto con otras causas legales y contractuales.',
            'Si se supera el plazo previsto, las consecuencias dependen del contrato. Un retraso no implica por sí mismo una prórroga automática ni un derecho a recuperar inmediatamente el capital.',
          ],
        },
        {
          h: 'Cómo te informamos cuando la rehabilitación no avanza según lo previsto',
          p: [
            'Durante la obra, enviamos un informe el día 1 de cada mes por correo electrónico y lo dejamos disponible en el área del inversor.',
            'Incluye el resumen de la rehabilitación, los próximos pasos, los desafíos del mes y un mensaje del gestor del proyecto.',
            'Las dificultades forman parte de esa comunicación, no solo los avances.',
            'Como asociante, Purple Balcony conserva las obligaciones previstas en el artículo 26 del Decreto-Lei 231/81. Entre ellas están gestionar con diligencia, informar al asociado y preservar las bases esenciales de la asociación.',
            'La ley exige el consentimiento del asociado para determinados cambios fundamentales, como suspender la actividad de la empresa o sustituir su objeto.',
            'La información periódica permite conocer lo que sucede durante la obra, aunque no garantiza el cumplimiento del calendario previsto.',
          ],
          // Shown only while guide 7 is live in this environment.
          guideCta: { n: 7, label: 'Descubre cómo seguimos la evolución de cada proyecto' },
        },
        {
          h: 'El horizonte temporal de la inversión también importa',
          p: [
            'Al revisar las condiciones de un proyecto, conviene distinguir su duración prevista de la fecha efectiva de liquidación.',
            'Nuestro modelo no contempla una retirada anticipada ordinaria del capital. Por eso, la posibilidad de que la operación dure algunos meses adicionales es relevante al valorar cuánto tiempo permanecerá comprometida una aportación.',
            'El artículo 30.1 del Decreto-Lei 231/81 permite resolver anticipadamente un contrato de plazo determinado por justa causa.',
            'Una demora no constituye automáticamente esa causa: deben examinarse las circunstancias y las condiciones contractuales.',
            'El capital no está garantizado y existe riesgo de pérdida parcial o total.',
            'No se trata de un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se encuentra dentro del régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Un retraso en la obra significa que perderé dinero?', 'No necesariamente. El resultado depende de los costes finales de la operación y del precio de venta. Una demora puede aumentar los gastos y afectar al resultado, pero no determina por sí sola que exista una pérdida.'],
        ['¿Puedo retirar mi capital si el proyecto se retrasa?', 'El modelo no contempla una retirada anticipada ordinaria. El artículo 30.1 del Decreto-Lei 231/81 permite la resolución unilateral anticipada por justa causa. La existencia de esa causa depende de las circunstancias de cada caso.'],
        ['¿Cómo sabré si hay retrasos durante la rehabilitación?', 'Durante la obra recibes un informe el día 1 de cada mes. En el apartado de desafíos se comunican las dificultades del periodo, junto con los avances y los próximos pasos.'],
        ['¿Qué pasa si se supera la fecha prevista en el contrato?', 'Las consecuencias dependen de las cláusulas del contrato y de las causas legales de extinción. No debe suponerse que se produce una prórroga automática o que el capital se devuelve inmediatamente.'],
        ['¿Cobraré más si la inversión dura más tiempo?', 'Una mayor duración no genera por sí misma una remuneración adicional. La participación económica se determina según el resultado y las condiciones contractuales del proyecto.'],
        ['¿La venta del inmueble significa que recibiré el dinero ese mismo día?', 'No necesariamente. Después de la venta deben cerrarse las cuentas y realizarse la liquidación conforme al contrato. La fecha prevista de venta no equivale a una fecha garantizada de pago.'],
      ],
      closing: {
        h: 'Conoce cómo gestionamos nuestros proyectos inmobiliarios',
        p: 'Antes de participar en un proyecto de Purple Balcony, puedes explorar las oportunidades y conocer las condiciones de cada operación inmobiliaria.',
        p2: 'Consulta el horizonte temporal, el funcionamiento de los informes y las cláusulas relativas al cierre del proyecto. Comprender cómo se gestiona una rehabilitación, también cuando surgen dificultades, ayuda a valorar sus posibilidades y sus riesgos.',
        links: CTA,
        // Shown only while guide 8 is live in this environment.
        guideLinks: [{ n: 8, label: 'Conoce cómo empezar a invertir' }],
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 26: obligaciones del asociante, diligencia e información. Artículo 27: causas de extinción de la asociación en participación. Artículo 30: resolución del contrato por justa causa.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
        { label: 'Purple Balcony', detail: 'Información institucional sobre el modelo inmobiliario y oportunidades de inversión.' },
      ],
    },
  },
  {
    n: 11,
    // Commercial slug chosen by the team (the cluster plan had puedo-perder-mas-de-lo-invertido; never published).
    slug: 'invertir-junto-a-purple-balcony',
    event: 88948,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Invertir junto a Purple Balcony: capital y responsabilidad',
      description: 'Descubre cómo participas en proyectos inmobiliarios junto a Purple Balcony, qué responsabilidades asume la promotora y cómo se define tu compromiso económico.',
      h1: 'Invertir junto a Purple Balcony: qué implica tu aportación',
      intro: [
        'Participar en una inversión inmobiliaria junto a Purple Balcony significa aportar capital a un proyecto que nosotros desarrollamos y en el que también invertimos recursos propios.',
        'La legislación portuguesa establece como regla general que las pérdidas del asociado se limitan a su aportación, aunque el contrato puede establecer condiciones de responsabilidad diferentes.',
        'Imagina una vivienda con potencial de transformación. Para convertirla en una oportunidad inmobiliaria es necesario adquirirla, coordinar los trabajos de rehabilitación y encontrar un comprador.',
        'En Purple Balcony asumimos esa actividad como promotora. Tú puedes participar en su resultado económico mediante un contrato de asociación en participación, sin tener que comprar personalmente la vivienda ni dirigir los trabajos.',
        'La aportación, los criterios de reparto y las responsabilidades de cada parte quedan definidos por el contrato.',
        'Así puedes conocer desde el inicio qué papel tienes en la operación y cómo se vincula tu inversión con el trabajo que realizamos.',
      ],
      // AI-generated, illustrative images (not a Purple Balcony project), shown right after the intro with
      // their visible disclaimers. Swap for authorised real photos later without touching the layout.
      showcase: {
        title: 'El potencial de una transformación inmobiliaria',
        images: [
          { src: '/assets/guias/apartamento-portugues-antes-rehabilitacion-ilustracion.webp', alt: 'Representación ilustrativa del interior de un apartamento portugués antes de una rehabilitación.', caption: 'El potencial del inmueble.' },
          { src: '/assets/guias/apartamento-portugues-despues-rehabilitacion-ilustracion.webp', alt: 'Representación ilustrativa del interior de un apartamento portugués después de una rehabilitación.', caption: 'La transformación inmobiliaria.' },
        ],
        imageNote: 'Solo representación visual.',
        disclaimer: 'Imágenes generadas mediante inteligencia artificial, únicamente con fines ilustrativos. No representan un proyecto real de Purple Balcony.',
        ctaTitle: 'Participa en la transformación de inmuebles',
        ctaText: 'Conoce los proyectos que desarrollamos y en los que también invertimos capital propio.',
        cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades' },
      },
      sections: [
        {
          h: 'Una promotora que también participa con su propio capital',
          p: [
            'En Purple Balcony no nos limitamos a presentar oportunidades inmobiliarias. Desarrollamos los proyectos, gestionamos la rehabilitación y nos encargamos de su comercialización.',
            'Además, aportamos capital propio a cada operación. La actividad que da origen al resultado económico es, por tanto, la misma en la que participan nuestros inversores, aunque las condiciones económicas de cada parte pueden ser diferentes.',
            'Por ejemplo, cuando una vivienda necesita una intervención adicional, somos nosotros quienes gestionamos la contratación del proveedor.',
            'El asociado no pasa a formar parte de ese contrato por el mero hecho de invertir en el proyecto. El coste de los trabajos influye en el resultado de la operación, que se distribuye según las condiciones pactadas.',
          ],
        },
        {
          h: 'Un contrato que define el alcance de tu compromiso económico',
          p: [
            'La asociación en participación está regulada en Portugal por el Decreto-Lei 231/81, de 28 de julio.',
            'Su artículo 25.4 establece que, como regla general, la participación en las pérdidas se limita al valor aportado. El artículo 25.1 admite un régimen diferente y el artículo 23.2 exige prueba escrita para las cláusulas que establezcan responsabilidad ilimitada o excluyan la participación en las pérdidas.',
            'Antes de firmar el contrato de tu proyecto, puedes revisar el importe de tu aportación, los criterios de reparto y las condiciones de responsabilidad.',
            'Cuando un mismo contrato comprende varios ejercicios, el artículo 25.7 contempla la deducción de pérdidas anteriores de los beneficios posteriores, dentro del límite de responsabilidad del asociado.',
            'Esto no implica compensar automáticamente resultados de proyectos independientes.',
          ],
          // Shown only while guide 8 is live in this environment.
          guideCta: { n: 8, label: 'Conoce cómo participar en nuestros proyectos' },
        },
        {
          h: 'Conoce la actividad inmobiliaria que hay detrás de tu inversión',
          p: [
            'El historial de una promotora permite conocer el tipo de operaciones que desarrolla y cómo transforma los inmuebles.',
            'En Purple Balcony puedes explorar las oportunidades de inversión y conocer nuestra actividad antes de participar. Cada proyecto tiene sus propias condiciones y su resultado se determina al cerrar las cuentas de la operación.',
            'Los resultados pasados no garantizan resultados futuros. El capital permanece invertido hasta la liquidación conforme al contrato y puedes perder parte o la totalidad de tu aportación.',
            'No se trata de un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, el modelo tampoco se encuentra dentro del régimen de crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿El asociado puede perder más de lo que invirtió?', 'La regla general del artículo 25.4 limita las pérdidas al valor aportado. La ley contempla excepciones contractuales, incluida la responsabilidad ilimitada cuya prueba requiere constancia escrita. Debes comprobar qué establece tu contrato.'],
        ['Si aumenta el coste de la obra, ¿tengo que aportar más dinero?', 'Un sobrecoste no genera por sí solo una obligación de aportar más dinero. El alcance de tu compromiso económico depende de las condiciones de aportación y responsabilidad de tu contrato.'],
        ['¿Purple Balcony también aporta dinero al proyecto?', 'Sí. Invertimos capital propio en cada proyecto que desarrollamos. Las condiciones de participación de la promotora y del asociado pueden ser distintas.'],
        ['¿Tengo que responder frente a los proveedores de la obra?', 'Purple Balcony gestiona la contratación de los proveedores. La participación como asociado no te convierte por sí sola en parte de esos contratos, sin perjuicio de las obligaciones personales que puedas haber asumido o de otras normas aplicables.'],
        ['¿Cómo se tienen en cuenta las pérdidas de ejercicios anteriores?', 'El artículo 25.7 prevé su deducción de los beneficios posteriores correspondientes al mismo contrato, dentro del límite de responsabilidad del asociado.'],
        ['¿La aportación de capital propio de Purple Balcony garantiza mi inversión?', 'No. Nuestra participación económica en el proyecto no garantiza la recuperación de tu capital ni una rentabilidad determinada.'],
      ],
      closing: {
        h: 'Descubre las oportunidades de Purple Balcony',
        p: 'Si te interesa participar en la transformación de un inmueble junto a una promotora que también invierte capital propio, descubre las oportunidades de Purple Balcony.',
        p2: 'Conoce la operación inmobiliaria que hay detrás de cada proyecto y consulta las condiciones que definen tu aportación y tu participación en su resultado.',
        links: CTA,
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 21: asociación en participación. Artículo 23.2: prueba escrita de determinadas cláusulas contractuales. Artículo 25.1: régimen de participación en ganancias y pérdidas. Artículo 25.4: límite general de participación en las pérdidas. Artículo 25.7: compensación entre ejercicios del mismo contrato. Artículo 26: obligaciones del asociante.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
        { label: 'Purple Balcony', detail: 'Información institucional, modelo de inversión, oportunidades y aplicación.' },
      ],
    },
  },
  {
    n: 12,
    // Editorial slug (the cluster plan had salida-anticipada; never published). The search intent lives in the
    // description and the FAQs.
    slug: 'horizonte-inversion-inmobiliaria',
    event: 88950,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'El valor del tiempo en una inversión inmobiliaria',
      // 161 characters, approved expressly as written.
      description: 'Conoce cuánto tiempo permanece comprometido tu capital en Purple Balcony, cómo elegir el horizonte de tu inversión y qué condiciones de salida prevé el contrato.',
      h1: 'De la compra a la venta: una inversión con su propio ritmo',
      intro: [
        'Invertir con Purple Balcony significa participar en una operación inmobiliaria que tiene su propio horizonte temporal, desde la adquisición del inmueble hasta su venta y liquidación.',
        'Nuestros contratos se celebran por un plazo determinado y no ofrecen una retirada anticipada ordinaria del capital. Por eso, la duración prevista es una de las condiciones que puedes valorar antes de elegir un proyecto.',
        'Imagina que encuentras una vivienda con potencial de transformación. Adquirirla, rehabilitarla y comercializarla requiere tiempo, y esas etapas son las que dan contenido a la inversión.',
        'Nosotros nos encargamos de desarrollar la operación mientras tú participas en su resultado económico mediante un contrato de asociación en participación.',
        'Conocer el recorrido del proyecto te permite entender por qué la aportación permanece vinculada a la actividad inmobiliaria hasta su liquidación y distinguir ese momento del calendario inicialmente previsto.',
      ],
      sections: [
        {
          h: 'Tu capital participa en un ciclo inmobiliario completo',
          p: [
            'En Purple Balcony desarrollamos proyectos de compra, rehabilitación y venta de inmuebles. Antes de participar, puedes consultar la duración prevista y las condiciones de cada oportunidad.',
            'Una vez realizada tu aportación, no tienes que dirigir la obra ni gestionar personalmente la venta de la vivienda.',
            'Durante la rehabilitación, los informes mensuales permiten conocer los avances del proyecto.',
            'Cuando se vende el inmueble, cerramos las cuentas de la operación y calculamos la liquidación correspondiente a tu participación.',
            'El plazo estimado sirve para entender el horizonte de la inversión, pero no equivale a una fecha garantizada de pago. Tanto la duración efectiva como el resultado económico pueden variar respecto de lo previsto.',
          ],
          cycle: {
            title: 'De una oportunidad inmobiliaria a una vivienda transformada',
            stages: [
              ['Adquisición', 'Identificación y compra del inmueble.'],
              ['Rehabilitación', 'Transformación del inmueble y seguimiento del proyecto.'],
              ['Comercialización y venta', 'Presentación de la vivienda rehabilitada al mercado.'],
              ['Liquidación', 'Cierre de cuentas y distribución del resultado contractual.'],
            ],
            claim: 'Tú participas en el proyecto. Nosotros gestionamos la transformación.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades' },
            notice: 'La duración y el resultado dependen de cada operación. El capital invertido no está garantizado.',
          },
        },
        {
          h: 'Elige un horizonte temporal que encaje con tus planes',
          p: [
            'La duración de un proyecto es una característica que puedes comparar al explorar nuestras oportunidades inmobiliarias.',
            'Si dos operaciones presentan horizontes distintos, conocer sus calendarios permite comprender cómo se distribuiría en el tiempo el compromiso de capital. Participar en proyectos con distintas duraciones no garantiza que las liquidaciones se produzcan en las fechas previstas.',
            'En la planificación de una inversión de este tipo, conviene considerar la posibilidad de que la operación necesite algunos meses adicionales.',
            'Los fondos reservados para emergencias o gastos con fecha comprometida requieren una disponibilidad que este modelo no ofrece.',
            'Purple Balcony no contempla una retirada anticipada ordinaria ni ofrece un mecanismo habitual para vender tu posición a otro inversor.',
          ],
          // Shown only while guide 8 is live in this environment.
          guideCta: { n: 8, label: 'Conoce cómo participar en nuestros proyectos' },
        },
        {
          h: 'Qué prevé el contrato cuando cambian las circunstancias',
          p: [
            'El artículo 30.1 del Decreto-Lei 231/81, de 28 de julio, permite la resolución unilateral anticipada de contratos de plazo determinado por justa causa.',
            'Si esta deriva de una conducta dolosa o culposa de una parte, el artículo 30.2 prevé la indemnización por los perjuicios causados por la extinción. No equivale a un derecho ordinario de retirada.',
            'El artículo 28 contempla reglas específicas en caso de fallecimiento. Con carácter general, los herederos pueden declarar la extinción dentro de los 90 días siguientes, salvo estipulación contractual distinta, acuerdo aplicable o régimen especial previsto en la ley.',
            'El capital no está garantizado: puedes perder parte o la totalidad de la aportación.',
            'No es un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se enmarca en el crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
        },
      ],
      faqs: [
        ['¿Puedo salir de mi inversión antes de que termine el proyecto?', 'Purple Balcony no contempla una retirada anticipada ordinaria. La ley prevé la resolución unilateral por justa causa en determinadas circunstancias, que deben valorarse conforme al contrato y a la legislación aplicable.'],
        ['¿Puedo vender mi posición a otro inversor?', 'Nuestro modelo no ofrece un mecanismo ordinario de cesión o reventa de la posición. Cualquier supuesto excepcional debe examinarse conforme a las cláusulas contractuales y a la legislación aplicable.'],
        ['¿Y si necesito disponer del dinero antes de la liquidación?', 'El capital permanece comprometido hasta la liquidación conforme al contrato. La necesidad personal de disponer de dinero no genera por sí sola un derecho de retirada anticipada.'],
        ['¿Cuándo se liquida mi inversión inmobiliaria?', 'Después de la venta del inmueble y del cierre de cuentas del proyecto. El importe depende del resultado y del contrato, por lo que la recuperación íntegra del capital no está garantizada.'],
        ['¿Qué sucede con mi participación en caso de fallecimiento?', 'El artículo 28 del Decreto-Lei 231/81 contempla, como regla general, la posibilidad de que los herederos declaren la extinción dentro de los 90 días siguientes al fallecimiento. Deben comprobarse las condiciones del contrato y las excepciones legales. Ese plazo no constituye una fecha de pago garantizada.'],
        ['¿Puedo participar en proyectos con diferentes duraciones?', 'Puedes consultar y comparar los horizontes temporales de las oportunidades disponibles. Cada operación tiene sus condiciones y su calendario puede variar, por lo que no se garantiza la disponibilidad del dinero en una fecha concreta.'],
      ],
      closing: {
        h: 'Encuentra tu próxima oportunidad inmobiliaria',
        p: 'Explora las oportunidades inmobiliarias de Purple Balcony y conoce el recorrido previsto de cada proyecto.',
        p2: 'Puedes consultar su duración, las condiciones de participación y el contrato antes de aportar capital. Así podrás comprender cómo se desarrolla la operación inmobiliaria y valorar su horizonte temporal junto con sus posibles resultados y riesgos.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Consultar las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo de inversión' },
          { href: 'https://app.purplebalcony.com/', label: 'Acceder al área del inversor' },
        ],
        // Shown only while guide 7 is live in this environment.
        guideLinks: [{ n: 7, label: 'Descubre cómo seguimos la evolución de cada rehabilitación' }],
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 27: causas de extinción de la asociación en participación. Artículo 28: reglas aplicables en caso de fallecimiento. Artículo 30.1: resolución unilateral anticipada por justa causa. Artículo 30.2: indemnización cuando la causa de extinción deriva de una conducta dolosa o culposa.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión y aplicación.' },
      ],
    },
  },
  {
    n: 13,
    // Editorial slug (the cluster plan had riesgos-y-como-los-gestionamos; never published). The search intent
    // ("riesgos") lives in the description and the first FAQ.
    slug: 'gestion-proyectos-inmobiliarios',
    event: 88951,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'El oficio inmobiliario detrás de cada inversión',
      description: 'Descubre cómo Purple Balcony gestiona sus proyectos inmobiliarios en Portugal, qué riesgos implica la asociación en participación y cómo se informa al inversor.',
      h1: 'El trabajo que convierte un inmueble en una oportunidad',
      intro: [
        'En Purple Balcony desarrollamos proyectos de compra, rehabilitación y venta de inmuebles, en los que también participamos con capital propio.',
        'Cada operación conlleva riesgos relacionados con la ejecución de la obra, las condiciones del mercado, la disponibilidad del capital y la situación de la propia promotora.',
        'Nuestro conocimiento de la zona, el seguimiento de la rehabilitación y la rendición de cuentas forman parte de la manera en que gestionamos e informamos sobre los proyectos.',
        'Detrás de una vivienda rehabilitada hay decisiones que empiezan mucho antes de que llegue al mercado. Adquirir el inmueble, coordinar su transformación y comercializarlo son tareas que asumimos como promotora.',
        'Tú puedes participar en el resultado económico de esa actividad mediante un contrato de asociación en participación. Conocer el trabajo que hay detrás de cada oportunidad permite entender tanto su potencial como las circunstancias que pueden afectar a su resultado.',
      ],
      sections: [
        {
          h: 'Conocer el lugar donde empieza cada proyecto',
          p: [
            'Nuestra actividad se desarrolla en la Margem Sul, la orilla sur del Tajo, donde trabajamos desde 2019.',
            'La experiencia en una zona concreta permite conocer el entorno en el que se adquieren, rehabilitan y comercializan los inmuebles.',
            'No se trata únicamente de transformar una vivienda, sino de entender el mercado al que se dirige una vez terminada.',
            'La evolución de ese mercado sigue siendo uno de los factores que condicionan el resultado de la operación.',
            'Por ejemplo, una vivienda rehabilitada puede necesitar más tiempo para encontrar comprador o venderse por un importe inferior al previsto.',
            'El conocimiento local aporta contexto a la gestión inmobiliaria, pero no permite garantizar el precio ni el momento de la venta.',
          ],
        },
        {
          h: 'Una rehabilitación que puedes seguir mientras toma forma',
          p: [
            'Cuando un inmueble entra en rehabilitación, el presupuesto y el calendario pueden verse afectados por dificultades que surjan durante los trabajos.',
            'En Purple Balcony gestionamos la ejecución de la obra y mantenemos informado al inversor sobre su evolución.',
            'El día 1 de cada mes, durante la rehabilitación, enviamos un informe por correo electrónico y lo dejamos disponible en el área del inversor.',
            'Incluye un resumen, los próximos pasos, los desafíos del periodo y un mensaje del gestor del proyecto.',
            'Si surge una dificultad, ese seguimiento permite conocerla y entender cómo evoluciona la operación.',
            'Los informes complementan la obligación de información del asociante prevista en el artículo 26 del Decreto-Lei 231/81, de 28 de julio. No evitan por sí mismos los sobrecostes o retrasos.',
          ],
        },
        {
          h: 'Compartimos la actividad inmobiliaria y rendimos cuentas',
          p: [
            'Aportamos capital propio a cada proyecto que desarrollamos. Nuestra participación económica está vinculada a la operación, aunque las condiciones de la promotora y del asociado pueden ser distintas.',
            'También existe el riesgo de que Purple Balcony tenga dificultades para cumplir sus obligaciones.',
            'Antes de invertir, puedes consultar la duración prevista y las condiciones contractuales.',
            'El modelo no ofrece una retirada anticipada ordinaria: el capital permanece comprometido hasta la liquidación conforme al contrato.',
            'Tras la venta cerramos las cuentas, cuya rendición regula el artículo 31 del Decreto-Lei 231/81.',
            'El capital no está garantizado y puedes perder parte o la totalidad de tu aportación.',
            'No es un depósito bancario ni está cubierto por el Fondo de Garantía de Depósitos portugués. Según el encuadre comunicado por Purple Balcony, tampoco se enmarca en el crowdfunding regulado por el Reglamento (UE) 2020/1503.',
          ],
          // Reusable institutional block (src/content/pillars.js), before the FAQs.
          pillars: true,
        },
      ],
      faqs: [
        ['¿Qué riesgos tiene invertir con Purple Balcony?', 'Los principales están relacionados con los retrasos y sobrecostes de obra, el precio y el plazo de venta, la falta de liquidez anticipada y la capacidad de Purple Balcony para cumplir sus obligaciones. El resultado depende de la operación y el contrato.'],
        ['¿Cuál es el peor escenario para mi aportación?', 'Puedes perder la totalidad del capital aportado. El artículo 25.4 del Decreto-Lei 231/81 establece como regla general ese límite de pérdidas, aunque la ley admite excepciones contractuales, incluida la responsabilidad ilimitada cuya prueba exige constancia escrita. Debes revisar el contrato.'],
        ['¿Purple Balcony también arriesga su propio capital?', 'Sí. Invertimos capital propio en cada proyecto que desarrollamos. Esto no significa que las condiciones económicas de todas las partes sean idénticas ni constituye una garantía para el inversor.'],
        ['¿Cómo conozco las dificultades de la rehabilitación?', 'Durante la obra recibes un informe el día 1 de cada mes. El apartado de desafíos comunica las dificultades del periodo, junto con los avances y los próximos pasos.'],
        ['¿Qué aporta repartir el capital entre varios proyectos?', 'Participar en varias operaciones puede reducir la concentración en un único inmueble. Sin embargo, no elimina los riesgos compartidos por los proyectos, como los del mercado o los de la propia promotora, ni proporciona liquidez inmediata.'],
        ['¿Qué información puedo revisar antes de invertir?', 'Puedes consultar las características de cada oportunidad, la duración prevista y las condiciones del contrato. La disponibilidad futura del capital y el riesgo de pérdida son aspectos que forman parte de esa revisión.'],
      ],
      closing: {
        h: 'Descubre el potencial de nuestros próximos proyectos',
        p: 'Cada proyecto inmobiliario comienza con una oportunidad de transformación. Descubre los inmuebles que desarrollamos en Purple Balcony, conoce sus condiciones y el trabajo que realizamos como promotora.',
        p2: 'Entender cómo se genera el resultado, cómo participamos y cómo informamos sobre la operación permite valorar una oportunidad inmobiliaria con una visión más completa.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar el blog de Purple Balcony' },
        ],
        // Shown only while guide 8 is live in this environment.
        guideLinks: [{ n: 8, label: 'Conoce cómo participar en nuestros proyectos' }],
      },
      sourcesTitle: 'Fuentes jurídicas e institucionales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículo 21: asociación en participación. Artículo 23.2: prueba escrita de determinadas cláusulas sobre pérdidas y responsabilidad. Artículo 25.4: límite general de participación en las pérdidas. Artículo 26: obligaciones del asociante. Artículo 31: rendición de cuentas.' },
        { label: 'Reglamento (UE) 2020/1503', detail: 'Referencia del aviso legal común del clúster.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión y blog.' },
      ],
    },
  },
  {
    n: 14,
    slug: 'como-tributan-los-rendimientos',
    event: 88952,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'El rendimiento inmobiliario y su dimensión fiscal',
      description: 'Conoce cómo tributan en el IRS portugués los rendimientos de una asociación en participación: categoría E, retención del 28 %, capital y declaración fiscal.',
      h1: 'Del resultado del proyecto al rendimiento que recibes',
      intro: [
        'Cuando un proyecto inmobiliario de Purple Balcony genera una ganancia para el asociado, ese rendimiento se encuadra en la categoría E del IRS portugués y, en el régimen general, está sujeto a una retención del 28 %.',
        'La restitución de tu aportación original no constituye por sí misma un rendimiento.',
        'Esta guía se dirige a personas físicas residentes fiscales en Portugal continental que invierten fuera de una actividad empresarial o profesional.',
        'La transformación de una vivienda tiene una dimensión económica que se concreta al cerrar las cuentas de la operación. Nosotros gestionamos la compra, la rehabilitación y la venta del inmueble, mientras tú participas en el resultado según las condiciones del contrato.',
        'Conocer de antemano cómo se distingue el capital del rendimiento y cómo interviene el impuesto permite comprender mejor las cifras de una liquidación inmobiliaria y las obligaciones fiscales que pueden acompañarla.',
      ],
      sections: [
        {
          h: 'La diferencia entre tu aportación y el rendimiento del proyecto',
          p: [
            'Cuando finaliza una operación, el importe que corresponde al asociado se determina conforme al contrato y a las cuentas del proyecto.',
            'Si existe una ganancia y se restituye íntegramente la aportación, la liquidación distingue ambos conceptos.',
            'El artículo 5.2.l del Código del IRS, consultado en el Portal das Finanças el 1 de diciembre de 2026, clasifica los rendimientos de la asociación en participación como rentas de capital de la categoría E.',
            'Imagina una aportación de 1.000 € y una ganancia bruta hipotética de 100 €. En este ejemplo, los 1.000 € corresponden a la restitución del capital y los 100 € al rendimiento sujeto a tributación.',
            'Es una ilustración fiscal, no una previsión de resultados. El capital invertido no está garantizado y la operación puede generar pérdidas.',
          ],
          // Shown only while guide 9 is live in this environment.
          guideCta: { n: 9, label: 'Conoce cómo se cierra una operación inmobiliaria' },
        },
        {
          h: 'Del rendimiento bruto al importe que recibes',
          p: [
            'El artículo 71.1.a del Código del IRS establece la retención liberatoria general del 28 % para los rendimientos de capital obtenidos en Portugal y pagados por entidades con el nexo territorial y la contabilidad organizada exigidos por la norma.',
            'Conforme al artículo 7.3.a.2, los rendimientos de esta modalidad tributan cuando se ponen a disposición del asociado.',
            'En el funcionamiento descrito por Purple Balcony, nosotros practicamos la retención correspondiente y entregamos el impuesto a la administración tributaria.',
            'Siguiendo el ejemplo anterior, sobre los 100 € de ganancia se retienen 28 €. El rendimiento neto es de 72 € y, si se devuelve íntegramente el capital, el importe recibido asciende a 1.072 €.',
            'Las tasas y el tratamiento pueden variar en situaciones fiscales distintas.',
          ],
          // Static illustrative settlement; its figures come from the shared calculation (src/lib/liquidation.js).
          settlement: {
            label: 'Ejemplo ilustrativo',
            title: 'Del capital al rendimiento neto',
            contributedCapital: 1000,
            grossIncome: 100,
            scenario: { type: 'illustrative', taxResidence: 'Portugal continental', taxpayerType: 'individual', taxContext: 'general withholding regime' },
            disclaimer: 'Ejemplo fiscal hipotético con restitución íntegra del capital y retención del 28 %. No representa una rentabilidad prevista ni garantizada. El impuesto definitivo puede variar si se opta por el englobamento.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          },
        },
        {
          h: 'Una retención definitiva o la opción de integrar los rendimientos',
          p: [
            'Si mantienes la tributación liberatoria, el rendimiento sujeto a retención definitiva normalmente no debe incluirse en el Anexo E.',
            'Esto no significa que estés dispensado de presentar la declaración anual: esa obligación depende de tu situación y de las condiciones del artículo 58.',
            'Los artículos 71.9 y 71.10 permiten optar por el englobamento, es decir, integrar los rendimientos en el cálculo general del IRS.',
            'La retención pasa a ser un pago a cuenta, y el artículo 22.5 exige incluir los demás rendimientos de la misma categoría.',
            'El artículo 40-A contempla considerar únicamente el 50 % del rendimiento elegible si se opta por englobar, la entidad pagadora tiene sede o dirección efectiva portuguesa, está sujeta y no exenta de IRC y los rendimientos distribuidos han tributado efectivamente.',
            'Su aplicación requiere comprobar las condiciones, no es automática.',
          ],
        },
      ],
      faqs: [
        ['¿Pago IRS sobre el capital que me devuelven?', 'La mera restitución de la aportación original no constituye rendimiento de capital. En una liquidación con ganancia, el rendimiento se distingue del principal; otras operaciones, como una cesión, pueden tener un tratamiento diferente.'],
        ['¿Quién entrega el impuesto al Estado?', 'En el régimen ordinario descrito para Purple Balcony, la entidad pagadora practica la retención sobre el rendimiento y la ingresa ante la administración tributaria portuguesa.'],
        ['¿Tengo que declarar los rendimientos en el Anexo E?', 'Según el Portal das Finanças, normalmente se incluyen cuando no hubo retención o cuando eliges el englobamento. No incluir un rendimiento sometido a retención definitiva no implica quedar exento de presentar la declaración anual.'],
        ['¿Englobar significa pagar impuestos únicamente sobre la mitad de la ganancia?', 'No necesariamente. El artículo 40-A.3 permite considerar el 50 % del rendimiento cuando se cumplen sus requisitos. No significa una reducción automática del impuesto final ni confirma que todos los proyectos reúnan esas condiciones.'],
        ['¿Se aplican estas mismas reglas si vivo fuera de Portugal continental?', 'No necesariamente. La residencia fiscal, los regímenes regionales y los convenios internacionales pueden modificar el tratamiento. Las inversiones realizadas mediante sociedades también requieren un análisis distinto.'],
        ['¿Cómo se tratan los impuestos si el proyecto termina con pérdidas?', 'Si no existe un rendimiento positivo distribuido, no hay una ganancia sobre la que aplicar la retención ilustrada. El posible tratamiento fiscal de una pérdida exige un análisis separado y no implica automáticamente una deducción en el IRS.'],
      ],
      closing: {
        h: 'Conoce la dimensión económica de tu próxima inversión',
        p: 'Explora las oportunidades inmobiliarias de Purple Balcony y conoce las condiciones de cada proyecto antes de participar.',
        p2: 'En las siguientes guías explicamos la retención, el Anexo E, el englobamento, las pérdidas, los documentos fiscales y la inversión a través de sociedades. Consulta con tu profesional fiscal qué tratamiento corresponde a tu situación.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each guide / the calculator is live in this environment.
        guideLinks: [
          { n: 8, label: 'Descubre cómo participar en nuestros proyectos' },
          { n: 15, label: 'Cómo funciona la retención del IRS' },
          { n: 16, label: 'Tu inversión en la declaración anual' },
          { n: 17, label: 'Retención definitiva o englobamento' },
          { n: 19, label: 'Los documentos de tu inversión' },
          { n: 20, label: 'Invertir a través de una empresa' },
        ],
        toolLink: 'Explora un ejemplo de liquidación inmobiliaria',
      },
      sourcesTitle: 'Fuentes fiscales',
      sourcesNote: 'Normativa consultada en el Portal das Finanças el 1 de diciembre de 2026.',
      sources: [
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5.2.l: rendimientos de capital de categoría E. Artículo 7.3.a.2: momento de tributación. Artículo 22.5: englobamento de los rendimientos de la misma categoría. Artículo 40-A.3: consideración del 50 % del rendimiento elegible. Artículo 58: dispensa de presentación de la declaración. Artículo 71: retención liberatoria del 28 % y opción por el englobamento (71.9 y 71.10).' },
        { label: 'Portal das Finanças', detail: 'Información sobre el tratamiento declarativo de los rendimientos de capital.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    n: 15,
    slug: 'retencion-del-28',
    event: 88953,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Cuando la inversión se convierte en rendimiento',
      description: 'Descubre cómo se calcula la retención del 28 % del IRS en Portugal, quién la ingresa y cuánto recibes al liquidar una inversión por asociación en participación.',
      h1: 'La última cuenta de un proyecto inmobiliario',
      intro: [
        'Cuando un proyecto de Purple Balcony genera una ganancia para el asociado, la retención general del IRS es del 28 % sobre ese rendimiento, no sobre la restitución de la aportación original.',
        'En el modelo que desarrollamos, la entidad pagadora practica la retención y entrega el impuesto a la administración tributaria portuguesa.',
        'Esta guía se centra en personas físicas residentes fiscales en Portugal continental que invierten fuera de su actividad empresarial o profesional.',
        'Después de adquirir, rehabilitar y vender un inmueble llega el momento de cerrar las cuentas de la operación.',
        'La liquidación permite distinguir el capital que se restituye, el resultado económico que corresponde al asociado y la retención fiscal aplicable.',
        'Comprender estas cifras antes de participar en un proyecto te ayuda a interpretar la diferencia entre el rendimiento bruto y el importe que puedes recibir al finalizar la inversión.',
      ],
      sections: [
        {
          h: 'El momento en que las cuentas del proyecto se hacen definitivas',
          p: [
            'En Purple Balcony gestionamos la liquidación del proyecto y, conforme a nuestro procedimiento fiscal, practicamos la retención sobre el rendimiento que corresponde al asociado.',
            'El artículo 5.2.l del Código del IRS clasifica estos rendimientos en la categoría E.',
            'El artículo 71.1.a, consultado en el Portal das Finanças el 1 de diciembre de 2026, establece la tasa liberatoria general del 28 % para los rendimientos de capital de fuente portuguesa pagados por entidades que cumplen los requisitos territoriales y de contabilidad organizada.',
            'El artículo 7.3.a.2 sitúa la tributación cuando el rendimiento se pone a disposición del asociado, normalmente durante la liquidación.',
            'No tiene por qué coincidir con la fecha de recepción bancaria. La restitución del principal queda fuera de este cálculo.',
          ],
          // Shown only while guide 9 is live in this environment.
          guideCta: { n: 9, label: 'Conoce cómo se liquida un proyecto inmobiliario' },
        },
        {
          h: 'Tres liquidaciones, una misma forma de entender las cifras',
          p: [
            'Para visualizar el funcionamiento de la retención, consideremos tres casos hipotéticos en los que se restituye íntegramente la aportación y se aplica la tasa general del 28 % a la ganancia bruta.',
            'Con una aportación de 1.000 € y un rendimiento de 100 €, la retención es de 28 €. El rendimiento después de retención es de 72 € y el importe recibido, de 1.072 €.',
            'Con 5.000 € aportados y 500 € de rendimiento, se retienen 140 €. Recibes 5.360 €, incluidos 360 € de rendimiento después de retención.',
            'Con 10.000 € aportados y 1.000 € de rendimiento, se retienen 280 €. El importe recibido es de 10.720 €, incluidos 720 € de rendimiento después de retención.',
            'Son ejemplos exclusivamente fiscales, no resultados reales ni previsiones de rentabilidad. El capital no está garantizado y la operación puede generar pérdidas.',
          ],
          // Same component as guide 14 in presets mode: the selector only switches between these fixed examples.
          settlement: {
            label: 'Ejemplo ilustrativo',
            title: 'Así se compone una liquidación',
            examples: [
              { id: 'example-1000', contributedCapital: 1000, grossIncome: 100 },
              { id: 'example-5000', contributedCapital: 5000, grossIncome: 500 },
              { id: 'example-10000', contributedCapital: 10000, grossIncome: 1000 },
            ],
            initial: 'example-5000',
            scenario: { type: 'illustrative', taxResidence: 'Portugal continental', taxpayerType: 'individual', taxContext: 'general withholding regime' },
            disclaimer: 'Ejemplo fiscal hipotético con restitución íntegra del capital y retención del 28 %. No representa una rentabilidad prevista ni garantizada. El impuesto definitivo puede variar según el régimen fiscal aplicable.',
            tableNote: 'Ejemplos hipotéticos con restitución íntegra del principal. No representan resultados históricos ni previstos.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          },
        },
        {
          h: 'La información fiscal que acompaña a tu rendimiento',
          p: [
            'La liquidación y la documentación fiscal permiten distinguir lo que has recibido de lo que se ha retenido.',
            'El artículo 119.1.b del Código del IRS establece, como regla general, la entrega de un documento acreditativo de los rendimientos y retenciones del año anterior hasta el 20 de enero.',
            'Sin embargo, su apartado 3 dispone que, para residentes con rendimientos sujetos a las tasas del artículo 71, dicho documento se emite a solicitud expresa de quienes pretendan optar por el englobamento.',
            'Si eliges esa opción, los artículos 71.9 y 71.10 establecen que la retención pasa a ser un pago a cuenta del impuesto definitivo.',
            'Según tu situación fiscal y el cálculo global del IRS, podría resultar una devolución, un importe adicional a pagar o ningún saldo adicional.',
            'No se garantiza recuperar parte de la retención.',
          ],
        },
      ],
      faqs: [
        ['¿La retención del 28 % se aplica sobre todo lo que recibo?', 'No. En el supuesto descrito, se aplica sobre el rendimiento bruto sujeto a tributación, no sobre la mera restitución de la aportación original.'],
        ['¿Tengo que ingresar personalmente ese 28 %?', 'En el régimen ordinario descrito, la entidad pagadora de Purple Balcony practica la retención y la ingresa ante la administración tributaria. Esto no sustituye las demás obligaciones fiscales que puedan corresponderte.'],
        ['¿Se retiene el IRS cuando hago mi aportación?', 'No por el mero hecho de aportar capital. El artículo 7.3.a.2 vincula la tributación de estos rendimientos a su puesta a disposición del asociado.'],
        ['¿Puedo recuperar una parte del impuesto retenido?', 'Si optas por el englobamento, la retención se computa como pago a cuenta. El resultado depende del cálculo completo de tu IRS y no implica necesariamente una devolución.'],
        ['¿Dónde puedo consultar el importe retenido?', 'Puedes solicitar a la entidad pagadora el documento acreditativo de rendimientos y retenciones. Para residentes sujetos a las tasas del artículo 71 que quieran optar por el englobamento, el artículo 119.3 prevé su emisión a solicitud expresa.'],
        ['¿El importe después de retención es siempre mi resultado fiscal definitivo?', 'Solo cuando corresponde aplicar la tributación liberatoria definitiva. Si optas por el englobamento o estás sujeto a otro régimen, el impuesto final puede ser distinto.'],
      ],
      closing: {
        h: 'Descubre las oportunidades detrás de cada inversión',
        p: 'Conocer el funcionamiento de una liquidación te permite entender mejor la dimensión económica de cada oportunidad inmobiliaria.',
        p2: 'Explora los proyectos de Purple Balcony y sus condiciones de participación. En nuestras guías fiscales encontrarás también información sobre la declaración del IRS y el englobamento, para revisar con tu profesional fiscal qué tratamiento corresponde a tu situación.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while guide 14 / the calculator are live in this environment.
        guideLinks: [
          { n: 14, label: 'Descubre cómo tributan los rendimientos de tu inversión' },
          { n: 16, label: 'Cómo declarar los rendimientos inmobiliarios' },
          { n: 17, label: 'El englobamento de los rendimientos' },
          { n: 19, label: 'Cómo solicitar el certificado de rendimientos' },
        ],
        toolLink: 'Explora un ejemplo de liquidación inmobiliaria',
      },
      sourcesTitle: 'Fuentes fiscales',
      sourcesNote: 'Normativa consultada en el Portal das Finanças el 1 de diciembre de 2026.',
      sources: [
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5.2.l: rendimientos del asociado como rendimientos de capital de categoría E. Artículo 7.3.a.2: tributación cuando el rendimiento se pone a disposición del asociado. Artículo 71: tasa liberatoria general del 28 % (71.1.a), aplicación sobre los rendimientos brutos (71.8), opción por el englobamento (71.9) y retención como pago a cuenta (71.10). Artículo 119: documento acreditativo de rendimientos y retenciones (119.1.b) y su emisión a solicitud expresa (119.3).' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    n: 16,
    slug: 'anexo-e-codigo-e10',
    event: 88954,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Tu inversión inmobiliaria en las cuentas del año',
      description: 'Descubre cómo declarar los rendimientos de una asociación en participación en el IRS portugués: Anexo E, cuadro 4B, código E10 y opción por el englobamento.',
      h1: 'Cuando el resultado de tu inversión llega a la declaración anual',
      intro: [
        'Si los rendimientos de tu inversión con Purple Balcony han quedado sujetos a la retención liberatoria del IRS y no optas por el englobamento, normalmente no necesitas incluirlos en el Anexo E.',
        'Si eliges integrar esos rendimientos en el cálculo general del impuesto, el cuadro 4B y el código E10 permiten identificarlos en la declaración portuguesa.',
        'Esta guía se dirige a personas físicas residentes fiscales en Portugal continental que invierten fuera de su actividad empresarial o profesional.',
        'La venta de un inmueble rehabilitado marca el cierre económico de una operación.',
        'A partir de las cuentas del proyecto puedes distinguir el capital restituido, el rendimiento bruto y el impuesto retenido. Esos conceptos también son importantes cuando llega el momento de preparar tu declaración anual.',
        'Conocer el recorrido de los datos desde la liquidación hasta el IRS te ayuda a entender qué información necesitas y cómo revisarla con tu profesional fiscal.',
      ],
      sections: [
        {
          h: 'Una decisión fiscal que se revisa cada año',
          p: [
            'En el régimen general, la retención liberatoria permite que el rendimiento quede gravado sin incorporarlo al cálculo general del IRS.',
            'Esto no significa que estés dispensado de presentar la declaración anual por el resto de tus ingresos.',
            'Los artículos 71.9 y 71.10 del Código del IRS contemplan la opción por el englobamento, en cuyo caso la retención practicada se convierte en un pago a cuenta.',
            'La opción se ejerce en la declaración correspondiente a cada ejercicio.',
            'Según el artículo 22.5, elegirla implica integrar los rendimientos de la misma categoría en el alcance previsto por la ley, incluidos los intereses de depósitos que admitan esa opción.',
            'No es una decisión aislada para cada proyecto de Purple Balcony.',
          ],
          // Shown only while guide 15 is live in this environment.
          guideCta: { n: 15, label: 'Conoce cómo se calcula la retención del IRS' },
        },
        {
          h: 'De la liquidación inmobiliaria al cuadro 4B',
          p: [
            'El modelo del Anexo E, mantenido en vigor por la Portaria 104/2026/1, de 5 de marzo, identifica los rendimientos de capital de fuente portuguesa.',
            'Al preparar el Modelo 3 en el Portal das Finanças, añade el Anexo E cuando corresponda.',
            'Si declaras rendimientos en el cuadro 4A y eliges englobarlos, marca el campo 01 y añade los del 4B cuando proceda.',
            'Si solo tienes rendimientos de capital sujetos a las tasas liberatorias del artículo 71 y quieres englobarlos, completa el cuadro 4B conforme al punto 3 de la opción.',
            'En ese cuadro indica el NIF de la entidad pagadora que figura en tu documentación, el código E10, la identificación del titular, el rendimiento declarable y la retención efectivamente practicada.',
            'E10 identifica, entre otros, los rendimientos del asociado en una asociación en participación.',
          ],
          // Five-step reading aid, not a filing tool: no personal fields, nothing to generate or submit.
          numbered: {
            title: 'De tus rendimientos a la declaración anual',
            steps: [
              ['Consulta tu documentación fiscal', 'Identifica el rendimiento bruto, la retención y la entidad pagadora.'],
              ['Revisa la opción de englobamento', 'Considera también los demás rendimientos de capital del ejercicio.'],
              ['Accede al Modelo 3', 'Incorpora el Anexo E cuando corresponda.'],
              ['Identifica el cuadro 4B y el código E10', 'Introduce el rendimiento declarable y la retención efectiva.'],
              ['Comprueba la declaración', 'Revisa las condiciones fiscales aplicables con tu profesional antes de presentar el IRS.'],
            ],
            note: 'El campo 01 se refiere a la opción por el englobamento de los rendimientos del cuadro 4A. Cuando únicamente existen rendimientos sujetos a las tasas liberatorias del artículo 71 y se elige englobarlos, las instrucciones del formulario contemplan completar el cuadro 4B conforme al punto 3 de la opción.',
          },
        },
        {
          h: 'El importe que declaras y el impuesto ya retenido',
          p: [
            'Imagina el ejemplo de una aportación de 5.000 € restituida íntegramente, con 500 € de rendimiento bruto y 140 € de retención.',
            'Si optas por englobar sin aplicar la reducción del artículo 40-A, consignas 500 € de rendimiento y 140 € de retención.',
            'Si se cumplen todos los requisitos de ese artículo, el rendimiento elegible se declara al 50 %: 250 €, manteniendo los 140 € efectivamente retenidos.',
            'La reducción exige, entre otras condiciones, una entidad con sede o dirección efectiva en Portugal, sujeta y no exenta de IRC, un beneficiario residente y rendimientos distribuidos efectivamente tributados.',
            'Su aplicación a Purple Balcony debe confirmarse.',
            'El ejemplo es hipotético, no una previsión de resultados. Revisa los datos con el documento fiscal y las instrucciones aplicables al ejercicio.',
          ],
          // The 5.000 € example of guide 15 carried to table 4B; figures from the shared calculation (src/lib/liquidation.js).
          declaration: {
            label: 'Ejemplo ilustrativo',
            title: 'Tu inversión, del proyecto al IRS',
            example: { capital: 5000, grossIncome: 500 },
            scenariosTitle: 'Supuestos ilustrativos al optar por el englobamento',
            scenarios: [
              {
                id: 'aggregation-standard',
                label: 'Sin reducción del artículo 40-A',
                column: 'Sin reducción del art. 40-A',
                inclusionPct: 100,
                explanation: 'Se consigna el rendimiento bruto de 500 € y la retención de 140 €. No se incluye la devolución del capital como rendimiento.',
              },
              {
                id: 'aggregation-article-40a',
                label: 'Cumpliendo todos los requisitos del artículo 40-A',
                column: 'Si se cumplen todos sus requisitos',
                inclusionPct: 50,
                eligibilityConfirmedForPurpleBalcony: false,
                explanation: 'Se declara el 50 % del rendimiento elegible. La retención efectivamente practicada permanece íntegra. La aplicación de este régimen a Purple Balcony está pendiente de confirmación.',
              },
            ],
            // payerTaxId is never a number here: the payer's NIF comes from the investor's tax document.
            form: { title: 'Modelo 3 · Anexo E', section: 'Cuadro 4B', incomeCode: 'E10', holder: 'A', holderNote: 'El titular A se utiliza exclusivamente como ejemplo.', payerTaxId: 'Consultar el documento fiscal' },
            disclaimers: [
              'Representación visual exclusivamente didáctica. No es una captura oficial del Portal das Finanças ni un formulario válido para presentar el IRS. Los importes son hipotéticos.',
              'La restitución íntegra del capital se presupone únicamente para ilustrar el ejemplo. Los resultados de una inversión no están garantizados.',
            ],
            // Named, not linked: we never link to external sites.
            officialForm: 'Formulario oficial: Modelo 3, Anexo E, disponible en el Portal das Finanças.',
            tableNote: 'Ejemplo hipotético para residentes fiscales de Portugal continental que optan por el englobamento. La aplicación del artículo 40-A a Purple Balcony está pendiente de validación profesional.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          },
        },
      ],
      faqs: [
        ['¿Tengo que añadir el Anexo E si mantengo la retención definitiva?', 'No por ese rendimiento si no optas por englobarlo y se aplica la tributación liberatoria. Otros rendimientos pueden exigir el Anexo E y tu situación puede requerir presentar igualmente el Modelo 3.'],
        ['¿Qué código identifica mi rendimiento de asociación en participación?', 'El código E10 del Anexo E identifica, entre otros, los rendimientos del asociado en una asociación en participación. Cuando optas por englobar rendimientos sujetos a retención liberatoria, se utiliza en el cuadro 4B.'],
        ['¿Dónde encuentro el NIF de la entidad y las cantidades retenidas?', 'En el documento acreditativo de rendimientos y retenciones de la entidad pagadora. El artículo 119.3 prevé su emisión a solicitud expresa de los residentes que pretendan optar por el englobamento en el supuesto descrito.'],
        ['¿Tengo que declarar también los intereses de mis depósitos bancarios?', 'Si eliges el englobamento, debes incluir los restantes rendimientos de capital comprendidos en esa opción, incluidos los intereses de depósitos que puedan englobarse. Los rendimientos de fuente extranjera requieren revisar también el anexo correspondiente.'],
        ['¿Debo reducir también a la mitad la retención si se aplica el artículo 40-A?', 'No. La reducción afecta al rendimiento declarable que cumple los requisitos, no al impuesto efectivamente retenido. En el ejemplo, la retención sigue siendo de 140 €.'],
        ['¿Puedo elegir una opción diferente el próximo año?', 'La opción se ejerce para cada ejercicio fiscal. Las circunstancias personales y los demás rendimientos pueden variar, por lo que corresponde revisar el tratamiento de cada declaración anual.'],
      ],
      closing: {
        h: 'Conoce todas las dimensiones de tu inversión',
        p: 'Conocer el funcionamiento fiscal de una liquidación forma parte de comprender una inversión inmobiliaria.',
        p2: 'Explora las oportunidades de Purple Balcony y sus condiciones de participación. En nuestras guías encontrarás también información sobre las retenciones, el englobamento y la documentación fiscal, para preparar con tu profesional la revisión de los rendimientos de cada ejercicio.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each guide / the calculator is live in this environment (guide 19 does not exist yet).
        guideLinks: [
          { n: 14, label: 'Descubre cómo tributan los rendimientos inmobiliarios' },
          { n: 17, label: 'Cómo funciona el artículo 40-A' },
          { n: 19, label: 'Conoce la documentación fiscal de tu inversión' },
        ],
        toolLink: 'Explora un ejemplo de liquidación inmobiliaria',
      },
      sourcesTitle: 'Fuentes fiscales y oficiales',
      sourcesNote: 'Formulario, instrucciones y normativa consultados el 1 de diciembre de 2026.',
      sources: [
        { label: 'Modelo 3 del IRS, Anexo E, Portal das Finanças', detail: 'Cuadros 4A y 4B, opción por el englobamento (campos 01 y 02), código E10, identificación de la entidad pagadora y del titular, rendimientos y retenciones en la fuente.' },
        { label: 'Portaria 104/2026/1, de 5 de marzo, Diário da República', detail: 'Artículo 1.2.a: el modelo del Anexo E se mantiene en vigor y sus instrucciones se actualizan para la campaña.' },
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5.2.l: categoría E. Artículo 22.5: alcance del englobamento. Artículo 40-A, apartados 1 a 3: inclusión del 50 % del rendimiento elegible. Artículo 58: dispensa de presentación de la declaración. Artículo 71: tasa liberatoria (71.1.a), opción por el englobamento (71.9) y retención como pago a cuenta (71.10). Artículo 119.3: emisión del documento acreditativo a solicitud expresa.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    n: 17,
    slug: 'acumular-con-otros-ingresos',
    event: 88955,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Una inversión, distintas formas de tributar',
      description: 'Descubre cuándo puede convenir el englobamento en el IRS portugués, cómo funciona el artículo 40-A y qué implica integrar los demás rendimientos de capital.',
      h1: 'El rendimiento de tu inversión dentro de tus cuentas anuales',
      intro: [
        'El englobamento permite integrar los rendimientos de una inversión inmobiliaria en el cálculo general del IRS portugués, en lugar de mantener la retención definitiva del 28 %.',
        'En determinadas circunstancias, el artículo 40-A permite computar únicamente el 50 % del rendimiento elegible. La conveniencia de esta opción depende del conjunto de tus ingresos y de las condiciones fiscales aplicables.',
        'En Purple Balcony desarrollamos operaciones de adquisición, rehabilitación y venta de inmuebles. Cuando una operación genera un rendimiento para el asociado, conocer su tratamiento fiscal permite comprender mejor el resultado económico de la participación.',
        'Esta guía se centra en personas físicas residentes fiscales en Portugal continental que invierten fuera de su actividad empresarial o profesional.',
        'Veremos cómo se relacionan la retención, los tipos progresivos del IRS y la posible inclusión parcial del rendimiento, cuya aplicación concreta a Purple Balcony debe confirmarse.',
      ],
      sections: [
        {
          h: 'Dos maneras de integrar la fiscalidad en tu inversión',
          p: [
            'En el régimen general del artículo 71 del Código del IRS, los rendimientos de capital comprendidos en esta norma están sujetos a una retención liberatoria del 28 %.',
            'Si mantienes ese régimen, la retención tiene carácter definitivo para el rendimiento en cuestión. Si optas por el englobamento conforme a los apartados 9 y 10, el impuesto retenido pasa a ser un pago a cuenta.',
            'El rendimiento declarable se integra entonces en el cálculo progresivo del IRS.',
            'Según el artículo 68, en su redacción de noviembre de 2026, los tipos marginales generales van del 12,2 % al 48 %.',
            'El artículo 68-A prevé además tipos adicionales de solidaridad para determinados niveles de renta. El tipo marginal no es el tipo medio que grava todos tus ingresos.',
          ],
          // Reusable table from src/content/irs.js; the 34,6 % bracket is the one the example below uses.
          brackets: {
            irs: IRS_2026,
            highlightPct: EXAMPLE_MARGINAL_RATE_PCT,
            title: 'Tipos marginales generales del IRS portugués',
            caption: 'Tipos marginales generales del IRS, ejercicio 2026',
            note: 'Los tipos marginales se aplican progresivamente al rendimiento sujeto a tributación, no directamente sobre la totalidad del salario bruto. La tabla no incluye los tipos adicionales de solidaridad ni las particularidades de otros regímenes fiscales.',
            solidarityIntro: 'Tipos adicionales de solidaridad (artículo 68-A), en los supuestos previstos legalmente:',
            source: 'Código del IRS, artículos 68 y 68-A, Portal das Finanças',
          },
          // Shown only while guide 15 is live in this environment.
          guideCta: { n: 15, label: 'Descubre cómo se calcula la retención del IRS' },
        },
        {
          h: 'El artículo 40-A: cuando solo se integra una parte del rendimiento',
          p: [
            'El artículo 40-A.3 contempla computar el 50 % de los rendimientos elegibles de la asociación en participación cuando se opta por englobar.',
            'Exige, entre otras condiciones, una entidad con sede o dirección efectiva en Portugal, sujeta y no exenta de IRC, un beneficiario residente y rendimientos distribuidos efectivamente tributados.',
            'Debemos confirmar su aplicación a Purple Balcony.',
            'Imagina un rendimiento bruto de 1.000 €, con 280 € retenidos.',
            'Si toda la base adicional tributa al tipo marginal del 34,6 %, vigente para uno de los tramos de 2026, integrar el rendimiento íntegro supondría 346 € de impuesto adicional teórico.',
            'Si procede integrar únicamente 500 €, serían 173 €.',
            'Frente a los 280 € retenidos, las diferencias ilustrativas serían 66 € adicionales o 107 € favorables, respectivamente.',
            'El ejemplo mantiene constantes los demás factores fiscales y no representa una liquidación real ni garantiza una devolución.',
          ],
          // Figures from src/lib/liquidation.js (illustrativeTaxScenarios); the rate from the 2026 table.
          taxComparison: {
            label: 'Ejemplo ilustrativo',
            title: 'Una inversión, distintas perspectivas fiscales',
            grossIncome: 1000,
            marginalRatePct: EXAMPLE_MARGINAL_RATE_PCT,
            scenarios: [
              { id: 'final-withholding', label: 'Retención definitiva', column: 'Retención definitiva', inclusionPct: 100, finalWithholding: true, description: 'El rendimiento queda sujeto a la tributación liberatoria aplicable, sin integrarse mediante el englobamento.' },
              { id: 'standard-aggregation', label: 'Englobamento ordinario', column: 'Englobamento ordinario', inclusionPct: 100, description: 'El rendimiento íntegro se incorpora al cálculo general del IRS bajo las hipótesis simplificadas del ejemplo.' },
              { id: 'conditional-article-40a', label: 'Englobamento con artículo 40-A', column: 'Con artículo 40-A*', inclusionPct: IRS_2026.article40A.inclusionPct, conditional: true, description: 'Si se cumplen todos los requisitos legales, únicamente el 50 % del rendimiento elegible se integra en el cálculo progresivo del IRS. La aplicación concreta de este tratamiento a Purple Balcony está pendiente de validación profesional.' },
            ],
            highlight: {
              text: 'Diferencia teórica favorable respecto a la retención definitiva',
              note: 'Si se cumplen todos los requisitos legales y se mantienen constantes los demás factores fiscales del ejemplo.',
            },
            disclaimer: 'Ejemplo hipotético con un tipo marginal del 34,6 % y sin cambios en deducciones u otros ingresos. No constituye una simulación completa del IRS ni garantiza una devolución. La aplicación del artículo 40-A a Purple Balcony está pendiente de validación.',
            capitalNotice: 'Los rendimientos de las inversiones y la recuperación del capital no están garantizados.',
            tableNote: '*Supuesto condicionado al cumplimiento del artículo 40-A. Comparación aislada, no liquidación completa del IRS.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          },
        },
        {
          h: 'La perspectiva que aporta el conjunto de tus ingresos',
          p: [
            'La decisión de englobar no se toma únicamente a partir del rendimiento de un proyecto.',
            'El artículo 22.5 del Código del IRS establece que la opción abarca la totalidad de los rendimientos de la misma categoría en el alcance previsto legalmente.',
            'Por eso también importan los intereses de depósitos, los dividendos y otros rendimientos de capital que deban integrarse.',
            'La progresividad, las deducciones, la situación familiar y los demás ingresos pueden modificar el resultado final.',
            'Antes de presentar el Modelo 3, compara con tu profesional fiscal la declaración completa con y sin englobamento, utilizando las opciones de simulación del Portal das Finanças cuando estén disponibles.',
            'Si optas por englobar los rendimientos descritos, consulta nuestra guía del Anexo E para identificar los datos declarables.',
          ],
          // Shown only while guide 16 is live in this environment.
          guideCta: { n: 16, label: 'Conoce cómo trasladar tus rendimientos al Anexo E' },
        },
      ],
      faqs: [
        ['¿El englobamento siempre permite pagar menos IRS?', 'No. Depende de la inclusión fiscal aplicable al rendimiento, los tipos progresivos y el efecto de integrar los demás rendimientos de capital. La comparación debe hacerse sobre la declaración completa.'],
        ['¿El artículo 40-A significa que solo pago la mitad de los impuestos?', 'No. Si se cumplen sus requisitos, se integra el 50 % del rendimiento elegible en el cálculo del IRS. El impuesto definitivo depende del conjunto de la situación fiscal.'],
        ['¿Purple Balcony cumple los requisitos del artículo 40-A?', 'La norma contempla los rendimientos de la asociación en participación, pero su aplicación concreta exige verificar las condiciones de la entidad y la tributación efectiva de los rendimientos distribuidos. Esta comprobación está pendiente.'],
        ['¿Puedo recuperar parte de los 280 € retenidos en el ejemplo?', 'Al optar por el englobamento, la retención pasa a ser un pago a cuenta. Si la liquidación anual resulta favorable, puede existir una devolución, pero los 107 € del ejemplo son una diferencia teórica y no un reembolso garantizado.'],
        ['¿Puedo englobar solo el rendimiento de un proyecto de Purple Balcony?', 'La opción abarca los rendimientos de la misma categoría dentro del alcance previsto en el artículo 22.5. Deben considerarse también los demás rendimientos de capital que correspondan.'],
        ['¿Cómo puedo comprobar qué opción fiscal encaja con mi situación?', 'Reúne tu documentación de rendimientos y retenciones, revisa las instrucciones del Anexo E y compara ambos tratamientos en la declaración completa con tu profesional fiscal.'],
      ],
      closing: {
        h: 'Descubre todas las dimensiones de una oportunidad inmobiliaria',
        p: 'Cada oportunidad inmobiliaria tiene sus propias condiciones económicas.',
        p2: 'En Purple Balcony puedes conocer los proyectos que desarrollamos y el funcionamiento de su liquidación antes de participar. Explora nuestras guías fiscales para entender la retención, la declaración anual y los documentos que necesitas revisar con tu profesional fiscal.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each guide / the calculator is live in this environment (guide 19 does not exist yet).
        guideLinks: [
          { n: 14, label: 'Conoce cómo tributan los rendimientos de tu inversión' },
          { n: 18, label: 'Cómo se determina el resultado de un proyecto' },
          { n: 19, label: 'La documentación de tus rendimientos y retenciones' },
          { n: 20, label: 'El tratamiento de los rendimientos en el IRC' },
        ],
        toolLink: 'Explora un ejemplo de liquidación inmobiliaria',
      },
      sourcesTitle: 'Fuentes fiscales y oficiales',
      sourcesNote: 'Normativa consultada el 1 de diciembre de 2026. Tipos del ejercicio 2026 para Portugal continental, pendientes de revisión profesional.',
      sources: [
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 22.5: alcance del englobamento. Artículo 40-A, apartados 1 a 3: inclusión del 50 % del rendimiento elegible. Artículo 68: tipos generales progresivos del ejercicio 2026, con la modificación del Decreto-Lei 212/2026, de 4 de noviembre. Artículo 68-A: tipos adicionales de solidaridad. Artículo 71: tasa liberatoria del 28 % (71.1.a), opción por el englobamento (71.9) y retención como pago a cuenta (71.10). Artículo 119: documentación de rendimientos y retenciones.' },
        { label: 'Modelo 3 del IRS, Anexo E, Portal das Finanças', detail: 'Declaración de los rendimientos cuando se opta por el englobamento.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    // Reformulated by the team (commercial focus, replaces rejected Tontin event 88956; no new event yet).
    // The planned /perdidas-en-la-declaracion was never published, so the new slug needs no redirect.
    n: 18,
    slug: 'resultado-economico-inversion-inmobiliaria',
    event: null,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Del precio de compra al valor de venta',
      description: 'Descubre cómo se determina el resultado de una inversión inmobiliaria en Portugal, cómo se compensan las pérdidas y qué tratamiento tienen en el IRS.',
      h1: 'Del precio de compra al valor de venta',
      intro: [
        'Detrás de cada vivienda rehabilitada existe una operación inmobiliaria que comienza con la adquisición de una propiedad y culmina con su comercialización.',
        'La diferencia entre el precio de compra, los costes de transformación y el importe final de venta permite determinar el resultado económico de la operación.',
        'En Purple Balcony desarrollamos este modelo inmobiliario y ofrecemos a los inversores la posibilidad de participar en sus resultados mediante un contrato de asociación en participación.',
      ],
      sections: [
        {
          h: 'Cómo se construye el margen inmobiliario',
          p: [
            'Una operación inmobiliaria combina diferentes elementos económicos.',
            'El precio de adquisición representa el punto de partida. A él se incorporan los gastos relacionados con la rehabilitación, la gestión y la comercialización del inmueble.',
            'Cuando la propiedad se vende, las cuentas de la operación permiten determinar el resultado obtenido y calcular la participación que corresponde a cada asociado según las condiciones del contrato.',
            'El atractivo del modelo reside en participar en una actividad que busca generar valor mediante la transformación de propiedades.',
          ],
          guideCta: { n: 'C02', label: 'La rehabilitación como actividad económica' },
          // Schematic only: no amounts. Stage photos wait for Pedro's real, authorised material.
          cycle: {
            title: 'El ciclo de una inversión inmobiliaria',
            stages: [
              ['Adquisición', 'Una propiedad con posibilidades de transformación.'],
              ['Rehabilitación', 'El desarrollo del proyecto inmobiliario.'],
              ['Comercialización', 'Una vivienda preparada para llegar al mercado.'],
              ['Resultado de la operación', 'Participación del asociado según las cuentas y condiciones contractuales.', [
                'Precio de venta',
                '− Precio de adquisición',
                '− Costes de rehabilitación',
                '− Gastos de gestión, comercialización y demás costes aplicables',
                '= Resultado económico de la operación, según las cuentas y condiciones contractuales',
              ]],
            ],
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Forma parte de nuestros proyectos' },
            notice: 'El resultado depende de cada operación y no está garantizado.',
          },
        },
        {
          h: 'Del proyecto inmobiliario a tu participación económica',
          p: [
            'Como promotora, Purple Balcony gestiona la adquisición, la rehabilitación y la venta de los inmuebles, participando también con capital propio.',
            'El asociado participa económicamente en el resultado de la operación conforme al contrato.',
            'Cuando una asociación comprende varios ejercicios, el artículo 25.7 del Decreto-Lei 231/81 contempla compensar las pérdidas de ejercicios anteriores con los beneficios posteriores correspondientes al mismo contrato, dentro de los límites legales aplicables.',
            'De esta forma, la participación económica se determina considerando el resultado contractual de la actividad.',
            'Esta compensación no equivale automáticamente a una deducción fiscal.',
          ],
          guideCta: { n: 9, label: 'Conoce cómo se liquida un proyecto inmobiliario' },
        },
        {
          h: 'El tratamiento fiscal del resultado inmobiliario',
          p: [
            'Para las personas físicas residentes fiscales en Portugal continental que participan fuera de una actividad empresarial o profesional, los rendimientos del asociado se clasifican en la categoría E del IRS.',
            'Cuando existe un rendimiento positivo sujeto al régimen general de retención, se aplica el tratamiento fiscal explicado en nuestras guías anteriores.',
            'La restitución pura del capital no constituye por sí misma un rendimiento.',
            'Si la operación finaliza sin generar ganancias, no existe un rendimiento positivo sobre el que practicar esa retención.',
            'Cuando se recupera menos capital del aportado, la diferencia representa una pérdida económica. El artículo 55 del Código del IRS no establece un mecanismo específico de compensación futura para esta pérdida de capital, por lo que su tratamiento debe comprobarse con un profesional fiscal.',
          ],
          guideCta: { n: 14, label: 'Descubre cómo tributan los rendimientos de tu inversión' },
        },
      ],
      faqs: [
        ['¿Cómo se determina el resultado de una inversión inmobiliaria?', 'A partir de las cuentas de la operación y las condiciones económicas establecidas en el contrato de asociación en participación.'],
        ['¿Purple Balcony también participa económicamente en los proyectos?', 'Sí. Aportamos capital propio a los proyectos inmobiliarios que desarrollamos.'],
        ['¿La devolución del capital tributa en el IRS?', 'La mera restitución de la aportación original no constituye un rendimiento sujeto a tributación.'],
        ['¿Qué ocurre fiscalmente si no se obtiene una ganancia?', 'Si no existe un rendimiento positivo sujeto al IRS, no se practica una retención sobre ese rendimiento.'],
        ['¿Puedo compensar una pérdida con otras inversiones?', 'La compensación contractual entre ejercicios del mismo contrato no implica que puedan deducirse automáticamente pérdidas de capital de otros rendimientos en el IRS.'],
        ['¿Cuál es el alcance de mi participación económica?', 'Como regla general, el artículo 25.4 del Decreto-Lei 231/81 limita la participación en las pérdidas a la aportación. La legislación contempla excepciones contractuales, por lo que deben revisarse las condiciones concretas. El capital puede perderse parcial o totalmente.'],
      ],
      closing: {
        h: 'Participa en la transformación del mercado inmobiliario',
        p: 'Descubre los inmuebles que desarrollamos en Purple Balcony, sus características y las condiciones económicas de cada oportunidad.',
        p2: 'Una forma de participar en una actividad inmobiliaria centrada en la adquisición, rehabilitación y venta de propiedades en Portugal.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each page is live in this environment (guide 19 does not exist yet).
        guideLinks: [
          { n: 'C01', label: 'Cómo identificamos oportunidades inmobiliarias' },
          { n: 3, label: 'Las condiciones del contrato' },
          { n: 11, label: 'El alcance de tu aportación' },
          { n: 13, label: 'Cómo gestionamos cada proyecto inmobiliario' },
          { n: 17, label: 'Retención definitiva o englobamento' },
          { n: 19, label: 'La documentación fiscal de tu inversión' },
          { n: 20, label: 'Participación empresarial en proyectos inmobiliarios' },
        ],
      },
      sourcesTitle: 'Fuentes jurídicas y fiscales',
      sources: [
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República', detail: 'Artículo 23.2: constancia escrita de la responsabilidad ilimitada. Artículo 25.1: participación contractual en los resultados. Artículo 25.4: límite general de participación en las pérdidas. Artículo 25.7: pérdidas de ejercicios anteriores del mismo contrato. Artículo 31: rendición de cuentas.' },
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5.2.l: rendimientos de la asociación en participación. Artículo 55: resultados fiscales negativos. Artículo 71: retención aplicable a los rendimientos sujetos a tributación.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    n: 19,
    slug: 'documentos-fiscales-del-inversor',
    event: 88957,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Los documentos que acompañan tu inversión inmobiliaria',
      description: 'Conoce qué documentos debes conservar de tu asociación en participación en Portugal, cómo solicitar el certificado de rendimientos y preparar tu declaración del IRS.',
      h1: 'Tu inversión inmobiliaria, del contrato a las cuentas del año',
      intro: [
        'Participar en un proyecto de Purple Balcony comienza con un contrato y continúa con el desarrollo de una operación inmobiliaria de adquisición, rehabilitación y venta.',
        'Al finalizar, las cuentas del proyecto permiten conocer el resultado de tu participación. Si obtienes rendimientos sujetos a retención del IRS, también puedes necesitar el documento fiscal que acredita esos importes, especialmente cuando optas por el englobamento.',
        'Cada documento tiene una función distinta. El contrato recoge las condiciones de participación, la liquidación refleja las cifras de la operación y el certificado de rendimientos acredita la información fiscal correspondiente.',
        'Conocer esta documentación desde el principio te permite organizar el seguimiento de tus inversiones y preparar la revisión anual con tu profesional fiscal.',
        'Esta guía describe el régimen general de las personas físicas residentes fiscales en Portugal continental que participan fuera de una actividad empresarial o profesional.',
      ],
      sections: [
        {
          h: 'La documentación de un proyecto, desde el primer día',
          p: [
            'El contrato de asociación en participación establece las condiciones económicas de tu incorporación al proyecto.',
            'Conviene conservar una copia firmada digitalmente junto con el justificante de tu aportación.',
            'Durante las obras, los informes mensuales de Purple Balcony permiten seguir la transformación del inmueble y conocer su evolución.',
            'Cuando llega el momento de determinar la participación económica, la rendición de cuentas cumple una función diferente de los informes de obra.',
            'El artículo 31 del Decreto-Lei 231/81 prevé la presentación de cuentas en los momentos legal o contractualmente establecidos para la exigibilidad de la participación, así como por cada año civil de duración de la asociación.',
            'La liquidación de la operación permite identificar las cantidades correspondientes al capital restituido y al resultado de la participación.',
          ],
          // Editorial, not the app: no download buttons, no "available" states, no visitor's documents.
          cycle: {
            title: 'Tu carpeta de inversión',
            subtitle: 'Los documentos que acompañan a tu participación inmobiliaria.',
            viewEvent: 'investment_document_journey_view',
            stages: [
              ['Contrato de participación', 'Las condiciones de tu inversión.', null, 'Al participar'],
              ['Justificante de aportación', 'El importe destinado al proyecto.', null, 'Al aportar el capital'],
              ['Informes de rehabilitación', 'La evolución de la transformación del inmueble.', null, 'Durante las obras'],
              ['Liquidación del proyecto', 'Capital restituido y resultado económico.', null, 'Al finalizar'],
              ['Certificado de rendimientos', 'Rendimientos y retenciones del IRS.', null, 'Cuando corresponda'],
            ],
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubre tu próxima oportunidad' },
            notice: 'Representación editorial de los documentos asociados a una inversión. No corresponde a una captura de la aplicación.',
          },
          // Shown only while guide 7 is live in this environment.
          guideCta: { n: 7, label: 'Conoce cómo evoluciona una rehabilitación' },
        },
        {
          h: 'Cuando los rendimientos pasan a formar parte de tus cuentas anuales',
          p: [
            'El artículo 119 del Código del IRS, consultado en el Portal das Finanças el 1 de diciembre de 2026, establece como regla general la entrega del documento acreditativo de rendimientos y retenciones hasta el 20 de enero del año siguiente.',
            'Para los residentes con rendimientos sujetos a las tasas del artículo 71, el apartado 3 contempla su emisión a solicitud expresa de quienes pretendan optar por el englobamento.',
            'Existe además una comunicación distinta, dirigida a la administración tributaria.',
            'Conforme al artículo 119.12.b, la entidad pagadora comunica los rendimientos y retenciones del año anterior, en el supuesto general descrito, hasta finales de febrero.',
            'Esta obligación se instrumenta mediante el Modelo 39.',
            'El certificado del inversor y esta declaración de la entidad pagadora cumplen funciones diferentes.',
          ],
        },
        {
          h: 'Las cifras que necesitas para preparar tu declaración',
          p: [
            'Imagina una aportación de 5.000 € restituida íntegramente, con 500 € de rendimiento bruto y 140 € de retención.',
            'Recibirías 5.360 € en este ejemplo hipotético, pero el importe total de la transferencia no constituye el rendimiento fiscal.',
            'Si optas por el englobamento, el documento acreditativo permite identificar el rendimiento bruto y la retención efectivamente practicada para revisar los datos del cuadro 4B del Anexo E, código E10.',
            'La cantidad declarable puede variar si se cumplen los requisitos del artículo 40-A, cuya aplicación a Purple Balcony debe confirmarse.',
            'Conserva el contrato, el justificante de aportación, las cuentas de liquidación y el documento fiscal cuando corresponda.',
            'Si encuentras diferencias entre los documentos y los pagos, consulta con la entidad pagadora antes de presentar tu declaración.',
            'Los importes del ejemplo no representan resultados previstos ni garantizados.',
          ],
          // The 5.000 € example of guides 15 and 16; figures from the shared calculation.
          certificate: {
            label: 'Ejemplo ilustrativo',
            title: 'Dos documentos, dos funciones',
            subtitle: 'Ejemplo ilustrativo reutilizado de las guías anteriores.',
            example: { capital: 5000, grossIncome: 500 },
            certificateNote: 'Datos relevantes para revisar el tratamiento fiscal del rendimiento.',
            disclaimer: 'Solo representación visual. No es un certificado real. Ejemplo hipotético con restitución íntegra de la aportación, sin garantía de rentabilidad ni recuperación del capital.',
          },
          // Shown only while guide 16 is live in this environment.
          guideCta: { n: 16, label: 'Conoce cómo trasladar tus rendimientos al Anexo E' },
        },
      ],
      faqs: [
        ['¿Qué documentos conviene guardar de cada inversión?', 'El contrato firmado, el justificante de aportación, las cuentas y la liquidación del proyecto, así como el documento acreditativo de rendimientos y retenciones cuando corresponda.'],
        ['¿Recibiré automáticamente el certificado fiscal en enero?', 'En el supuesto de residentes con rendimientos sujetos a las tasas del artículo 71, el artículo 119.3 establece su emisión a solicitud expresa de quienes pretendan optar por el englobamento. El procedimiento concreto de entrega de Purple Balcony debe confirmarse.'],
        ['¿Qué ocurre si durante el año no se han generado pagos?', 'El documento fiscal se refiere a los rendimientos correspondientes al período. Si no se han pagado ni puesto a disposición rendimientos sujetos a esta comunicación, no debes dar por hecho que se emitirá automáticamente un certificado sin importes.'],
        ['¿La Autoridade Tributária recibe información de mis rendimientos?', 'En el régimen descrito, la entidad pagadora tiene la obligación de comunicar los rendimientos y retenciones mediante el Modelo 39, de acuerdo con el artículo 119.12.b. Esto no implica que tu declaración personal esté presentada ni que todos sus datos estén completados automáticamente.'],
        ['¿El importe de la liquidación es el que debo introducir en el Anexo E?', 'No. Debes distinguir la restitución del capital, el rendimiento y la retención. Cuando proceda declarar el rendimiento, revisa el importe declarable y la retención efectiva conforme a las instrucciones del Anexo E y tu situación fiscal.'],
        ['¿Qué hago si los datos fiscales no coinciden con la liquidación?', 'Contacta con la entidad pagadora para aclarar o corregir las diferencias y revisa la documentación con tu profesional fiscal antes de presentar el IRS.'],
      ],
      closing: {
        h: 'Descubre tu próxima oportunidad inmobiliaria',
        p: 'Cada oportunidad inmobiliaria tiene sus condiciones de participación y su propio recorrido económico.',
        p2: 'Descubre los proyectos que desarrollamos en Purple Balcony y conoce cómo participar en nuestra actividad inmobiliaria. En nuestras guías encontrarás también información sobre la liquidación, la retención y la declaración de los rendimientos de tu inversión.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each page / the calculator is live in this environment.
        guideLinks: [
          { n: 8, label: 'Descubre cómo participar en nuestros proyectos' },
          { n: 9, label: 'Descubre cómo se determina el resultado de tu participación' },
          { n: 17, label: 'Retención definitiva o englobamento' },
          { n: 18, label: 'Del precio de compra al valor de venta' },
          { n: 20, label: 'Fiscalidad empresarial de la asociación en participación' },
        ],
        toolLink: 'Explora un ejemplo de liquidación inmobiliaria',
      },
      sourcesTitle: 'Fuentes fiscales y jurídicas',
      sourcesNote: 'Normativa consultada el 1 de diciembre de 2026. Su aplicación concreta a la entidad pagadora de Purple Balcony está pendiente de validación.',
      sources: [
        { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 119: entrega del documento acreditativo de rendimientos y retenciones (119.1.b), modificaciones de rendimientos ya declarados (119.1.d), emisión a solicitud expresa (119.3) y comunicación de la entidad pagadora a la Autoridade Tributária (119.12.b y 119.12.c). Artículo 5: clasificación de los rendimientos del asociado. Artículo 71: retención liberatoria, englobamento y retención como pago a cuenta. Artículo 40-A: inclusión parcial del rendimiento.' },
        { label: 'Portaria 350/2024/1, de 23 de diciembre, Portal das Finanças', detail: 'Aprueba la declaración Modelo 39 y sus instrucciones.' },
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República', detail: 'Artículo 31: rendición de cuentas de la asociación en participación.' },
        { label: 'Modelo 3 del IRS, Anexo E, Portal das Finanças', detail: 'Cuadro 4B y código E10.' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
  {
    n: 20,
    slug: 'invertir-a-traves-de-una-empresa',
    event: 88958,
    legal: 'pending',
    published: '2026-12-01',
    modified: '2026-12-01',
    es: {
      title: 'Nuevos horizontes inmobiliarios para tu empresa',
      description: 'Descubre cómo una empresa portuguesa puede participar en proyectos inmobiliarios, cómo tributan los rendimientos en el IRC y qué contempla el artículo 51.',
      h1: 'El mercado inmobiliario, una nueva perspectiva para tu empresa',
      intro: [
        'Una empresa no necesita convertirse en promotora inmobiliaria para participar en la adquisición, rehabilitación y venta de viviendas.',
        'Mediante una asociación en participación, una sociedad puede incorporarse económicamente a una actividad desarrollada por otra empresa y recibir la parte del resultado que le corresponda según el contrato.',
        'En Portugal, estos rendimientos tienen su propio tratamiento en el IRC, incluido un régimen condicionado para evitar la doble tributación económica.',
        'En Purple Balcony desarrollamos proyectos que buscan crear valor a través de la transformación de inmuebles, participando también con capital propio.',
        'Para administradores y responsables financieros, conocer las características económicas, los plazos y la fiscalidad de cada oportunidad permite valorar su encaje en la estrategia empresarial.',
        'Esta guía se centra en sociedades residentes fiscales en Portugal continental, sujetas al régimen general del IRC. La participación debe ajustarse a las necesidades de liquidez de la empresa y a las condiciones de cada proyecto.',
      ],
      sections: [
        {
          h: 'Una actividad inmobiliaria sin crear una nueva promotora',
          p: [
            'La asociación en participación permite que una sociedad aporte recursos a una operación económica gestionada por otra entidad.',
            'Purple Balcony desarrolla la actividad de adquisición, rehabilitación y comercialización, mientras que la empresa asociada participa en el resultado en los términos acordados.',
            'No es necesario constituir una nueva sociedad conjuntamente para cada operación.',
            'El contrato no crea por sí mismo una persona jurídica ni un contribuyente fiscal autónomo. Cada parte reconoce las operaciones y rendimientos que le correspondan.',
            'La empresa asociada debe revisar con su contabilista certificado la naturaleza de su participación y los derechos que adquiere.',
            'Antes de formalizarla, conviene conocer la duración prevista, las condiciones de liquidación y el compromiso económico asumido. El capital y los resultados de la operación no están garantizados.',
          ],
          // B2B block with its own texts (same component as the institutional pillars). Photo pending Pedro.
          pillars: {
            title: 'Tu empresa. Nuevas oportunidades inmobiliarias.',
            subtitle: 'Participa en una actividad dedicada a adquirir, transformar y comercializar inmuebles en Portugal.',
            pillars: [
              { key: 'activity', title: 'Actividad inmobiliaria especializada', text: 'Adquisición, rehabilitación y comercialización.' },
              { key: 'participation', title: 'Participación empresarial', text: 'Una relación económica mediante asociación en participación.' },
              { key: 'management', title: 'Gestión del proyecto', text: 'Sin necesidad de constituir conjuntamente una nueva promotora.' },
              { key: 'tax', title: 'Fiscalidad empresarial', text: 'Tratamiento propio dentro del IRC portugués.' },
            ],
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Explorar oportunidades inmobiliarias' },
            notice: 'Participación sujeta a las condiciones contractuales y de admisión. El capital y los resultados no están garantizados.',
          },
          // Shown only while guide 5 is live in this environment.
          guideCta: { n: 5, label: 'Asociación en participación o sociedad: las diferencias' },
        },
        {
          h: 'Del resultado inmobiliario a las cuentas de la empresa',
          p: [
            'El artículo 94 del Código del IRC establece, en el supuesto general descrito, una retención del 25 % sobre los rendimientos de capital, normalmente a cuenta del impuesto de la sociedad residente.',
            'No debe confundirse con el tipo general del IRC, que es del 19 % para períodos impositivos iniciados en 2026, según la Ley 64/2025, de 7 de noviembre.',
            'El impuesto definitivo depende del resultado fiscal de la empresa, los ajustes y los regímenes aplicables.',
            'En un ejemplo hipotético con restitución íntegra de 10.000 € y un rendimiento bruto de 1.000 €, una retención del 25 % sería de 250 €.',
            'La empresa recibiría 10.750 €.',
            'Esa retención puede computarse en la liquidación anual del IRC conforme a los artículos 90 y 104.',
            'El ejemplo no constituye una previsión de rentabilidad ni garantiza una devolución.',
          ],
          // Corporate variant of the guide 14 breakdown: the IRC withholding comes from src/content/irc.js.
          settlement: {
            label: 'Ejemplo ilustrativo',
            title: 'Del proyecto a las cuentas de tu empresa',
            viewEvent: 'corporate_settlement_example_view',
            contributedCapital: 10000,
            grossIncome: 1000,
            ratePct: IRC.withholdingRatePct,
            taxLabel: 'Retención a cuenta del IRC',
            explanation: 'Los 250 € retenidos se consideran en la liquidación fiscal de la empresa cuando legalmente corresponda.',
            disclaimer: 'Ejemplo hipotético con restitución íntegra del capital y retención ordinaria del 25 %. No constituye una previsión de rentabilidad ni garantiza la recuperación del capital. El impuesto definitivo depende de la situación fiscal de la empresa.',
            cta: { href: 'https://www.purplebalcony.com/investors', label: 'Explorar oportunidades inmobiliarias' },
          },
          corporateRates: {
            irc: IRC,
            title: 'El IRC portugués, ejercicio a ejercicio',
            caption: 'Tipo general del IRC según el inicio del período impositivo',
            note: 'Tipos generales correspondientes a la legislación de referencia. No incluyen posibles derramas municipales o estatales ni las particularidades de otros regímenes fiscales. Los ejercicios futuros quedan sujetos a eventuales modificaciones legislativas.',
            source: 'Código del IRC, artículo 87, y Ley 64/2025, de 7 de noviembre',
          },
        },
        {
          h: 'El artículo 51: una posibilidad fiscal que merece atención',
          p: [
            'El artículo 51.4 del Código del IRC contempla excluir del beneficio fiscalmente imponible los rendimientos elegibles de la asociación en participación, sin exigir un importe mínimo de aportación.',
            'Entre las condiciones aplicables figuran la tributación efectiva de los rendimientos distribuidos, la residencia portuguesa de ambas entidades, el mantenimiento de la participación durante un año y los restantes requisitos legales pertinentes.',
            'Un análisis publicado por la Ordem dos Contabilistas Certificados el 23 de octubre de 2026 explica este tratamiento y su posible reflejo en el cuadro 07, campo 771, del Modelo 22 cuando el rendimiento se haya incluido en el resultado y proceda la deducción fiscal.',
            'La eventual dispensa de retención del artículo 97 requiere su propia comprobación.',
            'La aplicación concreta a Purple Balcony debe confirmarse.',
            'Conserva el contrato, las cuentas de liquidación y los justificantes fiscales para su revisión contable.',
          ],
          table: {
            caption: 'Dos formas de participar, dos tratamientos fiscales',
            head: ['Concepto', 'Persona física', 'Sociedad portuguesa'],
            rows: [
              ['Impuesto', 'IRS', 'IRC'],
              ['Retención general', '28 %', `${IRC.withholdingRatePct} %`],
              ['Naturaleza ordinaria', 'Liberatoria, salvo opción aplicable', 'Pago a cuenta'],
              ['Declaración', 'Modelo 3', IRC.annualReturn],
              ['Régimen condicionado', 'Artículo 40-A', 'Artículo 51.4'],
              ['Tratamiento especial', 'Inclusión del 50 % del rendimiento elegible', 'Posible exclusión del rendimiento elegible del beneficio imponible'],
            ],
            note: 'Comparación de los regímenes generales descritos. Los tratamientos especiales están condicionados al cumplimiento de los requisitos legales y su aplicación a Purple Balcony está pendiente de validación.',
          },
          // Conditional on the accountant's confirmation; the zero is only this income's effect on taxable profit.
          participationExemption: {
            label: 'Ejemplo ilustrativo',
            title: 'Tratamiento fiscal empresarial condicionado',
            subtitle: 'Rendimiento bruto hipotético de 1.000 €.',
            grossIncome: 1000,
            ordinary: { label: 'Régimen ordinario', amountLabel: 'Rendimiento considerado', description: 'Rendimiento que participa en la determinación del beneficio imponible.' },
            conditional: { label: 'Si resulta aplicable el artículo 51.4', amountLabel: 'Contribución de ese rendimiento elegible al beneficio fiscalmente imponible', description: 'Importe de ese rendimiento elegible que contribuiría al beneficio imponible, una vez aplicado el ajuste fiscal correspondiente.' },
            disclaimer: 'Esto no significa que la empresa esté exenta del IRC sobre todos sus beneficios ni que exista automáticamente una dispensa de retención. La aplicabilidad a Purple Balcony no está confirmada.',
            articles: [
              ['Artículo 51.4', 'Posible exclusión fiscal del rendimiento elegible al determinar el beneficio imponible.'],
              ['Artículo 97', 'Posible dispensa de retención en los supuestos legalmente previstos.'],
            ],
            articlesNote: 'La aplicación de uno no confirma automáticamente la aplicación del otro.',
          },
        },
      ],
      faqs: [
        ['¿Una sociedad tiene que dedicarse al sector inmobiliario para participar?', 'La asociación en participación no exige por sí misma constituir una nueva promotora. Deben revisarse el objeto social, las facultades de sus representantes y las condiciones de admisión de la empresa inversora.'],
        ['¿La retención para una empresa también es del 28 %?', 'No en el régimen general aquí descrito. El artículo 94 del Código del IRC prevé una retención del 25 %, normalmente a cuenta del impuesto de la sociedad residente, salvo dispensa u otro supuesto legal aplicable.'],
        ['¿El 25 % retenido es el impuesto definitivo de mi empresa?', 'En el supuesto ordinario, no. La retención elegible se tiene en cuenta en la liquidación del IRC. Puede reducir el importe pendiente de pago o dar lugar a un reembolso si el resultado global cumple las condiciones legales.'],
        ['¿Qué sucede si la participación dura menos de un año?', 'El requisito temporal del artículo 51 exige mantener la participación durante un año, incluido el supuesto de completar el plazo después de la distribución cuando sea posible. Si el contrato termina antes y no se cumple ese requisito, no debe presumirse la exclusión fiscal.'],
        ['¿El artículo 51 exige adquirir acciones de Purple Balcony?', 'El apartado 4 contempla específicamente la asociación en participación, con independencia del valor aportado. No se trata de adquirir necesariamente una participación accionarial. Deben cumplirse los demás requisitos del régimen.'],
        ['¿Qué documentación necesita el contabilista certificado?', 'El contrato, los justificantes de aportación, las cuentas de liquidación, los documentos de rendimientos y retenciones y, cuando se pretenda aplicar el artículo 51, los elementos que permitan acreditar sus condiciones. La declaración correspondiente a la sociedad es el Modelo 22.'],
      ],
      closing: {
        h: 'Nuevas oportunidades inmobiliarias para tu empresa',
        p: 'Conoce los proyectos de adquisición, rehabilitación y venta que desarrollamos en Purple Balcony.',
        p2: 'Si estás explorando nuevas líneas de inversión para tu empresa, descubre las oportunidades disponibles y consulta las condiciones de participación empresarial. Revisa con tu equipo financiero el encaje de cada operación y su tratamiento contable y fiscal.',
        links: [
          { href: 'https://www.purplebalcony.com/investors', label: 'Descubrir las oportunidades de inversión' },
          { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo inmobiliario' },
          { href: 'https://blog.purplebalcony.com/', label: 'Explorar las guías de inversión' },
        ],
        // Shown only while each guide is live. No calculator link: it covers individuals only.
        guideLinks: [
          { n: 8, label: 'Descubre cómo participar en nuestros proyectos' },
          { n: 18, label: 'Conoce cómo se desarrolla una operación inmobiliaria' },
          { n: 12, label: 'El horizonte de una inversión inmobiliaria' },
          { n: 19, label: 'Los documentos que acompañan tu inversión' },
        ],
      },
      sourcesTitle: 'Fuentes fiscales, jurídicas y profesionales',
      sourcesNote: 'Normativa consultada el 1 de diciembre de 2026. Su aplicación a los contratos y a la entidad de Purple Balcony está pendiente de revisión profesional.',
      sources: [
        { label: 'Código del IRC portugués, Portal das Finanças', detail: 'Artículo 17: determinación del beneficio imponible. Artículo 51, apartados 1, 2 y 4: eliminación de la doble tributación económica y asociación en participación. Artículo 87: tipos generales y reducidos. Artículos 90 y 104: liquidación, deducción de retenciones y reembolsos. Artículo 94 (1.c, 3, 4 y 6): retención del 25 % como pago a cuenta. Artículo 97 (1.c y 1.j): dispensa de retención. Artículo 120: declaración Modelo 22. Artículo 128: obligaciones de las entidades pagadoras.' },
        { label: 'Ley 64/2025, de 7 de noviembre, Diário da República', detail: 'Artículos 2 y 3: modificación del artículo 87 del Código del IRC y régimen transitorio de los tipos.' },
        { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República', detail: 'Artículos 21 a 31: asociación en participación, participación en los resultados y rendición de cuentas.' },
        { label: 'Ordem dos Contabilistas Certificados', detail: 'Análisis profesional sobre la tributación en IRC de los rendimientos de una asociación en participación (Elsa Marvanejo da Costa, Vida Económica, 23 de octubre de 2026).' },
        { label: 'Purple Balcony', detail: 'Información institucional, oportunidades de inversión, aplicación y blog.' },
      ],
    },
  },
];

// European Portuguese versions (translations of the approved Spanish text): `guide.pt`, with its own slug.
for (const g of GUIDES) {
  if (GUIDES_PT[g.n]) g.pt = GUIDES_PT[g.n];
  if (GUIDES_EN[g.n]) g.en = GUIDES_EN[g.n];
}

// The folder each language uses for the cluster; Spanish keeps its slug at the top level, other languages in theirs.
export const GUIDE_FOLDER = { es: '/contrato', pt: '/contrato', en: '/agreement' };
export const GUIDE_LOCALES = ['es', 'pt', 'en'];
export const slugOf = (guide, locale = 'es') => (locale === 'es' ? guide.slug : guide[locale]?.slug);
export const guidePath = (guide, locale = 'es') => `${GUIDE_FOLDER[locale]}/${slugOf(guide, locale)}`;
export const findGuide = (slug, locale = 'es') => GUIDES.find((g) => slugOf(g, locale) === slug);
export const isGuideApproved = (guide) => guide.legal === 'approved';

// Production only serves approved guides; previews and local dev show all of them for review.
export const isGuideLive = (guide, vercelEnv) => isGuideApproved(guide) || vercelEnv !== 'production';
