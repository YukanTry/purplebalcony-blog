// Comodín 01: the illustrative liquidation calculator as its own page. Spanish first. The page content is the
// proposal in estrategy-editorial.md (no Tontin approval of its own yet), so it stays out of production, the
// sitemap and the index until `legal: 'approved'` (same gate as the guides).
export const LIQUIDATION_TOOL = {
  id: 'w01',
  slug: 'calculadora-liquidacion-inmobiliaria',
  legal: 'pending',
  published: '2026-12-01',
  modified: '2026-12-01',
  es: {
    title: 'Calculadora de liquidación inmobiliaria e IRS en Portugal',
    description: 'Calcula una liquidación inmobiliaria hipotética en Portugal, distingue el capital de la ganancia y comprende el efecto de la retención del IRS sobre el resultado.',
    h1: 'Calculadora de liquidación de inversiones inmobiliarias',
    intro: [
      'Cuando termina un proyecto inmobiliario, el importe que recibe el inversor depende del resultado de la operación, del capital que recupera y de las retenciones fiscales aplicables.',
      'Nuestra calculadora permite comprender cómo se relacionan estos elementos mediante un ejemplo hipotético de asociación en participación en Portugal.',
      'Introduce el capital aportado y una posible ganancia o pérdida. La herramienta mostrará el resultado bruto, la retención fiscal ilustrativa, el resultado neto y el importe final de la liquidación.',
      'En Purple Balcony desarrollamos proyectos de compra, rehabilitación y venta de inmuebles. El resultado económico de cada operación se determina al finalizar el proyecto, conforme a las cuentas y las condiciones del contrato.',
      'Esta herramienta no estima la rentabilidad de nuestros proyectos. Su finalidad es ayudarte a comprender cómo funciona el cálculo cuando existe una ganancia o una pérdida.',
    ],
    sections: [
      {
        h: 'Cómo utilizar la calculadora de liquidación inmobiliaria',
        p: [
          'Introduce el importe que quieres utilizar como capital aportado en el ejemplo. Después, indica un resultado hipotético, expresado como porcentaje sobre ese capital o como cantidad en euros.',
          'La calculadora distingue entre el importe inicialmente aportado y el resultado económico que correspondería al inversor.',
          'Cuando introduces una ganancia, aplica una retención ilustrativa del 28 % sobre el rendimiento positivo, bajo el supuesto fiscal descrito. Cuando introduces una pérdida, muestra cómo podría reducirse el capital recuperado.',
          'Puedes cambiar los importes tantas veces como quieras para comparar diferentes situaciones.',
          'Los valores que introduzcas no representan una inversión real ni una estimación de los resultados futuros de Purple Balcony.',
        ],
      },
      {
        h: 'Cómo influye el IRS en el importe de la liquidación',
        p: [
          'El artículo 5.2.l del Código del IRS portugués incluye los rendimientos del asociado en una asociación en participación entre los rendimientos de capital.',
          'La calculadora utiliza como hipótesis general una retención del 28 %, correspondiente al supuesto descrito en el artículo 71.1.a para el perfil fiscal considerado.',
          'Por ejemplo, si aportas 5.000 € y obtienes una ganancia hipotética de 500 €, la retención ilustrativa sería de 140 €. Si recuperas íntegramente el capital, el importe de la liquidación sería de 5.360 €.',
          'La devolución de la aportación original no se considera rendimiento en este ejemplo.',
          'La tributación definitiva puede depender de tu residencia fiscal, las características de tu participación y las opciones previstas en la legislación aplicable.',
        ],
        // The formulas the tool uses, readable without JavaScript.
        formulas: [
          ['Resultado bruto (B)', 'Capital × resultado en porcentaje ÷ 100, o el importe en euros introducido.'],
          ['Retención ilustrativa (T)', '28 % del resultado bruto cuando es positivo; cero cuando es negativo.'],
          ['Resultado neto (N)', 'B − T.'],
          ['Liquidación (L)', 'Capital + N.'],
          ['Resultado neto porcentual', 'N ÷ capital × 100.'],
          ['Capital recuperado', 'El menor entre el capital y la liquidación.'],
        ],
      },
      {
        h: 'Qué sucede cuando el resultado del proyecto es negativo',
        p: [
          'No todos los proyectos inmobiliarios generan beneficios. El resultado puede verse afectado por los costes de rehabilitación, las condiciones de comercialización y el importe obtenido al vender el inmueble.',
          'Por eso, la calculadora también admite resultados negativos.',
          'Si el resultado hipotético es una pérdida, el ejemplo muestra una liquidación inferior a la aportación inicial. En el supuesto simplificado de pérdida total del capital, el importe recuperado sería cero.',
          'Este cálculo presupone que las pérdidas están limitadas al capital aportado. La legislación portuguesa contempla determinadas excepciones contractuales, por lo que las condiciones reales deben comprobarse en el contrato de asociación en participación.',
          'El capital invertido en Purple Balcony no está garantizado.',
        ],
      },
      {
        h: 'Del cálculo ilustrativo al proyecto inmobiliario real',
        p: [
          'Una calculadora permite comprender cómo se distribuyen los importes de una liquidación, pero el resultado real depende de la actividad inmobiliaria.',
          'En Purple Balcony nos encargamos de adquirir, rehabilitar y vender inmuebles. Cada inversión está vinculada a un proyecto y a sus condiciones contractuales.',
          'Antes de participar, puedes consultar las oportunidades y conocer el contrato correspondiente. Durante la obra, los informes mensuales permiten seguir su evolución.',
          'Al finalizar, las cuentas del proyecto determinan el resultado y la liquidación correspondiente.',
          'Conocer este proceso es tan importante como comprender los números de una simulación.',
        ],
      },
    ],
    faqs: [
      ['¿La calculadora estima cuánto ganaré invirtiendo en Purple Balcony?', 'No. La herramienta utiliza los valores hipotéticos que introduces para explicar el cálculo de una liquidación. No utiliza datos de rentabilidad futura de ningún proyecto.'],
      ['¿El 28 % se aplica sobre todo el importe de la liquidación?', 'En el supuesto ilustrativo de la calculadora, la retención se aplica únicamente a la ganancia positiva y no a la devolución del capital originalmente aportado.'],
      ['¿Puedo calcular una inversión que termina con pérdidas?', 'Sí. Puedes introducir un resultado negativo para comprender cómo una pérdida reduciría el importe recuperado en el supuesto simplificado de la herramienta.'],
      ['¿La calculadora sirve para inversores que no residen fiscalmente en Portugal?', 'Los cálculos pueden servir como ejemplo educativo, pero la herramienta no determina el tratamiento fiscal de los no residentes. La tributación real depende de las circunstancias aplicables a cada inversor.'],
      ['¿La retención calculada es necesariamente el impuesto definitivo?', 'No en todos los casos. La herramienta no contempla las consecuencias de opciones como el englobamento ni otros regímenes fiscales particulares.'],
      ['¿Por qué el importe real de mi liquidación puede ser diferente?', 'Porque depende del resultado efectivo del proyecto, las condiciones del contrato y el tratamiento fiscal aplicable. La calculadora utiliza hipótesis simplificadas.'],
    ],
    calculatorCta: { href: 'https://www.purplebalcony.com/investors', label: 'Conocer los proyectos de Purple Balcony' },
    closing: {
      h: 'Explora las oportunidades inmobiliarias de Purple Balcony',
      p: 'Si quieres conocer la actividad inmobiliaria que hay detrás de una inversión, explora los proyectos de Purple Balcony y consulta sus condiciones.',
      p2: 'Puedes descubrir cómo funciona la asociación en participación, cómo se desarrolla una rehabilitación y qué información recibirás durante el proyecto. Antes de participar, comprende tanto sus posibles resultados como los riesgos que supone.',
      links: [
        { href: 'https://www.purplebalcony.com/investors', label: 'Consultar las oportunidades de inversión' },
        { href: 'https://www.purplebalcony.com/', label: 'Conocer nuestro modelo de inversión' },
      ],
      // Shown only while the target guide is live in this environment.
      guideLinks: [
        { n: 8, label: 'Entender cómo funciona la inversión' },
        { n: 9, label: 'Conocer cómo se realiza la liquidación' },
      ],
    },
    sourcesTitle: 'Fuentes',
    sources: [
      { label: 'Código del IRS portugués, Portal das Finanças', detail: 'Artículo 5: rendimientos de capital. Artículo 71: tasas liberatorias.' },
      { label: 'Decreto-Lei 231/81, de 28 de julio, Diário da República de Portugal', detail: 'Artículos 23, 25 y 31.' },
      { label: 'Purple Balcony', detail: 'Web institucional y oportunidades de inversión.' },
    ],
  },
};

export const TOOL_FOLDER = '/herramientas';
export const toolPath = (tool) => `${TOOL_FOLDER}/${tool.slug}`;
