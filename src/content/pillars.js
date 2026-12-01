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
};
