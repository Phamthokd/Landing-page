import { useTranslations } from 'next-intl';

export function MetaFooter() {
  const common = useTranslations('common');

  return (
    <section>
      <div className="w meta">
        <p>{common('metaCompany')}</p>
        <p>{common('metaNote')}</p>
      </div>
    </section>
  );
}
