import type { IconKey, SolutionId, SolutionRoutePath, SolutionSlug } from '@/types/content';

export interface SolutionRegistryItem {
  id: SolutionId;
  slug: SolutionSlug;
  route: SolutionRoutePath;
  icon: IconKey;
}

export const SOLUTIONS_REGISTRY: readonly SolutionRegistryItem[] = [
  {
    id: 'xep-lich',
    slug: 'xep-lich-cang-bien-san-bay',
    route: '/giai-phap/xep-lich-cang-bien-san-bay',
    icon: 'port',
  },
  {
    id: 'giao-duc',
    slug: 'kiem-tra-dang-ky-hoc-phan',
    route: '/giai-phap/kiem-tra-dang-ky-hoc-phan',
    icon: 'cap',
  },
  {
    id: 'mang-6g',
    slug: 'phan-lat-cat-mang-6g',
    route: '/giai-phap/phan-lat-cat-mang-6g',
    icon: 'tower',
  },
  {
    id: 'gateway',
    slug: 'api-gateway-hop-nhat',
    route: '/giai-phap/api-gateway-hop-nhat',
    icon: 'gate',
  },
  {
    id: 'nha-may',
    slug: 'dieu-khien-phan-tan-nha-may-hoa-chat',
    route: '/giai-phap/dieu-khien-phan-tan-nha-may-hoa-chat',
    icon: 'plant',
  },
  {
    id: 'vat-lieu',
    slug: 'tim-vat-lieu-theo-tinh-chat',
    route: '/giai-phap/tim-vat-lieu-theo-tinh-chat',
    icon: 'atom',
  },
] as const;

export function getSolutionBySlug(slug: string): SolutionRegistryItem | undefined {
  return SOLUTIONS_REGISTRY.find((item) => item.slug === slug);
}

export function getSolutionRoute(slug: SolutionSlug): SolutionRoutePath {
  return `/giai-phap/${slug}`;
}

export const NAV_HASH_LINKS = [
  { key: 'solutions', hash: 'giai-phap' },
  { key: 'measurements', hash: 'so-lieu' },
  { key: 'howItWorks', hash: 'cach-lam' },
  { key: 'pilots', hash: 'chay-thu' },
  { key: 'contact', hash: 'lien-he' },
] as const;
