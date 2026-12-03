export type Platform =
  | 'Commodore 64'
  | 'Nintendo Switch'
  | 'Nintendo Switch 2'
  | 'PlayStation 3'
  | 'PlayStation 4'
  | 'PlayStation 5'
  | 'Xbox'
  | 'Xbox 360'
  | 'Xbox One'
  | 'Xbox Series X|S';

export type Ownership = 'physical' | 'digital';

export interface Photo {
  src: string;
  caption?: string;
}

export interface Copy {
  id: string;
  platform: Platform;
  ownership: Ownership;
  note?: string;
  photos?: Photo[];
}

export interface Title {
  slug: string;
  name: string;
  releaseYear?: number;
  description?: string;
  thoughts?: string;
  copies: readonly [Copy, ...Copy[]];
}

export interface PlatformMeta {
  shortName: string;
  accent: string;
  era: string;
}

export const PLATFORM_ORDER: readonly Platform[] = [
  'Commodore 64',
  'Xbox',
  'PlayStation 3',
  'Xbox 360',
  'PlayStation 4',
  'Xbox One',
  'Nintendo Switch',
  'PlayStation 5',
  'Xbox Series X|S',
  'Nintendo Switch 2',
];

export const PLATFORM_META: Record<Platform, PlatformMeta> = {
  'Commodore 64': { shortName: 'C64', accent: '#d98a3c', era: '1982' },
  'Nintendo Switch': { shortName: 'SWITCH', accent: '#e62429', era: '2017' },
  'Nintendo Switch 2': { shortName: 'SWITCH 2', accent: '#ff385c', era: '2025' },
  'PlayStation 3': { shortName: 'PS3', accent: '#4d7cfe', era: '2006' },
  'PlayStation 4': { shortName: 'PS4', accent: '#2563eb', era: '2013' },
  'PlayStation 5': { shortName: 'PS5', accent: '#0284c7', era: '2020' },
  Xbox: { shortName: 'XBOX', accent: '#16a34a', era: '2001' },
  'Xbox 360': { shortName: 'X360', accent: '#22c55e', era: '2005' },
  'Xbox One': { shortName: 'XB1', accent: '#15803d', era: '2013' },
  'Xbox Series X|S': { shortName: 'XSX', accent: '#166534', era: '2020' },
};
