import { useMessages } from 'next-intl';
import { getSolutionRoute } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { IconKey } from '@/types/content';
import { ArrowGoIcon, SolutionIcon } from './Icons';

export function SolutionsBoard({ id }: { id?: string }) {
  const messages = useMessages();
  const items = messages.solutionsSection.items;

  return (
    <div className="board" id={id}>
      {items.map((item) => (
        <Link
          key={item.id}
          href={getSolutionRoute(
            item.slug as Parameters<typeof getSolutionRoute>[0]
          )}
        >
          <span className="pic">
            <SolutionIcon name={item.icon as IconKey} />
          </span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
          </div>
          <div className="fig">
            <b>{item.metricValue}</b>
            <span>{item.metricLabel}</span>
          </div>
          <ArrowGoIcon />
        </Link>
      ))}
    </div>
  );
}
