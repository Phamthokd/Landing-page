import { useMessages, useTranslations } from 'next-intl';
import { getSolutionRoute } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from './Icons';

export function Footer() {
  const common = useTranslations('common');
  const messages = useMessages();
  const items = messages.solutionsSection.items;

  return (
    <footer>
      <div className="w">
        <div>
          <Link className="brand" href="/">
            <BrandLogo />
            <span>
              <b translate="no">{common('brandName')}</b>
            </span>
          </Link>
          <p>{common('footerTagline')}</p>
        </div>
        <ul id="flinks">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={getSolutionRoute(
                  item.slug as Parameters<typeof getSolutionRoute>[0]
                )}
              >
                {item.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/engine-luat-la-gi">{common('footerRuleEngine')}</Link>
          </li>
          <li>
            <Link href={{ pathname: '/', hash: 'cau-hoi' }}>
              {common('footerFaq')}
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
