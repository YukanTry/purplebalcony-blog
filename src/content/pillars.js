// "Los cuatro pilares de Purple Balcony": institutional block, reusable in other articles and landings once the
// client approves it. Texts per language (Spanish only for now), separate from the component. Each pillar can link
// to a guide by number: the link shows only where that guide is live. No dynamic statistics here until verified.
export const INVESTMENT_MODEL_PILLARS = {
  es: {
    title: 'Mucho más que una oportunidad de inversión',
    subtitle: 'Conoce el trabajo que desarrollamos detrás de cada proyecto inmobiliario.',
    pillars: [
      { key: 'local', title: 'Conocimiento local', text: 'Una actividad inmobiliaria centrada en la Margem Sul de Portugal.' },
      { key: 'capital', title: 'Capital propio', text: 'Participamos económicamente en los proyectos que desarrollamos.', guide: 11, linkLabel: 'Descubre cómo invertir junto a Purple Balcony' },
      { key: 'reports', title: 'Seguimiento mensual', text: 'Conoce la evolución de la rehabilitación desde el área del inversor.', guide: 7, linkLabel: 'Conoce cómo seguimos la evolución de cada rehabilitación' },
      { key: 'accounts', title: 'Rendición de cuentas', text: 'Participación económica vinculada al resultado de cada operación.', guide: 9, linkLabel: 'Conoce cómo se realiza la liquidación' },
    ],
    cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubre nuestros proyectos' },
    notice: 'La participación está sujeta a las condiciones contractuales. El capital invertido no está garantizado.',
  },
  // Translation of the Spanish block, pending the client's review like the Spanish original.
  pt: {
    title: 'Muito mais do que uma oportunidade de investimento',
    subtitle: 'Conheça o trabalho que desenvolvemos por trás de cada projeto imobiliário.',
    pillars: [
      { key: 'local', title: 'Conhecimento local', text: 'Uma atividade imobiliária centrada na Margem Sul.' },
      { key: 'capital', title: 'Capital próprio', text: 'Participamos economicamente nos projetos que desenvolvemos.', guide: 11, linkLabel: 'Descubra como investir com a Purple Balcony' },
      { key: 'reports', title: 'Acompanhamento mensal', text: 'Acompanhe a evolução da reabilitação a partir da área do investidor.', guide: 7, linkLabel: 'Saiba como acompanhamos a evolução de cada reabilitação' },
      { key: 'accounts', title: 'Prestação de contas', text: 'Participação económica ligada ao resultado de cada operação.', guide: 9, linkLabel: 'Saiba como é feita a liquidação' },
    ],
    cta: { href: 'https://www.purplebalcony.com/investors', label: 'Descubra os nossos projetos' },
    notice: 'A participação está sujeita às condições contratuais. O capital investido não está garantido.',
  },
  en: {
    title: 'Much more than an investment opportunity',
    subtitle: 'See the work we do behind every real estate project.',
    pillars: [
      { key: 'local', title: 'Local knowledge', text: 'A real estate business focused on the Margem Sul, south of Lisbon.' },
      { key: 'capital', title: 'Own capital', text: 'We take an economic stake in the projects we develop.', guide: 11, linkLabel: 'See how to invest alongside Purple Balcony' },
      { key: 'reports', title: 'Monthly updates', text: 'Follow the renovation from the investor area.', guide: 7, linkLabel: 'See how we report on every renovation' },
      { key: 'accounts', title: 'Accountability', text: 'An economic stake tied to the result of each operation.', guide: 9, linkLabel: 'See how the settlement works' },
    ],
    cta: { href: 'https://www.purplebalcony.com/investors', label: 'Discover our projects' },
    notice: 'Participation is subject to the contract terms. The capital invested is not guaranteed.',
  },
};
