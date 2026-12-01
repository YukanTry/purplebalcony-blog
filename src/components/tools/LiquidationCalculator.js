'use client';

import { useEffect, useRef, useState } from 'react';
import { EXAMPLE, ILLUSTRATIVE_TAX_RATE_PCT as RATE, calculateIllustrativeLiquidation, convertResult, parseAmount } from '@/lib/liquidation';
import { HTML_LANG } from '@/i18n/config';
import { track } from '@/lib/track';

// Texts per language; the maths never changes with the language. Scenarios keep the same visual weight: none is
// presented as recommended or typical.
const TEXTS = {
  es: {
    capital: 'Capital aportado',
    result: 'Resultado hipotético',
    unitEur: 'En euros',
    unitPct: 'En porcentaje',
    scenarios: 'Escenarios hipotéticos',
    reset: 'Restablecer ejemplo',
    example: 'Valores iniciales: ejemplo educativo de la guía 9 (5.000 € y +10 %).',
    rows: {
      capital: 'Capital aportado',
      recovered: 'Capital recuperado en el supuesto ilustrativo',
      grossGain: 'Ganancia bruta',
      grossLoss: 'Pérdida bruta',
      tax: `Retención fiscal ilustrativa (${RATE} %)`,
      netGain: 'Ganancia neta',
      netLoss: 'Pérdida neta',
      liquidation: 'Liquidación total hipotética',
      netPct: 'Resultado neto sobre la aportación',
    },
    barRecovered: 'Capital recuperado',
    barGain: 'Ganancia neta',
    barLoss: 'Pérdida hipotética',
    zero: 'En este supuesto, el importe recuperado sería cero.',
    warnTool: 'Esta herramienta es exclusivamente ilustrativa. Los resultados dependen de los valores introducidos y no representan previsiones de rentabilidad de Purple Balcony.',
    warnTax: `El cálculo utiliza como hipótesis la retención general del ${RATE} % para una persona física residente fiscal en Portugal que invierte fuera de una actividad empresarial. No determina tu obligación fiscal definitiva.`,
    warnRisk: 'El capital invertido no está garantizado y existe riesgo de pérdida parcial o total. La calculadora presupone pérdidas limitadas a la aportación y no contempla posibles excepciones contractuales.',
    full: 'Explora diferentes escenarios con nuestra calculadora de liquidación inmobiliaria',
    errors: {
      capital_required: 'Introduce el capital aportado.',
      capital_positive: 'El capital debe ser mayor que cero.',
      capital_too_large: 'Introduce un capital menor.',
      result_required: 'Introduce un resultado hipotético.',
      result_too_large: 'Introduce un porcentaje menor.',
      loss_exceeds_capital: 'En esta versión simplificada, la pérdida no puede superar el capital aportado.',
    },
    scenarioList: [['Pérdida total', -100], ['Pérdida parcial', -20], ['Resultado neutro', 0], ['Ganancia hipotética', 10], ['Ganancia hipotética', 20]],
  },
  pt: {
    capital: 'Capital investido',
    result: 'Resultado hipotético',
    unitEur: 'Em euros',
    unitPct: 'Em percentagem',
    scenarios: 'Cenários hipotéticos',
    reset: 'Repor o exemplo',
    example: 'Valores iniciais: exemplo educativo do guia 9 (5 000 € e +10 %).',
    rows: {
      capital: 'Capital investido',
      recovered: 'Capital recuperado no cenário ilustrativo',
      grossGain: 'Ganho bruto',
      grossLoss: 'Perda bruta',
      tax: `Retenção fiscal ilustrativa (${RATE} %)`,
      netGain: 'Ganho líquido',
      netLoss: 'Perda líquida',
      liquidation: 'Liquidação total hipotética',
      netPct: 'Resultado líquido sobre o capital investido',
    },
    barRecovered: 'Capital recuperado',
    barGain: 'Ganho líquido',
    barLoss: 'Perda hipotética',
    zero: 'Neste cenário, o montante recuperado seria zero.',
    warnTool: 'Esta ferramenta é exclusivamente ilustrativa. Os resultados dependem dos valores introduzidos e não representam previsões de rentabilidade da Purple Balcony.',
    warnTax: `O cálculo utiliza como hipótese a retenção geral de ${RATE} % para uma pessoa singular residente fiscal em Portugal que investe fora de uma atividade empresarial. Não determina a sua obrigação fiscal definitiva.`,
    warnRisk: 'O capital investido não está garantido e existe risco de perda parcial ou total. A calculadora pressupõe perdas limitadas ao capital investido e não contempla eventuais exceções contratuais.',
    full: 'Explore diferentes cenários com a nossa calculadora de liquidação imobiliária',
    errors: {
      capital_required: 'Introduza o capital investido.',
      capital_positive: 'O capital tem de ser superior a zero.',
      capital_too_large: 'Introduza um capital menor.',
      result_required: 'Introduza um resultado hipotético.',
      result_too_large: 'Introduza uma percentagem menor.',
      loss_exceeds_capital: 'Nesta versão simplificada, a perda não pode ser superior ao capital investido.',
    },
    scenarioList: [['Perda total', -100], ['Perda parcial', -20], ['Resultado neutro', 0], ['Ganho hipotético', 10], ['Ganho hipotético', 20]],
  },
  en: {
    capital: 'Capital invested',
    result: 'Hypothetical result',
    unitEur: 'In euros',
    unitPct: 'As a percentage',
    scenarios: 'Hypothetical scenarios',
    reset: 'Reset example',
    example: 'Starting values: the educational example of guide 9 (€5,000 and +10%).',
    rows: {
      capital: 'Capital invested',
      recovered: 'Capital recovered in the illustrative case',
      grossGain: 'Gross gain',
      grossLoss: 'Gross loss',
      tax: `Illustrative tax withholding (${RATE}%)`,
      netGain: 'Net gain',
      netLoss: 'Net loss',
      liquidation: 'Total hypothetical settlement',
      netPct: 'Net result on the capital invested',
    },
    barRecovered: 'Capital recovered',
    barGain: 'Net gain',
    barLoss: 'Hypothetical loss',
    zero: 'In this case, the amount recovered would be zero.',
    warnTool: 'This tool is purely illustrative. The results depend on the values entered and are not Purple Balcony return forecasts.',
    warnTax: `The calculation assumes the general ${RATE}% withholding for an individual tax resident in Portugal investing outside a business activity. It does not determine your final tax liability.`,
    warnRisk: 'The capital invested is not guaranteed and there is a risk of partial or total loss. The calculator assumes losses limited to the amount invested and does not cover possible contractual exceptions.',
    full: 'Explore different scenarios with our real estate settlement calculator',
    errors: {
      capital_required: 'Enter the capital invested.',
      capital_positive: 'The capital must be greater than zero.',
      capital_too_large: 'Enter a smaller amount of capital.',
      result_required: 'Enter a hypothetical result.',
      result_too_large: 'Enter a smaller percentage.',
      loss_exceeds_capital: 'In this simplified version, the loss cannot exceed the capital invested.',
    },
    scenarioList: [['Total loss', -100], ['Partial loss', -20], ['Neutral result', 0], ['Hypothetical gain', 10], ['Hypothetical gain', 20]],
  },
};

const formatters = (locale) => {
  const eur = new Intl.NumberFormat(HTML_LANG[locale], { style: 'currency', currency: 'EUR', useGrouping: 'always' });
  const pct = new Intl.NumberFormat(HTML_LANG[locale], { maximumFractionDigits: 2, useGrouping: 'always' });
  return {
    money: (cents) => eur.format(cents / 100),
    signedPct: (n) => `${n > 0 ? '+' : ''}${pct.format(n)}${locale === 'en' ? '' : ' '}%`,
    formatInput: (n) => pct.format(n),
  };
};

export const LiquidationCalculator = ({ variant = 'embedded', location, sourcePage, fullPageHref, cta, locale = 'es' }) => {
  const T = TEXTS[locale];
  const { money, signedPct, formatInput } = formatters(locale);
  const [capitalText, setCapitalText] = useState(formatInput(EXAMPLE.capital));
  const [resultText, setResultText] = useState(formatInput(EXAMPLE.result));
  const [unit, setUnit] = useState(EXAMPLE.unit);
  const started = useRef(false);
  const context = { tool_id: 'liquidation_calculator', component_location: location, source_page: sourcePage, content_locale: locale };
  const standalone = variant === 'standalone';

  // Fires once per page view; no amounts ever leave the page.
  useEffect(() => { track('liquidation_calculator_view', context); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const capital = parseAmount(capitalText);
  const result = parseAmount(resultText);
  const r = calculateIllustrativeLiquidation({ capital, result, unit });

  const touch = () => {
    if (started.current) return;
    started.current = true;
    track('liquidation_calculator_start', context);
  };
  const reportResult = () => { if (r.ok) track('liquidation_calculator_result', context); };

  const switchUnit = (next) => {
    if (next === unit) return;
    touch();
    const converted = convertResult({ capital, result, from: unit, to: next });
    if (converted !== null && converted !== undefined) setResultText(formatInput(converted));
    setUnit(next);
    track('liquidation_calculator_unit_change', context);
  };
  const pickScenario = (value) => {
    touch();
    setUnit('percent');
    setResultText(formatInput(value));
    track('liquidation_calculator_scenario_click', context);
  };
  const reset = () => {
    setCapitalText(formatInput(EXAMPLE.capital));
    setResultText(formatInput(EXAMPLE.result));
    setUnit(EXAMPLE.unit);
    track('liquidation_calculator_reset', context);
  };

  const scale = r.ok ? Math.max(r.capital, r.liquidation) || 1 : 1;
  const gain = r.ok && r.gross > 0;

  return (
    <div className={`calc calc-${variant}`}>
      <div className="calc-entrada">
        <label className="calc-campo" htmlFor={`calc-capital-${location}`}>
          <span>{T.capital}</span>
          <span className="calc-input"><input id={`calc-capital-${location}`} inputMode="decimal" value={capitalText} onChange={(e) => { touch(); setCapitalText(e.target.value); }} onBlur={reportResult} /><em>€</em></span>
        </label>
        <div className="calc-campo">
          <label htmlFor={`calc-result-${location}`}>{T.result}</label>
          <span className="calc-input"><input id={`calc-result-${location}`} inputMode="decimal" value={resultText} onChange={(e) => { touch(); setResultText(e.target.value); }} onBlur={reportResult} /><em>{unit === 'percent' ? '%' : '€'}</em></span>
          <div className="calc-unidad" role="radiogroup" aria-label={T.result}>
            <button type="button" role="radio" aria-checked={unit === 'percent'} onClick={() => switchUnit('percent')}>{T.unitPct}</button>
            <button type="button" role="radio" aria-checked={unit === 'eur'} onClick={() => switchUnit('eur')}>{T.unitEur}</button>
          </div>
        </div>
        {standalone && (
          <div className="calc-escenarios" role="group" aria-label={T.scenarios}>
            <p>{T.scenarios}</p>
            {T.scenarioList.map(([label, value]) => (
              <button key={value} type="button" onClick={() => pickScenario(value)}>{label} ({signedPct(value)})</button>
            ))}
          </div>
        )}
        <p className="calc-ejemplo">{T.example}</p>
        <button type="button" className="calc-reset" onClick={reset}>{T.reset}</button>
      </div>

      <div className="calc-resultado" aria-live="polite">
        {!r.ok ? (
          <p className="calc-erro" role="alert">{T.errors[r.error]}</p>
        ) : (
          <>
            <p className="calc-total"><span>{T.rows.liquidation}</span><strong>{money(r.liquidation)}</strong></p>
            <dl>
              <div><dt>{T.rows.capital}</dt><dd>{money(r.capital)}</dd></div>
              <div><dt>{T.rows.recovered}</dt><dd>{money(r.recovered)}</dd></div>
              <div><dt>{gain ? T.rows.grossGain : T.rows.grossLoss}</dt><dd>{money(Math.abs(r.gross))}</dd></div>
              <div><dt>{T.rows.tax}</dt><dd>{r.tax ? `−${money(r.tax)}` : money(0)}</dd></div>
              <div><dt>{r.net >= 0 ? T.rows.netGain : T.rows.netLoss}</dt><dd>{money(Math.abs(r.net))}</dd></div>
              <div><dt>{T.rows.netPct}</dt><dd>{signedPct(Math.round(r.netPct * 100) / 100)}</dd></div>
            </dl>
            <div className="calc-barra" aria-hidden="true">
              <i className="b-cap" style={{ width: `${(r.recovered / scale) * 100}%` }} />
              {r.netGain > 0 && <i className="b-gan" style={{ width: `${(r.netGain / scale) * 100}%` }} />}
              {r.loss > 0 && <i className="b-per" style={{ width: `${(r.loss / scale) * 100}%` }} />}
            </div>
            <p className="calc-legenda">
              {T.barRecovered}: {money(r.recovered)}
              {r.netGain > 0 && <> · {T.barGain}: {money(r.netGain)}</>}
              {r.loss > 0 && <> · {T.barLoss}: {money(r.loss)}</>}
            </p>
            {r.liquidation === 0 && <p className="calc-legenda">{T.zero}</p>}
          </>
        )}
        <p className="calc-aviso">{T.warnTool}</p>
        <p className="calc-aviso">{T.warnTax}</p>
        <p className="calc-aviso">{T.warnRisk}</p>
        {cta && <a className="btn btn-gold" href={cta.href} onClick={() => track('investment_opportunities_click', { ...context, cta_position: 'calculator', cta_destination: cta.href })}>{cta.label}</a>}
        {fullPageHref && (
          <p className="calc-mais"><a href={fullPageHref} onClick={() => track('liquidation_calculator_fullpage_click', context)}>{T.full}</a></p>
        )}
      </div>
    </div>
  );
};
