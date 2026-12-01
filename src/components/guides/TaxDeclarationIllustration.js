'use client';

import { useState } from 'react';
import { illustrativeDeclaration } from '@/lib/liquidation';
import { formatEuros } from '@/lib/format';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Guide 16: a hypothetical settlement (the 5.000 € example of guide 15) carried to a didactic version of table 4B of
// Annex E. Not a calculator and not the official form: no inputs, no NIF (the payer's comes from the tax document),
// no final tax. The selector only switches between the two fixed englobamento scenarios; the table shows both,
// always in the server HTML. Portuguese field names stay, each with its explanation in the page language.
export const TaxDeclarationIllustration = ({ data, context, locale = 'es' }) => {
  const t = GUIDE_UI[locale].declaration;
  const money = (cents) => formatEuros(locale, cents / 100);
  const ref = useTrackView('tax_declaration_illustration_view', context);
  const [selected, setSelected] = useState(data.scenarios[0].id);
  const scenario = data.scenarios.find((s) => s.id === selected);
  const all = data.scenarios.map((s) => illustrativeDeclaration({ ...data.example, inclusionPct: s.inclusionPct }));
  const d = all[data.scenarios.indexOf(scenario)];
  const { form } = data;

  const select = (id) => {
    setSelected(id);
    // Generic interaction only: the chosen scenario says nothing about the visitor's tax situation.
    track('tax_declaration_example_interaction', context);
  };

  return (
    <section className="desglose declaracion" aria-labelledby="declaracion-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="declaracion-titulo">{data.title}</p>

      <div className="decl-bloque">
        <p className="decl-sub">{t.settlement}</p>
        <dl className="desglose-filas">
          <div><dt>{t.contributedReturned}</dt><dd>{money(d.recovered)}</dd></div>
          <div><dt>{t.gross}</dt><dd>{money(d.gross)}</dd></div>
          <div><dt>{t.tax}</dt><dd>{money(d.tax)}</dd></div>
          <div><dt>{t.net}</dt><dd>{money(d.net)}</dd></div>
          <div><dt>{t.total}</dt><dd>{money(d.liquidation)}</dd></div>
        </dl>
      </div>

      <p className="decl-flecha" aria-hidden="true">↓</p>

      <div className="decl-bloque">
        <p className="decl-sub">{data.scenariosTitle}</p>
        <div className="desglose-selector" role="group" aria-label={data.scenariosTitle}>
          {data.scenarios.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === selected} onClick={() => select(s.id)}>{s.label}</button>
          ))}
        </div>
        <div className="decl-form" aria-live="polite">
          <header>
            <span><strong>{form.title}</strong><small>{form.section}</small></span>
            <b className="decl-codigo">{form.incomeCode}</b>
          </header>
          <dl>
            <div><dt>NIF da entidade devedora<small>{t.payer}</small></dt><dd>{form.payerTaxId}</dd></div>
            <div><dt>Código dos rendimentos<small>{t.code}</small></dt><dd>{form.incomeCode}</dd></div>
            <div><dt>Titular<small>{form.holderNote}</small></dt><dd>{form.holder}</dd></div>
            <div><dt>Rendimentos<small>{t.declared}</small></dt><dd>{money(d.declared)}</dd></div>
            <div><dt>Retenções na fonte<small>{t.withheld}</small></dt><dd>{money(d.withheld)}</dd></div>
          </dl>
          <p className="decl-nota">{scenario.explanation}</p>
        </div>
      </div>

      {data.disclaimers.map((x) => <p key={x} className="desglose-aviso">{x}</p>)}
      <p className="decl-oficial">{data.officialForm}</p>
      <a
        className="btn btn-gold"
        href={data.cta.href}
        onClick={() => track('investment_opportunities_click', { ...context, cta_position: 'tax_declaration', cta_destination: data.cta.href })}
      >
        {data.cta.label}
      </a>

      <div className="tabela-scroll desglose-comparativa">
        <table className="tabela" aria-describedby="declaracion-nota">
          <caption>{t.caption}</caption>
          <thead>
            <tr><th scope="col">{t.concept}</th>{data.scenarios.map((s) => <th key={s.id} scope="col">{s.column}</th>)}</tr>
          </thead>
          <tbody>
            <tr><th scope="row">{t.returned}</th>{all.map((x, i) => <td key={i}>{money(x.recovered)}</td>)}</tr>
            <tr><th scope="row">{t.grossShort}</th>{all.map((x, i) => <td key={i}>{money(x.gross)}</td>)}</tr>
            <tr><th scope="row">{t.declared}</th>{all.map((x, i) => <td key={i}>{money(x.declared)}</td>)}</tr>
            <tr><th scope="row">{t.withheld}</th>{all.map((x, i) => <td key={i}>{money(x.withheld)}</td>)}</tr>
            <tr><th scope="row">{t.annexCode}</th>{all.map((x, i) => <td key={i}>{form.incomeCode}</td>)}</tr>
          </tbody>
        </table>
        <p className="desglose-aviso" id="declaracion-nota">{data.tableNote}</p>
      </div>
    </section>
  );
};
