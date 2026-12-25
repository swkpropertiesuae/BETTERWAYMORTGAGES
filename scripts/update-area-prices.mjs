#!/usr/bin/env node
// Rebuilds src/data/area-prices.json from the area_profile answers of the Dubai Real Estate Data connector
// (dubairealestatedata.com: Dubai Land Department open data, CC BY 4.0). The connector works from a Claude session, not
// from GitHub, so once a month someone asks Claude to fetch the profiles listed below, one JSON file each, and then runs:
//   node scripts/update-area-prices.mjs <folder with the JSON files>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

// Our community page → where its figures come from: [profile slug, community name in the records or null for the whole
// area, the name we show]. A community is left out when no record really matches it (villa communities, all of Abu Dhabi).
// The Valley by Emaar is left out too: every apartment sold in that Land Department area is in The Woods, a Sobha project.
const SOURCES = {
  'dubai-marina': [['dubai-marina', 'Dubai Marina', 'Dubai Marina']],
  'downtown-dubai': [['downtown-dubai', 'Downtown Dubai', 'Downtown Dubai']],
  'business-bay': [['business-bay', null, 'Business Bay']],
  'palm-jumeirah': [['palm-jumeirah', null, 'Palm Jumeirah']],
  'dubai-hills-estate': [['dubai-hills-estate', 'Dubai Hills Estate', 'Dubai Hills Estate']],
  'jumeirah-village-circle-jvc': [['jumeirah-village-circle', null, 'JVC']],
  'dubai-creek-harbour': [['dubai-creek-harbour', null, 'Dubai Creek Harbour']],
  'jumeirah-lake-towers-jlt': [['jumeirah-lake-towers', 'Jumeirah Lake Towers', 'JLT']],
  'sobha-hartland-mbr-city': [['sobha-hartland', 'Sobha Hartland', 'Sobha Hartland']],
  'palm-jebel-ali': [['palm-jebel-ali', null, 'Palm Jebel Ali']],
  'dubai-islands': [['dubai-islands', null, 'Dubai Islands']],
  'al-furjan': [['al-furjan', 'Al Furjan', 'Al Furjan']],
  'jumeirah-village-triangle-jvt': [['jumeirah-village-triangle', null, 'JVT']],
  'damac-hills-1-and-2': [['damac-hills', null, 'DAMAC Hills']],
  'dubai-south-and-expo-city': [['dubai-south', 'Dubai South Residential District', 'Dubai South Residential District']],
  'emaar-south': [['dubai-south', 'Emaar South', 'Emaar South']],
  'city-walk-and-jumeirah': [['city-walk', 'City Walk', 'City Walk']],
  'bluewaters-island': [['dubai-marina', 'Bluewaters Island', 'Bluewaters Island']],
  'dubai-harbour': [['dubai-marina', 'Dubai Harbour', 'Dubai Harbour']],
  'rashid-yachts-and-marina': [['dubai-maritime-city', 'Mina Rashid', 'Mina Rashid']],
  'dubai-maritime-city': [['dubai-maritime-city', 'Dubai Maritime City', 'Dubai Maritime City']],
  'al-jaddaf-waterfront': [['al-jaddaf', 'Jaddaf Waterfront', 'Al Jaddaf Waterfront']],
  'town-square-dubai': [['town-square', null, 'Town Square']],
  'arjan-and-dubai-science-park': [['arjan', null, 'Arjan'], ['dubai-science-park', null, 'Dubai Science Park']],
  'motor-city-and-studio-city': [['motor-city', null, 'Motor City'], ['dubai-studio-city', null, 'Dubai Studio City']],
  'dubai-sports-city': [['dubai-sports-city', null, 'Dubai Sports City']],
  'dubai-silicon-oasis-dso': [['dubai-silicon-oasis', null, 'Dubai Silicon Oasis']],
  'the-greens-and-views': [['the-greens', 'The Greens', 'The Greens']],
};
const BEDS = { Studio: 0, '1-bedroom': 1, '2-bedroom': 2, '3-bedroom': 3, '4-bedroom': 4 };

const dir = process.argv[2];
if (!dir) throw new Error('Name the folder that holds the area_profile answers');
const profiles = new Map(readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8'))).map((p) => [p.slug, p]));

const place = (page, [slug, community, label]) => {
  const p = profiles.get(slug);
  if (!p) throw new Error(`${page}: no answer for ${slug}`);
  const all = p.medianApartmentPriceAed;
  const base = { label, dldArea: p.officialName, url: p.url };
  let out;
  let share = 1; // how much of the area this community is
  if (community) {
    const c = p.apartmentPricesByCommunity.communities.find((x) => x.name === community);
    if (!c) throw new Error(`${page}: ${slug} has no community "${community}"`);
    if (c.bulkRegistration) throw new Error(`${page}: ${community} was partly registered in bulk, so its median misleads`);
    share = c.sales12m / all.n;
    out = {
      ...base, price: Math.round(c.medianPriceAed), sqft: Math.round(c.medianPricePerSqftAed), sales: c.sales12m, low: Math.round(c.middleHalfAed[0]), high: Math.round(c.middleHalfAed[1]),
      beds: c.byBedrooms.map((b) => ({ beds: BEDS[b.bedrooms], price: Math.round(b.medianPriceAed), sales: b.sales12m })),
    };
  } else {
    if (!all.value || all.lowSample || p.bulkRegistration) throw new Error(`${page}: ${slug} has no fair median`);
    // The price per square foot covers villas too: kept only where almost every sale is an apartment.
    const sqft = p.medianPricePerSqftAed;
    out = { ...base, price: Math.round(all.value), ...(all.n / sqft.n >= 0.95 ? { sqft: Math.round(sqft.value) } : {}), sales: all.n, beds: [] };
  }
  // Rents are published for whole areas: kept only where the community is (nearly) all of its area.
  const rent = p.medianApartmentRentNewAedPerYear;
  return share >= 0.9 && rent.value && rent.n >= 100 ? { ...out, rent: Math.round(rent.value), leases: rent.n } : out;
};

const areas = Object.fromEntries(Object.entries(SOURCES).map(([page, from]) => [page, from.map((x) => place(page, x))]));
const through = [...new Set(Object.values(SOURCES).flat().map(([slug]) => profiles.get(slug).provenance.dataThrough))];
if (through.length !== 1) throw new Error(`The answers cover different dates: ${through.join(', ')}. Fetch them again on one day.`);

const json = JSON.stringify({
  source: 'Dubai Real Estate Data (dubairealestatedata.com), based on Dubai Land Department open data',
  sourceUrl: 'https://www.dubairealestatedata.com/areas',
  licence: 'CC BY 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
  dataThrough: through[0],
  areas,
}, null, 2).replace(/\{\s*"beds": (\d+),\s*"price": (\d+),\s*"sales": (\d+)\s*\}/g, '{ "beds": $1, "price": $2, "sales": $3 }');
writeFileSync(new URL('../src/data/area-prices.json', import.meta.url), json + '\n');
console.log(`${Object.keys(areas).length} communities, sales registered up to ${through[0]}`);
