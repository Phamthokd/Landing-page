'use client';

import { useMessages, useTranslations } from 'next-intl';
import { getSolutionRoute } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { IconKey, SolutionId, SolutionSlug } from '@/types/content';
import { SolutionIcon } from './Icons';
import { MetaFooter } from './MetaFooter';
import { RuleDemo } from './RuleDemo';

interface SolutionDetailViewProps {
  solutionId: SolutionId;
  slug: SolutionSlug;
  icon: IconKey;
}

export function SolutionDetailView({
  solutionId,
  slug,
  icon,
}: SolutionDetailViewProps) {
  const common = useTranslations('common');
  const messages = useMessages();
  const content = messages.solutionDetails[slug];

  function saveSelectedSolution() {
    try {
      sessionStorage.setItem('nx-sol', solutionId);
    } catch {
      // Ignore storage access errors
    }
  }

  return (
    <>
      <section className="blue dh">
        <div className="w">
          <nav className="crumb" aria-label={common('breadcrumbAria')}>
            <Link href="/">{common('homeCrumb')}</Link>
            <Link href={{ pathname: '/', hash: 'giai-phap' }}>
              {common('allSolutionsCrumb')}
            </Link>
            <span aria-current="page">{content.breadcrumb}</span>
          </nav>
          <div>
            <h1>{content.title}</h1>
            <p className="lead">{content.lead}</p>
          </div>
          <span className="pic">
            <SolutionIcon name={icon} />
          </span>
        </div>
      </section>

      <section className="sec tight">
        <div className="w two">
          <h2>{content.summaryTitle}</h2>
          <div>
            <p className="body" style={{ marginBottom: '22px' }}>
              {content.summaryLead}
            </p>
            <dl className="facts">
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sec tight wash">
        <div className="w two">
          <h2>{content.problemTitle}</h2>
          <div className="body">
            {content.problemParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="w duo">
          <div>
            <h2 style={{ marginBottom: '28px' }}>{content.approachTitle}</h2>
            <ul className="pts">
              {content.points.map((point) => (
                <li key={point.title}>
                  <b>{point.title}</b>
                  <span>{point.description}</span>
                </li>
              ))}
            </ul>
            <Link className="txt" href="/engine-luat-la-gi">
              {common('ruleEngineLink')}
            </Link>
          </div>

          <RuleDemo
            id="demo2"
            singleSolutionId={solutionId}
            washBackground
          />
        </div>
      </section>

      <section className="sec tight wash">
        <div className="w two">
          <h2>{content.resultsTitle}</h2>
          <div>
            <table>
              <tbody>
                {content.results.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {content.referenceUrl ? (
              <p className="small">
                {content.referencePrefix}{' '}
                <a
                  href={content.referenceUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {content.referenceLabel}
                </a>
                .
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="w two">
          <h2>{content.limitsTitle}</h2>
          <ul className="lim body">
            {content.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tight wash">
        <div className="w">
          <div className="intro">
            <h2>{content.faqTitle}</h2>
          </div>
          <div className="qa">
            {content.faq.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tight sign ask">
        <div className="w two">
          <h2>{content.pilotTitle}</h2>
          <div className="body">
            <p className="lead">
              <b>{content.pilotLookingForPrefix}</b> {content.pilotLookingFor}
            </p>
            <ol>
              {content.pilotSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="acts">
              <Link
                className="btn"
                href={{ pathname: '/', hash: 'lien-he' }}
                onClick={saveSelectedSolution}
              >
                {content.pilotPrimaryCta}
              </Link>
              <Link
                className="btn alt"
                href={getSolutionRoute(content.nextSlug as SolutionSlug)}
              >
                {content.pilotNextCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MetaFooter />
    </>
  );
}
