import { useMessages, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { MetaFooter } from './MetaFooter';
import { SolutionsBoard } from './SolutionsBoard';

export function RuleEngineGuideView() {
  const common = useTranslations('common');
  const messages = useMessages();
  const guide = messages.ruleEngineGuide;

  return (
    <>
      <article>
        <section className="blue dh">
          <div className="w">
            <nav className="crumb" aria-label={common('breadcrumbAria')}>
              <Link href="/">{common('homeCrumb')}</Link>
              <span aria-current="page">{guide.breadcrumb}</span>
            </nav>
            <div>
              <h1>{guide.title}</h1>
              <p className="lead">{guide.lead}</p>
            </div>
          </div>
        </section>

        <section className="sec tight">
          <div className="w two">
            <h2>{guide.howTitle}</h2>
            <ol className="steps" style={{ margin: 0 }}>
              {guide.steps.map((step) => (
                <li key={step.title}>
                  <b>{step.title}</b>
                  <span>{step.description}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec tight wash">
          <div className="w">
            <div className="intro">
              <h2>{guide.compareTitle}</h2>
            </div>
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="col">{guide.compareHeaders.criterion}</th>
                  <th scope="col">{guide.compareHeaders.hardCoded}</th>
                  <th scope="col">{guide.compareHeaders.ruleEngine}</th>
                </tr>
              </thead>
              <tbody>
                {guide.compareRows.map((row) => (
                  <tr key={row.criterion}>
                    <td>{row.criterion}</td>
                    <td data-l={guide.compareHeaders.hardCoded}>
                      {row.hardCoded}
                    </td>
                    <td data-l={guide.compareHeaders.ruleEngine}>
                      {row.ruleEngine}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="sec tight">
          <div className="w two">
            <h2>{guide.whenTitle}</h2>
            <div className="body">
              <ul className="dots">
                {guide.whenBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p style={{ marginTop: '20px' }}>{guide.whenNote}</p>
            </div>
          </div>
        </section>

        <section className="sec tight wash">
          <div className="w two">
            <h2>{guide.speedTitle}</h2>
            <div className="body">
              {guide.speedParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {guide.referenceUrl ? (
                <p className="small">
                  {guide.referencePrefix}{' '}
                  <a
                    href={guide.referenceUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {guide.referenceLabel}
                  </a>
                  .
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </article>

      <section className="sec tight">
        <div className="w">
          <div className="intro">
            <h2>{guide.examplesTitle}</h2>
          </div>
          <SolutionsBoard />
        </div>
      </section>

      <MetaFooter />
    </>
  );
}
