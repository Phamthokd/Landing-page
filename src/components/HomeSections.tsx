import { useMessages, useTranslations } from 'next-intl';
import { getSolutionRoute } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { SolutionSlug } from '@/types/content';
import { MetaFooter } from './MetaFooter';
import { PilotRequestForm } from './PilotRequestForm';
import { SolutionsBoard } from './SolutionsBoard';

export function HomeSections() {
  const common = useTranslations('common');
  const solutionsT = useTranslations('solutionsSection');
  const scaleT = useTranslations('scaleSection');
  const howT = useTranslations('howItWorksSection');
  const pilotsT = useTranslations('pilotsSection');
  const faqT = useTranslations('homeFaq');
  const contactT = useTranslations('contactSection');

  const messages = useMessages();
  const scaleItems = messages.scaleSection.items;
  const scaleTicks = messages.scaleSection.ticks;
  const steps = messages.howItWorksSection.steps;
  const jsonKeys = messages.howItWorksSection.jsonKeys;
  const pilotItems = messages.pilotsSection.items;
  const faqItems = messages.homeFaq.items;

  return (
    <>
      <section className="sec" id="giai-phap">
        <div className="w">
          <div className="intro">
            <h2>{solutionsT('title')}</h2>
          </div>
          <SolutionsBoard id="board" />
        </div>
      </section>

      <section className="sec wash" id="so-lieu">
        <div className="w">
          <div className="intro">
            <h2>{scaleT('title')}</h2>
            <p>{scaleT('subtitle')}</p>
          </div>
          <div className="scale" id="scale">
            {scaleItems.map((item) => (
              <div className="sc" key={item.label}>
                <span>{item.label}</span>
                <div className="bar">
                  <i
                    className={item.isMax ? 'max' : undefined}
                    style={{ width: item.width }}
                  />
                </div>
                <b>{item.value}</b>
              </div>
            ))}
            <div className="sc ax" aria-hidden="true">
              <span />
              <div>
                {scaleTicks.map((tick) => (
                  <span key={tick}>{tick}</span>
                ))}
              </div>
              <b />
            </div>
          </div>
          <p className="small">{scaleT('footnote')}</p>
        </div>
      </section>

      <section className="sec" id="cach-lam">
        <div className="w duo">
          <div>
            <h2>{howT('title')}</h2>
            <ol className="steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <b>{step.title}</b>
                  <span>{step.description}</span>
                </li>
              ))}
            </ol>
            <Link className="txt" href="/engine-luat-la-gi">
              {common('ruleEngineLink')}
            </Link>
          </div>
          <figure>
            <pre tabIndex={0} aria-label={howT('jsonAria')} id="json">
              {'{\n  '}
              <em>&quot;{jsonKeys.nameKey}&quot;</em>
              {`: "${jsonKeys.nameVal}",\n  `}
              <em>&quot;{jsonKeys.andKey}&quot;</em>
              {': [\n    { '}
              <em>&quot;{jsonKeys.ukcKey}&quot;</em>
              {': { '}
              <em>&quot;{jsonKeys.fromKey}&quot;</em>
              {': 1.5 } },\n    { '}
              <em>&quot;{jsonKeys.orKey}&quot;</em>
              {': [\n      { '}
              <em>&quot;{jsonKeys.hazKey}&quot;</em>
              {': false },\n      { '}
              <em>&quot;{jsonKeys.yardKey}&quot;</em>
              {': true }\n    ]},\n    { '}
              <em>&quot;{jsonKeys.notKey}&quot;</em>
              {': { '}
              <em>&quot;{jsonKeys.stormKey}&quot;</em>
              {': { '}
              <em>&quot;{jsonKeys.fromKey}&quot;</em>
              {': 12 } } }\n  ]\n}'}
            </pre>
            <figcaption className="small">{howT('jsonCaption')}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec wash" id="chay-thu">
        <div className="w">
          <div className="intro">
            <h2>{pilotsT('title')}</h2>
            <p>{pilotsT('subtitle')}</p>
          </div>
          <div className="gantt" id="gantt">
            {pilotItems.map((item) => (
              <Link
                key={item.id}
                href={getSolutionRoute(item.slug as SolutionSlug)}
              >
                <div>
                  <b>{item.title}</b>
                  <small>{item.needs}</small>
                </div>
                <div className="wk">
                  <i style={{ width: item.minWidth }} />
                  <i style={{ width: item.maxWidth }} />
                  <span>{item.duration}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="cau-hoi">
        <div className="w">
          <div className="intro">
            <h2>{faqT('title')}</h2>
          </div>
          <div className="qa">
            {faqItems.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sign" id="lien-he">
        <div className="w two">
          <div className="who">
            <h2>{contactT('title')}</h2>
            <p>{contactT('subtitle')}</p>
            <dl>
              <div>
                <dt>{contactT('orgLabel')}</dt>
                <dd>{contactT('orgValue')}</dd>
              </div>
              <div>
                <dt>{contactT('companyLabel')}</dt>
                <dd>{contactT('companyValue')}</dd>
              </div>
              <div>
                <dt>{contactT('taxIdLabel')}</dt>
                <dd>{contactT('taxIdValue')}</dd>
              </div>
            </dl>
          </div>
          <PilotRequestForm />
        </div>
      </section>

      <MetaFooter />
    </>
  );
}
