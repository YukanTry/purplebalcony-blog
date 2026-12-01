import { GUIDE_UI } from '@/i18n/messages/guideUi';

// Static, illustrative liquidation statement (guide 9): readable without JavaScript, never a real document.
export const LiquidationExample = ({ data, locale = 'es' }) => {
  const total = data.bar.capital + data.bar.net;
  return (
    <figure className="liquidacao">
      <table className="tabela">
        <caption>{GUIDE_UI[locale].exampleCaption}</caption>
        <tbody>
          {data.rows.map(([label, amount]) => <tr key={label}><th scope="row">{label}</th><td>{amount}</td></tr>)}
        </tbody>
        <tfoot><tr><th scope="row">{data.total[0]}</th><td>{data.total[1]}</td></tr></tfoot>
      </table>
      <div className="calc-barra" aria-hidden="true">
        <i className="b-cap" style={{ width: `${(data.bar.capital / total) * 100}%` }} />
        <i className="b-gan" style={{ width: `${(data.bar.net / total) * 100}%` }} />
      </div>
      <figcaption>{data.note}</figcaption>
    </figure>
  );
};
