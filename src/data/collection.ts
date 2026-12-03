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
  {
    slug: 'turrican',
    name: 'Turrican',
    releaseYear: 1990,
    description:
      'Manfred Trenz run-and-gun showcase on the Commodore 64—enormous multi-directional scrolling stages, relentless laser fire, and Chris Huelsbeck music.',
    thoughts:
      'Still blows my mind how much arcade energy Manfred Trenz squeezed out of a 1982 home computer. Peak early-90s C64 magic.',
    copies: [
      {
        id: 'turrican-c64',
        platform: 'Commodore 64',
        ownership: 'physical',
        note: 'Rainbow Arts 5.25" Floppy Disk · Boxed with poster',
        photos: [
          {
            src: createFallbackCover({
              title: 'Turrican',
              subtitle: 'Rainbow Arts Big Box',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'box',
              palette: ['#1c1428', '#ea580c', '#38bdf8'],
            }),
            caption: 'Classic sci-fi box artwork',
          },
          {
            src: createFallbackCover({
              title: 'Turrican',
              subtitle: 'C64 Floppy & Manual',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'media',
              palette: ['#1a131c', '#f59e0b', '#e2e8f0'],
            }),
            caption: 'Original Rainbow Arts media',
          },
        ],
      },
    ],
  },
  {
    slug: 'giana-sisters',
    name: 'The Great Giana Sisters',
    releaseYear: 1987,
    description:
      'Infamous Commodore 64 platformer from Time Warp Productions with unforgettable Chris Huelsbeck SID tunes and tight jump physics.',
    thoughts:
      'Everyone who grew up with a C64 in Europe played this non-stop. Finding a physical copy in decent shape feels like owning a tiny piece of gaming folklore.',
    copies: [
      {
        id: 'giana-c64',
        platform: 'Commodore 64',
        ownership: 'physical',
        note: 'Cassette release · Loose shell in protective sleeve',
        photos: [
          {
            src: createFallbackCover({
              title: 'Giana Sisters',
              subtitle: 'C64 Cassette Edition',
              platform: 'Commodore 64',
              ownership: 'physical',
              kind: 'media',
              palette: ['#261622', '#ec4899', '#facc15'],
            }),
            caption: 'Original C64 cassette tape',
          },
        ],
      },
    ],
  },
  {
    slug: 'the-last-of-us',
    name: 'The Last of Us',
    releaseYear: 2013,
    description:
      'Naughty Dog post-apocalyptic survival journey following Joel and Ellie across a ruined America—spanning three PlayStation generations.',
    thoughts:
      'Having the PS3 original, PS4 Remastered, and PS5 Part I lined up on one shelf shows how a single story followed me across an entire decade of PlayStation hardware.',
    copies: [
      {
        id: 'tlou-ps3',
        platform: 'PlayStation 3',
        ownership: 'physical',
        note: 'Original 2013 Black-Label Blu-ray · CIB',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Last of Us',
              subtitle: 'Original PS3 Edition',
              platform: 'PlayStation 3',
              ownership: 'physical',
              kind: 'box',
              palette: ['#141f18', '#15803d', '#facc15'],
            }),
            caption: 'Original 2013 PS3 box',
          },
          {
            src: createFallbackCover({
              title: 'The Last of Us',
              subtitle: 'PS3 Optical Disc',
              platform: 'PlayStation 3',
              ownership: 'physical',
              kind: 'media',
              palette: ['#101914', '#22c55e', '#e2e8f0'],
            }),
            caption: 'PS3 Blu-ray disc',
          },
        ],
      },
      {
        id: 'tlou-ps4',
        platform: 'PlayStation 4',
        ownership: 'physical',
        note: 'Remastered · PlayStation Hits case',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Last of Us',
              subtitle: 'PS4 Remastered',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'box',
              palette: ['#111c2b', '#2563eb', '#facc15'],
            }),
            caption: 'PS4 Remastered case',
          },
        ],
      },
      {
        id: 'tlou-ps5',
        platform: 'PlayStation 5',
        ownership: 'physical',
        note: 'Part I Remake · Full game on disc',
        photos: [
          {
            src: createFallbackCover({
              title: 'The Last of Us I',
              subtitle: 'PS5 Remake Edition',
              platform: 'PlayStation 5',
              ownership: 'physical',
              kind: 'box',
              palette: ['#0f172a', '#38bdf8', '#fde047'],
            }),
            caption: 'PS5 Part I cover',
          },
        ],
      },
    ],
  },
  {
    slug: 'bloodborne',
    name: 'Bloodborne',
    releaseYear: 2015,
    description:
      'FromSoftware gothic horror action RPG set in the cursed streets of Yharnam, rewarding aggressive melee combat and trick-weapon mastery.',
    thoughts:
      'Still the single best reason to keep a PlayStation disc drive around. The Game of the Year disc includes The Old Hunters right on the plastic.',
    copies: [
      {
        id: 'bloodborne-ps4',
        platform: 'PlayStation 4',
        ownership: 'physical',
        note: 'Game of the Year Edition · All DLC on disc',
        photos: [
          {
            src: createFallbackCover({
              title: 'Bloodborne GOTY',
              subtitle: 'PS4 Physical Blu-ray',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'box',
              palette: ['#1a0c12', '#991b1b', '#e2e8f0'],
            }),
            caption: 'European GOTY edition cover',
          },
          {
            src: createFallbackCover({
              title: 'Bloodborne',
              subtitle: 'GOTY Blu-ray Disc',
              platform: 'PlayStation 4',
              ownership: 'physical',
              kind: 'media',
              palette: ['#12090d', '#b91c1c', '#facc15'],
            }),
            caption: 'Complete edition on one disc',
          },
        ],
      },
    ],
  },
  {
    slug: 'hollow-knight',
    name: 'Hollow Knight',
    releaseYear: 2017,
    description:
      'Team Cherry hand-drawn insect kingdom metroidvania filled with melancholic atmosphere, razor-sharp boss duels, and winding caverns.',
    thoughts:
      'Bought it digitally on PS4 first, then immediately hunted down the Fangamer physical Switch release because it came with a printed Hallownest fold-out map and full-color manual.',
    copies: [
      {
        id: 'hollow-knight-switch',
        platform: 'Nintendo Switch',
        ownership: 'physical',
        note: 'Fangamer Retail Edition · CIB with manual & fold-out map',
        photos: [
          {
            src: createFallbackCover({
              title: 'Hollow Knight',
              subtitle: 'Fangamer Physical Box',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'box',
              palette: ['#101828', '#38bdf8', '#e2e8f0'],
            }),
            caption: 'Switch case with reversible cover',
          },
          {
            src: createFallbackCover({
              title: 'Hollow Knight',
              subtitle: 'Switch Game Card',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'media',
              palette: ['#0c1220', '#60a5fa', '#ffffff'],
            }),
            caption: 'Cartridge with all 4 content packs',
          },
        ],
      },
      {
        id: 'hollow-knight-ps4',
        platform: 'PlayStation 4',
        ownership: 'digital',
        note: 'Voidheart Edition · PSN digital license',
        photos: [
          {
            src: createFallbackCover({
              title: 'Hollow Knight',
              subtitle: 'PSN Digital Entitlement',
              platform: 'PlayStation 4',
              ownership: 'digital',
              kind: 'screen',
              palette: ['#131b2e', '#60a5fa', '#cbd5e1'],
            }),
            caption: 'Digital Voidheart Edition on PS4',
          },
        ],
      },
    ],
  },
  {
    slug: 'capcom-beat-em-up-bundle',
    name: 'Capcom Beat ’Em Up Bundle',
    releaseYear: 2018,
    description:
      'Seven classic 90s Capcom arcade brawlers—Final Fight, Captain Commando, Knights of the Round, Warriors of Fate, Armored Warriors, Battle Circuit, and King of Dragons.',
    thoughts:
      'The closest legal physical shelf companion to my beloved Cadillacs and Dinosaurs arcade memories. Imported the Japanese physical Switch cart just so it wouldn’t stay digital-only.',
    copies: [
      {
        id: 'capcom-brawlers-switch',
        platform: 'Nintendo Switch',
        ownership: 'physical',
        note: 'Japanese Import Cartridge · Plays in English, CIB',
        photos: [
          {
            src: createFallbackCover({
              title: 'Capcom Brawlers',
              subtitle: 'JP Import Physical Cart',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'box',
              palette: ['#28101c', '#f59e0b', '#38bdf8'],
            }),
            caption: 'Japanese Belt Action Collection cover',
          },
          {
            src: createFallbackCover({
              title: 'Final Fight',
              subtitle: '90s Arcade Cabinet Mode',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'screen',
              palette: ['#1b1026', '#ef4444', '#facc15'],
            }),
            caption: 'Classic Capcom CPS1 arcade brawling',
          },
        ],
      },
    ],
  },
  {
    slug: 'demon-souls-ps3',
    name: 'Demon’s Souls',
    releaseYear: 2009,
    description:
      'The atmospheric PS3 dark-fantasy original that birthed the Souls genre, with unforgiving Boletarian dungeons and iconic boss encounters.',
    thoughts:
      'Still feels raw and mysterious compared to everything that came after. Glad I held onto the original PS3 copy.',
    copies: [
      {
        id: 'demons-souls-ps3',
        platform: 'PlayStation 3',
        ownership: 'physical',
        note: 'Black Phantom Edition · Boxed with artbook & strategy guide',
        photos: [
          {
            src: createFallbackCover({
              title: 'Demon’s Souls',
              subtitle: 'Black Phantom Edition',
              platform: 'PlayStation 3',
              ownership: 'physical',
              kind: 'box',
              palette: ['#18181b', '#64748b', '#fbbf24'],
            }),
            caption: 'Slipcase edition for PS3',
          },
        ],
      },
    ],
  },
  {
    slug: 'red-dead-redemption',
    name: 'Red Dead Redemption',
    releaseYear: 2010,
    description:
      'Rockstar Western epic following former outlaw John Marston across the dying American frontier and northern Mexico.',
    thoughts:
      'The Xbox 360 case still smells faintly of the glossy frontier map folded inside. Picked up the Switch cartridge years later for portable Undead Nightmare.',
    copies: [
      {
        id: 'rdr-x360',
        platform: 'Xbox 360',
        ownership: 'physical',
        note: 'Game of the Year Edition · 2 DVDs + Frontier Map',
        photos: [
          {
            src: createFallbackCover({
              title: 'Red Dead',
              subtitle: 'Xbox 360 GOTY Box',
              platform: 'Xbox 360',
              ownership: 'physical',
              kind: 'box',
              palette: ['#2b0f0c', '#dc2626', '#fbbf24'],
            }),
            caption: 'Xbox 360 green case with map',
          },
        ],
      },
      {
        id: 'rdr-switch',
        platform: 'Nintendo Switch',
        ownership: 'physical',
        note: 'Physical Switch Game Card · Includes Undead Nightmare',
        photos: [
          {
            src: createFallbackCover({
              title: 'Red Dead',
              subtitle: 'Switch Game Card',
              platform: 'Nintendo Switch',
              ownership: 'physical',
              kind: 'media',
              palette: ['#260d0b', '#ef4444', '#fde047'],
            }),
            caption: 'Switch cartridge release',
          },
        ],
      },
    ],
  },
  {
    slug: 'cyberpunk-2077',
    name: 'Cyberpunk 2077: Ultimate Edition',
    releaseYear: 2023,
    description:
      'First-person sci-fi RPG set in Night City, pairing the base campaign with the Phantom Liberty spy-thriller expansion.',
    thoughts:
      'A textbook comparison of modern physical releases: on Switch 2 it actually shipped as a full 64GB cartridge, whereas many modern discs only carry part of the data.',
    copies: [
      {
        id: 'cp2077-switch2',
        platform: 'Nintendo Switch 2',
        ownership: 'physical',
        note: 'Ultimate Edition · Full 64GB Game Card (not a Game-Key Card!)',
        photos: [
          {
            src: createFallbackCover({
              title: 'Cyberpunk 2077',
              subtitle: 'Switch 2 64GB Cartridge',
              platform: 'Nintendo Switch 2',
              ownership: 'physical',
              kind: 'box',
              palette: ['#1e1b08', '#facc15', '#22d3ee'],
            }),
            caption: 'Switch 2 Ultimate Edition case',
          },
          {
            src: createFallbackCover({
              title: 'Cyberpunk 2077',
              subtitle: 'Full 64GB Game Card',
              platform: 'Nintendo Switch 2',
              ownership: 'physical',
              kind: 'media',
              palette: ['#181607', '#eab308', '#38bdf8'],
            }),
            caption: 'Complete game + Phantom Liberty on cart',
          },
        ],
      },
      {
        id: 'cp2077-xsx',
        platform: 'Xbox Series X|S',
        ownership: 'physical',
        note: 'Ultimate Edition · 3 Discs inside the case',
        photos: [
          {
            src: createFallbackCover({
              title: 'Cyberpunk 2077',
              subtitle: 'Xbox Series X 3-Disc Set',
              platform: 'Xbox Series X|S',
              ownership: 'physical',
              kind: 'media',
              palette: ['#0c1c14', '#22c55e', '#facc15'],
            }),
            caption: 'Rare 3-disc physical edition',
          },
        ],
      },
    ],
  },
  {
    slug: 'astro-bot',
    name: 'Astro Bot',
    releaseYear: 2024,
    description:
      'Joyful PlayStation 5 3D platformer packed with tactile DualSense haptics and loving tributes to 30 years of PlayStation hardware and games.',
    thoughts:
      'Pure Nintendo-level joy on a PS5 disc—and Sony even tucked a cute fold-out poster inside the standard retail case.',
    copies: [
      {
        id: 'astro-bot-ps5',
        platform: 'PlayStation 5',
        ownership: 'physical',
        note: 'Standard PS5 Blu-ray · CIB with fold-out poster',
      },
    ],
  },
  {
    slug: 'balatro',
    name: 'Balatro',
    releaseYear: 2024,
    description:
      'Hypnotic poker-inspired roguelike deckbuilder wrapped in warm CRT curvature and impossible-to-put-down Joker synergies.',
    thoughts:
      'Dangerous game to own digitally on Switch—one quick round on the couch turns into two hours. Keeping an eye out for the physical Special Edition with real playing cards.',
    copies: [
      {
        id: 'balatro-switch',
        platform: 'Nintendo Switch',
        ownership: 'digital',
        note: 'Nintendo eShop digital license',
        photos: [
          {
            src: createFallbackCover({
              title: 'Balatro',
              subtitle: 'eShop Digital License',
              platform: 'Nintendo Switch',
              ownership: 'digital',
              kind: 'screen',
              palette: ['#0f2419', '#ef4444', '#facc15'],
            }),
            caption: 'CRT-styled digital handheld license',
          },
        ],
      },
    ],
  },
  {
    slug: 'celeste',
    name: 'Celeste',
    releaseYear: 2018,
    description:
      'Precision pixel-art mountain-climbing platformer with razor-tight controls and an unforgettable synth soundtrack.',
    thoughts:
      'Own it as a digital license on PS4 for now—the physical Limited Run editions are wild on eBay, so this stays marked Digital until I stumble across a fair copy.',
    copies: [
      {
        id: 'celeste-ps4',
        platform: 'PlayStation 4',
        ownership: 'digital',
        note: 'PlayStation Store digital license',
        photos: [
          {
            src: createFallbackCover({
              title: 'Celeste',
              subtitle: 'PSN Digital License',
              platform: 'PlayStation 4',
              ownership: 'digital',
              kind: 'screen',
              palette: ['#1d112b', '#ec4899', '#38bdf8'],
            }),
            caption: 'Digital license on PS4',
          },
        ],
      },
    ],
  },
];
