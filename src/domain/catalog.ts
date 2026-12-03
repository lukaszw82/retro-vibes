import { PRIORITY_PLATFORMS, type Copy, type Ownership, type Platform, type Title } from './types';

export interface CatalogFilter {
  platform: Platform | 'ALL';
  ownership: Ownership | 'ALL';
  query: string;
}

export interface ActiveCopyOptions {
  selectedCopyId?: string;
  platform: Platform | 'ALL';
  ownership: Ownership | 'ALL';
}

export interface CollectionStats {
  totalTitles: number;
  physicalCopies: number;
  digitalLicenses: number;
  titlesByPlatform: Partial<Record<Platform, number>>;
}

function copyMatchesFilter(
  copy: Copy,
  filter: Pick<CatalogFilter, 'platform' | 'ownership'>
): boolean {
  const platformOk = filter.platform === 'ALL' || copy.platform === filter.platform;
  const ownershipOk = filter.ownership === 'ALL' || copy.ownership === filter.ownership;
  return platformOk && ownershipOk;
}

export function filterTitles(titles: readonly Title[], filter: CatalogFilter): Title[] {
  const query = filter.query.trim().toLowerCase();

  return titles.filter((title) => {
    if (!title.copies.some((copy) => copyMatchesFilter(copy, filter))) {
      return false;
    }
    if (!query) return true;

    const searchable = [
      title.name,
      title.description ?? '',
      title.thoughts ?? '',
      ...title.copies.map((copy) => `${copy.platform} ${copy.ownership} ${copy.note ?? ''}`),
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(query);
  });
}

export function resolveActiveCopy(title: Title, options: ActiveCopyOptions): Copy {
  if (options.selectedCopyId) {
    const selected = title.copies.find((copy) => copy.id === options.selectedCopyId);
    if (selected) return selected;
  }

  if (options.platform !== 'ALL' || options.ownership !== 'ALL') {
    const matched = title.copies.find((copy) => copyMatchesFilter(copy, options));
    if (matched) return matched;
  }

  return title.copies[0];
}

export function getOwnedPlatforms(titles: readonly Title[]): Platform[] {
  const owned = new Set<Platform>();
  for (const title of titles) {
    for (const copy of title.copies) {
      owned.add(copy.platform);
    }
  }

  const priority = PRIORITY_PLATFORMS.filter((platform) => owned.has(platform));
  const prioritySet = new Set<Platform>(priority);
  const remaining = Array.from(owned)
    .filter((platform) => !prioritySet.has(platform))
    .sort((a, b) => a.localeCompare(b));

  return [...priority, ...remaining];
}

export function getCollectionStats(titles: readonly Title[]): CollectionStats {
  let physicalCopies = 0;
  let digitalLicenses = 0;
  const titlesByPlatform: Partial<Record<Platform, number>> = {};

  for (const title of titles) {
    const platformsForTitle = new Set<Platform>();
    for (const copy of title.copies) {
      if (copy.ownership === 'physical') physicalCopies++;
      else digitalLicenses++;
      platformsForTitle.add(copy.platform);
    }
    for (const platform of platformsForTitle) {
      titlesByPlatform[platform] = (titlesByPlatform[platform] ?? 0) + 1;
    }
  }

  return {
    totalTitles: titles.length,
    physicalCopies,
    digitalLicenses,
    titlesByPlatform,
  };
}
