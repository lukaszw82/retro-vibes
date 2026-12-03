import { describe, expect, it } from 'vitest';
import type { Title } from './types';
import {
  filterTitles,
  getCollectionStats,
  getOwnedPlatforms,
  resolveActiveCopy,
} from './catalog';

const FIXTURE_TITLES: Title[] = [
  {
    slug: 'the-witcher-3',
    name: 'The Witcher 3: Wild Hunt',
    releaseYear: 2015,
    description: 'Open-world dark fantasy RPG.',
    thoughts: 'Printed map in the PS4 box is unbeatable.',
    copies: [
      { id: 'w3-ps4', platform: 'PlayStation 4', ownership: 'physical', note: 'CIB with map' },
      { id: 'w3-switch', platform: 'Nintendo Switch', ownership: 'digital', note: 'eShop sale' },
    ],
  },
  {
    slug: 'the-last-ninja',
    name: 'The Last Ninja',
    releaseYear: 1987,
    copies: [{ id: 'ln-c64', platform: 'Commodore 64', ownership: 'physical', note: 'Cassette' }],
  },
  {
    slug: 'hades',
    name: 'Hades',
    releaseYear: 2020,
    copies: [{ id: 'hades-ps5', platform: 'PlayStation 5', ownership: 'digital' }],
  },
];

describe('filterTitles', () => {
  it('requires platform and ownership filters to match on the same Copy', () => {
    const switchPhysical = filterTitles(FIXTURE_TITLES, {
      platform: 'Nintendo Switch',
      ownership: 'physical',
      query: '',
    });
    expect(switchPhysical).toEqual([]);

    const switchDigital = filterTitles(FIXTURE_TITLES, {
      platform: 'Nintendo Switch',
      ownership: 'digital',
      query: '',
    });
    expect(switchDigital.map((t) => t.slug)).toEqual(['the-witcher-3']);
  });

  it('matches case-insensitive search across title name, thoughts, platform, and copy note', () => {
    expect(
      filterTitles(FIXTURE_TITLES, { platform: 'ALL', ownership: 'ALL', query: 'cassette' }).map(
        (t) => t.slug
      )
    ).toEqual(['the-last-ninja']);

    expect(
      filterTitles(FIXTURE_TITLES, { platform: 'ALL', ownership: 'ALL', query: 'PRINTED MAP' }).map(
        (t) => t.slug
      )
    ).toEqual(['the-witcher-3']);
  });
});

describe('resolveActiveCopy', () => {
  it('prefers an explicit copy selection when present on the Title', () => {
    const copy = resolveActiveCopy(FIXTURE_TITLES[0], {
      selectedCopyId: 'w3-switch',
      platform: 'PlayStation 4',
      ownership: 'physical',
    });
    expect(copy.id).toBe('w3-switch');
  });

  it('falls back to the Copy matching active filters, then the first Copy', () => {
    const filteredCopy = resolveActiveCopy(FIXTURE_TITLES[0], {
      platform: 'Nintendo Switch',
      ownership: 'ALL',
    });
    expect(filteredCopy.id).toBe('w3-switch');

    const fallbackCopy = resolveActiveCopy(FIXTURE_TITLES[0], {
      selectedCopyId: 'non-existent',
      platform: 'Commodore 64',
      ownership: 'ALL',
    });
    expect(fallbackCopy.id).toBe('w3-ps4');
  });
});

describe('getOwnedPlatforms and getCollectionStats', () => {
  it('lists priority platforms (Switch 2, Switch, PS5, PS4, PS3) first, then the rest alphabetically', () => {
    const orderedFixture: Title[] = [
      ...FIXTURE_TITLES,
      {
        slug: 'mp4',
        name: 'Metroid Prime 4',
        copies: [{ id: 'mp4-sw2', platform: 'Nintendo Switch 2', ownership: 'physical' }],
      },
      {
        slug: 'halo',
        name: 'Halo',
        copies: [{ id: 'halo-xb', platform: 'Xbox', ownership: 'physical' }],
      },
      {
        slug: 'mk',
        name: 'Mortal Kombat',
        copies: [{ id: 'mk-ps3', platform: 'PlayStation 3', ownership: 'physical' }],
      },
    ];

    expect(getOwnedPlatforms(orderedFixture)).toEqual([
      'Nintendo Switch 2',
      'Nintendo Switch',
      'PlayStation 5',
      'PlayStation 4',
      'PlayStation 3',
      'Commodore 64',
      'Xbox',
    ]);
  });

  it('tallies total Titles, Physical Copies, Digital Licenses, and per-Platform Title counts', () => {
    const stats = getCollectionStats(FIXTURE_TITLES);
    expect(stats).toEqual({
      totalTitles: 3,
      physicalCopies: 2,
      digitalLicenses: 2,
      titlesByPlatform: {
        'Commodore 64': 1,
        'PlayStation 4': 1,
        'Nintendo Switch': 1,
        'PlayStation 5': 1,
      },
    });
  });
});

