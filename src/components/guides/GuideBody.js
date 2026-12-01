import Image from 'next/image';
import { ArticleBodyFrame } from '@/components/articles/ArticleBodyFrame';
import { DocChecklist } from '@/components/guides/DocChecklist';
import { RenovationShowcase } from '@/components/guides/RenovationShowcase';
import { PropertyCycle } from '@/components/guides/PropertyCycle';
import { SettlementBreakdown } from '@/components/guides/SettlementBreakdown';
import { TaxDeclarationIllustration } from '@/components/guides/TaxDeclarationIllustration';
import { TaxScenarioComparison } from '@/components/guides/TaxScenarioComparison';
import { IncomeTaxBrackets } from '@/components/guides/IncomeTaxBrackets';
import { SettlementToCertificate } from '@/components/guides/SettlementToCertificate';
import { CorporateTaxRates } from '@/components/guides/CorporateTaxRates';
import { ParticipationExemption } from '@/components/guides/ParticipationExemption';
import { InvestmentModelPillars } from '@/components/guides/InvestmentModelPillars';
import { INVESTMENT_MODEL_PILLARS } from '@/content/pillars';
import { TrackedLink } from '@/components/guides/TrackedLink';
import { LiquidationCalculator } from '@/components/tools/LiquidationCalculator';
import { LiquidationExample } from '@/components/tools/LiquidationExample';
import { guideContext } from '@/lib/track';
import { GUIDE_UI } from '@/i18n/messages/guideUi';

// Click event by destination: our app or the opportunities page on www; anything else is a plain link.
const linkEvent = (href) => {
  if (href.startsWith('https://app.purplebalcony.com')) return 'investor_app_click';
  if (href.includes('purplebalcony.com/investors')) return 'investment_opportunities_click';
  return 'guide_link_click';
};

// The approved text of a cluster guide, as plain strings: intro (with an optional process component),
// H2 sections (optional table, report card, checklist, CTA or steps), visible FAQs, the closing with its
// links, and the sources (named, never linked: no authority to other sites). The legal note comes from the frame.
// `toolHref` is the calculator page when it is live in this environment (else no link to it); `guideHref(n)`
// gives another guide's path only while that guide is live, so no link ever points to an unpublished page.
export const GuideBody = ({ locale, shared, t, n, path, cluster, toolHref, guideHref = () => null }) => {
  const context = guideContext({ n, path, cluster, locale });
  const guideLinks = (t.closing.guideLinks ?? []).map((g) => ({ ...g, href: guideHref(g.n) })).filter((g) => g.href);
  return (
    <ArticleBodyFrame locale={locale} shared={shared}>
      {t.intro.map((p, i) => <p key={p} className={i === 0 ? 'lead' : undefined}>{p}</p>)}

      {t.showcase && <RenovationShowcase data={t.showcase} context={context} />}

      {t.process && (
        <section className="pasos" aria-labelledby="pasos-titulo">
          <p className="pasos-titulo" id="pasos-titulo">{t.process.title}</p>
          <p className="pasos-sub">{t.process.subtitle}</p>
          <ol>{t.process.steps.map(([h, text]) => <li key={h}><strong>{h}</strong><span>{text}</span></li>)}</ol>
          <div className="pasos-acoes">
            {t.process.ctas.map((c) => (
              <TrackedLink
                key={c.href}
                className={c.primary ? 'btn btn-gold' : 'btn btn-outline'}
                href={c.href}
                event={c.primary ? 'investment_registration_cta_click' : linkEvent(c.href)}
                position="process"
                context={context}
              >
                {c.label}
              </TrackedLink>
            ))}
          </div>
          <p className="pasos-aviso">{t.process.note}</p>
        </section>
      )}

      {t.sections.map((s) => (
        <section key={s.h} aria-label={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((p) => <p key={p}>{p}</p>)}
          {s.figure && (
            <figure className="guia-figura">
              <Image src={s.figure.src} alt={s.figure.alt} width={s.figure.width} height={s.figure.height} sizes="(max-width: 720px) 100vw, 680px" />
              <figcaption>{s.figure.caption}</figcaption>
            </figure>
          )}
          {s.table && (
            <div className="tabela-scroll">
              <table className="tabela">
                <caption>{s.table.caption}</caption>
                <thead><tr>{s.table.head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>
                  {s.table.rows.map(([first, ...rest]) => (
                    <tr key={first}><th scope="row">{first}</th>{rest.map((c, i) => <td key={i}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
              {s.table.note && <p className="desglose-aviso">{s.table.note}</p>}
            </div>
          )}
          {s.card && (
            <figure className="informe">
              <header><strong>{s.card.title}</strong><span>{s.card.subtitle}</span></header>
              <dl>{s.card.blocks.map(([h, text]) => <div key={h}><dt>{h}</dt><dd>{text}</dd></div>)}</dl>
              <ul>{s.card.foot.map((f) => <li key={f}>{f}</li>)}</ul>
              <figcaption>{s.card.note}</figcaption>
            </figure>
          )}
          {s.example && <LiquidationExample data={s.example} locale={locale} />}
          {s.calculator && <LiquidationCalculator variant="embedded" location={`guide_${n}`} sourcePage={path} fullPageHref={toolHref} locale={locale} />}
          {s.checklist && <DocChecklist data={s.checklist} context={context} />}
          {s.cta && (
            <p className="guia-cta">
              <TrackedLink className="btn btn-outline" href={s.cta.href} event={linkEvent(s.cta.href)} position="section" context={context}>
                {s.cta.label}
              </TrackedLink>
            </p>
          )}
          {s.steps && <ol className="fases">{s.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
          {s.cycle && <PropertyCycle data={s.cycle} context={context} />}
          {s.settlement && <SettlementBreakdown data={s.settlement} context={context} locale={locale} />}
          {s.numbered && (
            <section className="pasos" aria-label={s.numbered.title}>
              <p className="pasos-titulo">{s.numbered.title}</p>
              <ol>{s.numbered.steps.map(([h, text]) => <li key={h}><strong>{h}</strong><span>{text}</span></li>)}</ol>
              <p className="pasos-aviso">{s.numbered.note}</p>
            </section>
          )}
          {s.declaration && <TaxDeclarationIllustration data={s.declaration} context={context} locale={locale} />}
          {s.brackets && <IncomeTaxBrackets irs={s.brackets.irs} highlightPct={s.brackets.highlightPct} data={s.brackets} locale={locale} />}
          {s.taxComparison && <TaxScenarioComparison data={s.taxComparison} context={context} locale={locale} />}
          {s.certificate && <SettlementToCertificate data={s.certificate} context={context} locale={locale} />}
          {s.corporateRates && <CorporateTaxRates irc={s.corporateRates.irc} data={s.corporateRates} locale={locale} />}
          {s.participationExemption && <ParticipationExemption data={s.participationExemption} context={context} locale={locale} />}
          {/* `pillars: true` is the institutional block (src/content/pillars.js); an object brings its own texts. */}
          {s.pillars && (
            <InvestmentModelPillars
              content={s.pillars === true ? INVESTMENT_MODEL_PILLARS[locale] : s.pillars}
              links={Object.fromEntries((s.pillars === true ? INVESTMENT_MODEL_PILLARS[locale] : s.pillars).pillars.filter((p) => p.guide).map((p) => [p.guide, guideHref(p.guide)]))}
              context={context}
            />
          )}
          {/* Link to a related page after the section's components, only while that page is live. */}
          {s.guideCta && guideHref(s.guideCta.n) && (
            <p className="guia-cta">
              <TrackedLink className="btn btn-outline" href={guideHref(s.guideCta.n)} event="investment_related_article_click" position="section" context={context}>
                {s.guideCta.label}
              </TrackedLink>
            </p>
          )}
        </section>
      ))}

      {t.faqs.length > 0 && (
        <>
          <h2>{GUIDE_UI[locale].faq}</h2>
          <dl className="faq">
            {t.faqs.map(([q, a]) => (
              <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
            ))}
          </dl>
        </>
      )}

      <h2 id="fim">{t.closing.h}</h2>
      <p>{t.closing.p}</p>
      {t.closing.p2 && <p>{t.closing.p2}</p>}
      <ul className="guia-links">
        {t.closing.links.map((l) => (
          <li key={l.href}>
            <TrackedLink href={l.href} event={linkEvent(l.href)} position="closing" context={context}>{l.label}</TrackedLink>
          </li>
        ))}
        {guideLinks.map((g) => (
          <li key={g.n}>
            <TrackedLink href={g.href} event="investment_related_article_click" position="closing" context={context}>{g.label}</TrackedLink>
          </li>
        ))}
        {t.closing.toolLink && toolHref && (
          <li>
            <TrackedLink href={toolHref} event="settlement_calculator_click" position="closing" context={context}>{t.closing.toolLink}</TrackedLink>
          </li>
        )}
      </ul>
      {t.closing.note && <p className="fontes-nota">{t.closing.note}</p>}

      {t.sources.length > 0 && (
        <>
          <h2>{t.sourcesTitle}</h2>
          {t.sourcesNote && <p className="fontes-nota">{t.sourcesNote}</p>}
          <ul className="fontes">
            {t.sources.map((s) => (
              <li key={s.label + (s.detail ?? '')}>{s.label}{s.detail && <span>. {s.detail}</span>}</li>
            ))}
          </ul>
        </>
      )}
    </ArticleBodyFrame>
  );
};
