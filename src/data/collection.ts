import type { Title } from '../domain/types';
import { createFallbackCover } from '../ui/fallbackCover';

export const COLLECTION: readonly Title[] = [
  {
    slug: 'the-witcher-3',
    name: 'The Witcher 3: Wild Hunt',
    releaseYear: 2015,
    description:
      'Open-world dark fantasy RPG following Geralt of Rivia across Velen, Novigrad, and Skellige. A rare modern release whose standard physical box still packed a printed map, stickers, and a world compendium.',
    thoughts:
      'One of those games I kept buying again because I never wanted to lose access to it. The PS4 physical box feels like a love letter to 90s big-box releases—real paper maps and a thank-you note inside.',
    copies: [
      {
        id: 'witcher3-ps4',
        platform: 'PlayStation 4',
        ownership: 'physical',
        note: 'Complete Edition · CIB with printed map & compendium',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'PS4 Complete Edition Box',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'box',
              palette: ['#1e1b2e', '#dc2626', '#fbbf24'],
            }),
            caption: 'Front case & slipcover',
          },
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'Blu-ray Disc & Booklet',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'media',
              palette: ['#171923', '#dc2626', '#f59e0b'],
            }),
            caption: 'Blu-ray disc and printed compendium',
          },
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'Northern Realms Paper Map',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'screen',
              palette: ['#1a1625', '#991b1b', '#fcd34d'],
            }),
            caption: 'Fold-out map & wolf medallion stickers',
          },
        ],
      },
      {
        id: 'witcher3-ps5',
        platform: 'PlayStation 5',
        ownership: 'physical',
        note: 'Next-Gen Complete Edition Disc',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'PS5 Next-Gen Edition',
              platform: 'PlayStation 5',
              ownership: 'physical',
              kind: 'box',
              palette: ['#0f172a', '#38bdf8', '#fbbf24'],
            }),
            caption: 'PS5 Complete Edition box art',
          },
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'PS5 Ultra HD Blu-ray',
              platform: 'PlayStation 5',
              ownership: 'physical',
              kind: 'media',
              palette: ['#0c1220', '#38bdf8', '#e2e8f0'],
            }),
            caption: 'Complete build right on the disc',
          },
        ],
      },
      {
        id: 'witcher3-switch',
        platform: 'Nintendo Switch',
        ownership: 'digital',
        note: 'eShop digital license — bought on sale for travel',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Witcher 3',
              subtitle: 'Nintendo eShop License',
              platform: 'Nintendo Switch',
              ownership: 'digital',
              kind: 'screen',
              palette: ['#261420', '#e62429', '#fbbf24'],
            }),
            caption: 'Handheld mode on Switch (digital entitlement)',
          },
        ],
      },
    ],
  },
  {
    slug: 'the-last-ninja',
    name: 'The Last Ninja',
    releaseYear: 1987,
    description:
      'System 3 isometric action-adventure classic for the Commodore 64, famous for its moody SID soundtrack and atmospheric pixel art.',
    thoughts:
      'Hearing the cassette loader screech before that SID music kicked in is pure childhood magic. Holding the original plastic cassette shell reminds you how tangible games used to feel.',
    copies: [
      {
        id: 'last-ninja-c64',
        platform: 'Commodore 64',
        ownership: 'physical',
        note: 'Original System 3 Cassette · Boxed with Manual',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Last Ninja',
              subtitle: 'System 3 Clamshell Box',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'box',
              palette: ['#26180f', '#d97706', '#facc15'],
            }),
            caption: 'Original clamshell cover art',
          },
          {
            src: createFallbackCover({
              title: 'The Last Ninja',
              subtitle: 'Datasette Cassette Tape',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'media',
              palette: ['#1e1510', '#ea580c', '#fde047'],
            }),
            caption: 'Side A / Side B C64 cassette tape',
          },
          {
            src: createFallbackCover({
              title: 'The Last Ninja',
              subtitle: 'Wastelands Level on CRT',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'screen',
              palette: ['#1a1325', '#d97706', '#38bdf8'],
            }),
            caption: 'Running on real hardware',
          },
        ],
      },
    ],
  },
  {
    slug: 'street-fighter-30th',
    name: 'Street Fighter 30th Anniversary Collection',
    releaseYear: 2018,
    description:
      'Twelve arcade-perfect Capcom classics on one physical cartridge—including Street Fighter II: Champion Edition, Super Turbo, Alpha 3, and 3rd Strike.',
    thoughts:
      'Street Fighter II: Champion Edition ate half my allowance in 90s arcades. Having the arcade ROMs preserved on an actual cartridge you can snap into a console feels right.',
    copies: [
      {
        id: 'sf30-switch',
        platform: 'Nintendo Switch',
        ownership: 'physical',
        note: 'CIB · Full collection on Game Card, no download required',
        photos: [
          {
            src: createFallbackCover({
              title: 'Street Fighter 30th',
              subtitle: 'Arcade Classics on Cart',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'box',
              palette: ['#2b0d14', '#ef4444', '#facc15'],
            }),
            caption: 'Switch retail case with arcade art',
          },
          {
            src: createFallbackCover({
              title: 'Street Fighter 30th',
              subtitle: 'Switch Game Card',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'media',
              palette: ['#230b11', '#dc2626', '#fbbf24'],
            }),
            caption: 'Physical Switch cartridge',
          },
          {
            src: createFallbackCover({
              title: 'Street Fighter II CE',
              subtitle: 'Champion Edition CRT Filter',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'screen',
              palette: ['#171026', '#ef4444', '#22d3ee'],
            }),
            caption: 'Champion Edition with scanlines on',
          },
        ],
      },
    ],
  },
  {
    slug: 'mortal-kombat-komplete',
    name: 'Mortal Kombat (Komplete Edition)',
    releaseYear: 2012,
    description:
      'NetherRealm Studios brutal 2011 reboot revisiting the classic 90s arcade trilogy storyline with tag-team ladders, Challenge Tower, and every DLC fighter included on disc.',
    thoughts:
      'Instant flashback to crowding around the Mortal Kombat cabinet in the 90s trying to memorize fatalities from scribbled notebook pages. The PS3 Komplete disc has everything self-contained.',
    copies: [
      {
        id: 'mk9-ps3',
        platform: 'PlayStation 3',
        ownership: 'physical',
        note: 'Komplete Edition · Black-label Blu-ray with manual',
        photos: [
          {
            src: createFallbackCover({
              title: 'Mortal Kombat',
              subtitle: 'Komplete Edition · PS3',
              platform: 'PlayStation 3',
              ownership: 'physical',
              kind: 'box',
              palette: ['#1f0b0b', '#b91c1c', '#f59e0b'],
            }),
            caption: 'PS3 clear Blu-ray case',
          },
          {
            src: createFallbackCover({
              title: 'Mortal Kombat',
              subtitle: 'PS3 Game Disc',
              platform: 'PlayStation 3',
              ownership: 'physical',
              kind: 'media',
              palette: ['#170909', '#dc2626', '#fbbf24'],
            }),
            caption: 'All DLC characters right on the disc',
          },
        ],
      },
    ],
  },
  {
    slug: 'halo-combat-evolved',
    name: 'Halo: Combat Evolved',
    releaseYear: 2001,
    description:
      'Bungie sci-fi FPS that defined the original Xbox and twin-stick console shooters, blending sprawling ringworld battles with iconic split-screen co-op.',
    thoughts:
      'Even though my Xbox shelf is small, this bright green case deserves a permanent spotlight. Thick printed manual with weapon lore and enemy bios—you just do not get manuals like this anymore.',
    copies: [
      {
        id: 'halo-xbox',
        platform: 'Xbox',
        ownership: 'physical',
        note: 'Original translucent green case · CIB with thick manual',
        photos: [
          {
            src: createFallbackCover({
              title: 'Halo: Combat Evolved',
              subtitle: 'Original Xbox Release',
              platform: 'Xbox',
              ownership: 'physical',
              kind: 'box',
              palette: ['#0a2117', '#16a34a', '#a3e635'],
            }),
            caption: 'Classic translucent green Xbox case',
          },
          {
            src: createFallbackCover({
              title: 'Halo: Combat Evolved',
              subtitle: 'Original Xbox DVD',
              platform: 'Xbox',
              ownership: 'physical',
              kind: 'media',
              palette: ['#071911', '#22c55e', '#bef264'],
            }),
            caption: 'Mint disc with printed booklet',
          },
        ],
      },
    ],
  },
  {
    slug: 'metroid-prime-4-beyond',
    name: 'Metroid Prime 4: Beyond',
    releaseYear: 2025,
    description:
      'Samus Aran returns in a first-person sci-fi adventure built for Nintendo Switch 2, blending atmospheric alien exploration with crisp visor scanning.',
    thoughts:
      'A fascinating modern museum piece for the physical-vs-digital debate: you hold the red box and cartridge in your hand, yet newer Switch 2 releases sometimes blur the line between true cart and Game-Key Card.',
    copies: [
      {
        id: 'mp4-switch2',
        platform: 'Nintendo Switch 2',
        ownership: 'physical',
        note: 'Retail Case · Flagged for preservation notes (check cart vs. Game-Key Card)',
        photos: [
          {
            src: createFallbackCover({
              title: 'Metroid Prime 4',
              subtitle: 'Switch 2 Physical Edition',
              platform: 'Nintendo Switch 2',
              ownership: 'physical',
              kind: 'box',
              palette: ['#18102b', '#a855f7', '#22d3ee'],
            }),
            caption: 'Switch 2 red-banner case',
          },
          {
            src: createFallbackCover({
              title: 'Metroid Prime 4',
              subtitle: 'Switch 2 Cartridge',
              platform: 'Nintendo Switch 2',
              ownership: 'physical',
              kind: 'media',
              palette: ['#120b22', '#ec4899', '#38bdf8'],
            }),
            caption: 'Physical Switch 2 game card',
          },
        ],
      },
    ],
  },
  {
    slug: 'hades',
    name: 'Hades',
    releaseYear: 2020,
    description:
      'Supergiant Games lightning-fast roguelike dungeon crawler set in the Greek Underworld, packed with snappy combat and razor-sharp art.',
    thoughts:
      'An example of a game I only hold a digital license for on PS5. Still love playing it for quick 20-minute runs—and keeping it visibly marked as a Digital License reminds me which favorites I still want to hunt down on disc.',
    copies: [
      {
        id: 'hades-ps5',
        platform: 'PlayStation 5',
        ownership: 'digital',
        note: 'PlayStation Store digital license only — wishlist for physical disc',
        photos: [
          {
            src: createFallbackCover({
              title: 'Hades',
              subtitle: 'PSN Storefront Entitlement',
              platform: 'PlayStation 5',
              ownership: 'digital',
              kind: 'screen',
              palette: ['#240c14', '#f97316', '#facc15'],
            }),
            caption: 'PS5 digital library license (no physical artifact)',
          },
        ],
      },
    ],
  },
];
