import { useTranslations } from 'next-intl';

export function MetaFooter() {
  const common = useTranslations('common');

  return (
    <section>
      <div className="w meta">
        <p>
          {common('metaOwner')}{' '}
          <time dateTime={common('metaDateIso')}>
            {common('metaDateDisplay')}
          </time>
          .
        </p>
        <p>{common('metaNote')}</p>
      </div>
    </section>
  );
}
