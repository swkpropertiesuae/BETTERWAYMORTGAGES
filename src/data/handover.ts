// Silo 05 — Off-plan developer hubs & handover mortgage checklists (/handover/[developer]/[project]).
// Factual developer & community metadata without unverified valuation uplifts or APL bank counts.

import { COMMUNITIES, type Community } from '@/data/communities';

export type Developer = { slug: string; name: string; hub: boolean; blurb: string };

export const DEVELOPERS: Developer[] = [
  { slug: 'emaar', name: 'Emaar Properties', hub: true, blurb: 'Master developer of Downtown Dubai, Dubai Hills Estate, Dubai Creek Harbour, Emaar Beachfront, Arabian Ranches, The Valley and The Oasis.' },
  { slug: 'sobha', name: 'Sobha Realty', hub: true, blurb: 'Developer of Sobha Hartland, Sobha Hartland II, Sobha One, Sobha Reserve and Dubai Harbour towers.' },
  { slug: 'meraas', name: 'Meraas', hub: true, blurb: 'Dubai Holding developer behind City Walk, Bluewaters Island, Nad Al Sheba Gardens, The Acres and Madinat Jumeirah Living.' },
  { slug: 'nakheel', name: 'Nakheel', hub: true, blurb: 'Master developer of Palm Jumeirah, Palm Jebel Ali, Dubai Islands, Jebel Ali Village and Al Furjan.' },
  { slug: 'damac', name: 'DAMAC Properties', hub: true, blurb: 'Developer of DAMAC Hills, DAMAC Hills 2, DAMAC Lagoons and residential towers in Business Bay and Dubai Harbour.' },
  { slug: 'aldar', name: 'Aldar Properties', hub: true, blurb: 'Abu Dhabi master developer across Yas Island, Saadiyat Island and Al Reem Island, residential communities in Dubailand and Nikki Beach Residences in Ras Al Khaimah.' },
  { slug: 'ellington', name: 'Ellington Properties', hub: true, blurb: 'Residential developer across JVC, Business Bay, JLT, MBR City, Palm Jumeirah and Dubai Islands.' },
  { slug: 'select-group', name: 'Select Group', hub: true, blurb: 'Developer of Marina Gate, Peninsula in Business Bay, Six Senses Residences Dubai Marina and Dubai Maritime City projects.' },
  { slug: 'binghatti', name: 'Binghatti', hub: true, blurb: 'Residential and branded-tower developer across Business Bay, Al Jaddaf, JVC and Dubai Science Park.' },
  { slug: 'omniyat', name: 'Omniyat', hub: true, blurb: 'Prime waterfront and Business Bay developer behind The Opus, ORLA, VELA and Dorchester Collection residences.' },
  { slug: 'majid-al-futtaim', name: 'Majid Al Futtaim', hub: true, blurb: 'Master developer of Tilal Al Ghaf and Ghaf Woods in Dubai.' },
  { slug: 'arada', name: 'Arada', hub: true, blurb: 'Master developer of Aljada and Masaar in Sharjah and residential projects in Dubai.' },
  { slug: 'azizi', name: 'Azizi Developments', hub: true, blurb: 'Developer across Al Furjan, MBR City, Palm Jumeirah and Dubai South.' },
  { slug: 'danube', name: 'Danube Properties', hub: true, blurb: 'Residential developer across JVC, Arjan, JLT, Business Bay and Dubai Maritime City.' },
  { slug: 'deyaar', name: 'Deyaar', hub: false, blurb: 'Dubai residential and commercial developer across Business Bay, DSO, Al Furjan and Dubai Maritime City.' },
  { slug: 'dubai-south', name: 'Dubai South Properties', hub: false, blurb: 'Master developer around Dubai South and Expo City.' },
  { slug: 'al-habtoor', name: 'Al Habtoor Group', hub: false, blurb: 'Hospitality and residential developer along Sheikh Zayed Road and Al Habtoor City.' },
  { slug: 'liv', name: 'LIV Developers', hub: false, blurb: 'Residential developer in Dubai Marina.' },
  { slug: 'palma', name: 'Palma Holding', hub: false, blurb: 'Developer of Serenia residences on Palm Jumeirah.' },
  { slug: 'union-properties', name: 'Union Properties / Wasl', hub: false, blurb: 'Developer across Motor City and Zabeel.' },
  { slug: 'mr-c', name: 'H&H Development / Alta', hub: false, blurb: 'H&H Development builds Eden Hills beside Dubai Hills Estate. Alta builds Mr. C Residences in Downtown and Jumeirah.' },
  { slug: 'object-1', name: 'Object 1', hub: false, blurb: 'Residential developer in Al Furjan and Jumeirah Village Triangle.' },
  { slug: 'nshama', name: 'Nshama', hub: false, blurb: 'Master developer of Town Square Dubai.' },
  { slug: 'taraf', name: 'Taraf', hub: false, blurb: 'Developer of Karl Lagerfeld Villas in Mohammed Bin Rashid City.' },
];

export type Project = {
  slug: string;
  dev: string;
  name: string;
  community: string;
};

const p = (dev: string, slug: string, name: string, community: string): Project => ({ slug, dev, name, community });

export const PROJECTS: Project[] = [
  p('emaar', 'marina-shores', 'Marina Shores', 'Dubai Marina'),
  p('emaar', 'st-regis-residences-downtown', 'St. Regis Residences', 'Downtown Dubai'),
  p('arada', 'armani-beach-residences', 'Armani Beach Residences', 'Palm Jumeirah'),
  p('emaar', 'beach-vista-emaar-beachfront', 'Beach Vista & Seapoint', 'Emaar Beachfront'),
  p('emaar', 'creek-waters-dubai-creek', 'Creek Waters 1 & 2', 'Dubai Creek Harbour'),
  p('emaar', 'the-oasis-by-emaar', 'Palmiera at The Oasis', 'The Oasis by Emaar'),
  p('emaar', 'park-horizon-dubai-hills', 'Park Horizon', 'Dubai Hills Estate'),
  p('emaar', 'elora-the-valley', 'Elora & Farm Gardens', 'The Valley'),
  p('emaar', 'seagate-rashid-yachts', 'Seagate & Seascape', 'Rashid Yachts & Marina'),
  p('emaar', 'golf-trails-emaar-south', 'Fairway Villas & Golf Trails', 'Emaar South'),
  p('sobha', 'sobha-one', 'Sobha One Towers A–E', 'Ras Al Khor'),
  p('sobha', 'sobha-hartland-2-330-riverside', '330 Riverside Crescent', 'Sobha Hartland II'),
  p('sobha', 'sobha-seahaven-marina', 'Sobha SeaHaven', 'Dubai Harbour'),
  p('sobha', 'sobha-reserve-wadi-al-safa', 'Sobha Reserve Villas', 'Wadi Al Safa 2'),
  p('sobha', 'verde-by-sobha-jlt', 'Verde by Sobha', 'JLT'),
  p('meraas', 'central-park-city-walk', 'Fern & Erin, Central Park', 'City Walk'),
  p('meraas', 'nad-al-sheba-gardens', 'Nad Al Sheba Gardens', 'Nad Al Sheba'),
  p('meraas', 'madinat-jumeirah-living-elara', 'MJL Lamaa & Elara', 'Madinat Jumeirah Living'),
  p('nakheel', 'jebel-ali-village-townhouses', 'Jebel Ali Village', 'Jebel Ali'),
  p('meraas', 'design-quarter-d3', 'Design Quarter at d3', 'Dubai Design District'),
  p('nakheel', 'palm-beach-towers-1-2-3', 'Palm Beach Towers', 'Palm Jumeirah'),
  p('nakheel', 'tilal-al-furjan-villas', 'Tilal Al Furjan', 'Al Furjan'),
  p('nakheel', 'rixos-dubai-islands', 'Rixos & Bay Villas', 'Dubai Islands'),
  p('damac', 'damac-lagoons-monte-carlo', 'DAMAC Lagoons Monte Carlo', 'DAMAC Lagoons'),
  p('damac', 'damac-bay-cavalli-harbour', 'DAMAC Bay by Cavalli', 'Dubai Harbour'),
  p('damac', 'canal-heights-business-bay', 'Canal Heights & Chic', 'Business Bay'),
  p('damac', 'elo-camelia-damac-hills-2', 'Camelia & ELO', 'DAMAC Hills 2'),
  p('damac', 'safa-two-de-grisogono', 'Safa One & Safa Two', 'Al Safa / SZR'),
  p('aldar', 'haven-by-aldar-dubailand', 'Haven & Athlon', 'Dubailand'),
  p('aldar', 'yas-park-views-abu-dhabi', 'Yas Park Views', 'Yas Island, Abu Dhabi'),
  p('ellington', 'upper-house-jlt', 'Upper House', 'JLT'),
  p('ellington', 'ocean-house-palm-jumeirah', 'Ocean House', 'Palm Jumeirah'),
  p('ellington', 'the-quayside-business-bay', 'The Quayside', 'Business Bay'),
  p('ellington', 'mercer-house-uptown-dubai', 'Mercer House', 'Uptown Dubai'),
  p('select-group', 'peninsula-four-the-plaza', 'Peninsula Four', 'Business Bay'),
  p('select-group', 'six-senses-dubai-marina', 'Six Senses Residences', 'Dubai Marina'),
  p('select-group', 'nautica-maritime-city', 'Nautica 1 & 2', 'Dubai Maritime City'),
  p('binghatti', 'burj-binghatti-jacob-co', 'Burj Binghatti Jacob & Co', 'Business Bay'),
  p('binghatti', 'binghatti-skyrise-trillionaire', 'Binghatti Skyrise & Trillionaire', 'Business Bay'),
  p('binghatti', 'binghatti-hills-amberhall', 'Binghatti Hills & Amberhall', 'Dubai Science Park / JVC'),
  p('omniyat', 'orla-dorchester-palm', 'ORLA Dorchester Collection', 'Palm Jumeirah'),
  p('danube', 'oceanz-viewz-by-danube', 'Oceanz & Viewz', 'Dubai Maritime City / JLT'),
  p('azizi', 'azizi-venice-dubai-south', 'Azizi Venice & Riviera Rêve', 'Dubai South / MBR City'),
  p('deyaar', 'tria-mar-casa-deyaar', 'Tria & Mar Casa', 'Dubai Silicon Oasis / Dubai Maritime City'),
  p('dubai-south', 'south-bay-phase-4-5-6', 'South Bay & Expo Valley', 'Dubai South / Expo City'),
  p('al-habtoor', 'al-habtoor-tower', 'Al Habtoor Tower', 'Business Bay / SZR'),
  p('liv', 'liv-lux-dubai-marina', 'LIV LUX & LIV Waterside', 'Dubai Marina'),
  p('palma', 'serenia-living-palm-jumeirah', 'Serenia Living', 'Palm Jumeirah'),
  p('arada', 'jouri-hills-arman-aljada', 'Jouri Hills & Aljada', 'Jumeirah Golf Estates / Aljada, Sharjah'),
  p('union-properties', 'takaya-motor-city', 'Takaya & Park Views Residences', 'Motor City / Zabeel'),
  p('majid-al-futtaim', 'harmony-aura-tilal-al-ghaf', 'Harmony & Aura', 'Tilal Al Ghaf'),
  p('majid-al-futtaim', 'alaya-lanai-islands-tilal-al-ghaf', 'Alaya & Lanai Islands', 'Tilal Al Ghaf'),
  p('majid-al-futtaim', 'ghaf-woods-serra-cilia', 'Ghaf Woods', 'Dubailand'),
  p('emaar', 'address-residences-zabeel', 'Address Residences Zabeel', 'Zabeel'),
  p('emaar', 'the-heights-country-club', 'The Heights Country Club', 'Wadi Al Safa'),
  p('emaar', 'palace-residences-dubai-hills', 'Palace Residences', 'Dubai Hills Estate'),
  p('emaar', 'bayview-address-resorts-beachfront', 'Bayview by Address Resorts', 'Emaar Beachfront'),
  p('emaar', 'valia-nima-the-valley', 'Valia & Nima', 'Dubai Creek Harbour / The Valley'),
  p('sobha', 'sobha-hartland-greens-waves-opulence', 'Hartland Greens & Waves Opulence', 'Sobha Hartland'),
  p('sobha', 'sobha-orbis-motor-city', 'Sobha Orbis', 'Motor City'),
  p('sobha', 'sobha-elwood-dubailand', 'Sobha Elwood', 'Dubailand'),
  p('meraas', 'bluewaters-bay-residences', 'Bluewaters Bay', 'Bluewaters Island'),
  p('meraas', 'acres-villas-dubailand', 'The Acres', 'Dubailand'),
  p('meraas', 'verve-city-walk', 'Verve City Walk', 'City Walk'),
  p('nakheel', 'palm-jebel-ali-frond-villas', 'Palm Jebel Ali Frond Villas', 'Palm Jebel Ali'),
  p('nakheel', 'como-residences-palm-jumeirah', 'Como Residences', 'Palm Jumeirah'),
  p('damac', 'autograph-collection-damac-hills', 'Autograph Collection', 'DAMAC Hills'),
  p('damac', 'sun-city-dubailand', 'DAMAC Sun City', 'Dubailand'),
  p('aldar', 'verdes-by-haven-dubai', 'Verdes by Haven', 'Dubailand'),
  p('aldar', 'nikki-beach-residences-al-marjan', 'Nikki Beach Residences', 'Al Marjan Island, RAK'),
  p('ellington', 'one-river-point-business-bay', 'One River Point', 'Business Bay'),
  p('ellington', 'hillmont-residences-jvc', 'Hillmont Residences', 'JVC'),
  p('binghatti', 'binghatti-aquarise-business-bay', 'Binghatti Aquarise', 'Business Bay'),
  p('binghatti', 'binghatti-ghost-al-jaddaf', 'Binghatti Ghost', 'Al Jaddaf'),
  p('nshama', 'town-square-aria-fia-savannah', 'Aria, Fia & Savannah', 'Town Square Dubai'),
  p('object-1', 'v1stara-house-lum1nar-towers', 'V1stara House & Lum1nar Towers', 'Al Furjan / JVT'),
  p('taraf', 'karl-lagerfeld-villas-meydan', 'Karl Lagerfeld Villas', 'Mohammed Bin Rashid City'),
  p('mr-c', 'eden-hills-mr-c-residences', 'Eden Hills & Mr. C Residences', 'Dubai Hills / Downtown / Jumeirah'),
  p('emaar', 'greenside-club-drive-dubai-hills', 'Greenside & Club Drive', 'Dubai Hills Estate'),
  p('aldar', 'the-source-mamsha-saadiyat-abu-dhabi', 'The Source & Mamsha', 'Saadiyat Island, Abu Dhabi'),
];

export const devBy = (slug: string) => DEVELOPERS.find((d) => d.slug === slug);
export const projectsOf = (dev: string) => PROJECTS.filter((pr) => pr.dev === dev);

/** The community pages that cover a project. "Dubai Creek Harbour / The Valley" has two; plain "Jumeirah" has none. */
export function areasOf(p: Project): Community[] {
  const hits = p.community.split(' / ').flatMap((part) => {
    const where = part.toLowerCase().replace(/ \d$/, '');
    if (where === 'jumeirah') return [];
    return (
      COMMUNITIES.find((c) => {
        const name = c.name.toLowerCase();
        const plain = name.split(' (')[0];
        return where.startsWith(plain) || name.includes(`(${where})`) || name.split(' & ').some((x) => x.startsWith(where));
      }) ?? []
    );
  });
  return [...new Set(hits)];
}
