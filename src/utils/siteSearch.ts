import {
  APP_FEATURES,
  AppFeatureId,
  AssistanceCategory,
  CARD_CHARM_DESIGNS,
  CARD_PRODUCTS,
  CommuterCategory,
  DISTANCE_FARE_BANDS,
  FareCalculatorPreset,
  QUICK_SEARCH_ITEMS,
  SERVICE_LOCATIONS,
  ScreenId,
  TICKET_OFFICES,
  TICKET_OFFICE_STOCK,
} from '../data/simplygoData';
import {
  SingaporeStop,
  estimateTransitDistanceKm,
  findBestStopMatch,
  findMatchingStops,
  haversineDistanceKm,
} from '../data/singaporeStops';

export interface SiteSearchNavigationOptions {
  appFeature?: AppFeatureId;
  cardTab?: 'ezlink' | 'charms' | 'concession' | 'motoring';
  assistanceCategory?: AssistanceCategory;
  locationSearch?: string;
  fareCalculator?: FareCalculatorPreset;
}

export interface SiteSearchResult {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  screen: ScreenId;
  options?: SiteSearchNavigationOptions;
}

const COMMUTER_META: Record<
  CommuterCategory,
  { label: string; minFare: string; description: string }
> = {
  adult: {
    label: 'Adult',
    minFare: '$1.19',
    description: 'Adult EZ-Link & Contactless Bank Card distance fares',
  },
  student: {
    label: 'Student',
    minFare: '$0.52',
    description: 'Subsidised Student Concession fares (capped at $0.76)',
  },
  seniorPwd: {
    label: 'Senior / PWD',
    minFare: '$0.69',
    description: 'Senior Citizen & Persons with Disabilities concession fares',
  },
  wtcs: {
    label: 'Workfare (WTCS)',
    minFare: '$0.88',
    description: 'Workfare Transport Concession Scheme (15% off Adult fares)',
  },
};

const TICKET_OFFICE_COORDS: Record<string, { lat: number; lng: number }> = {
  'ang-mo-kio': { lat: 1.37, lng: 103.8495 },
  'dhoby-ghaut': { lat: 1.2993, lng: 103.8458 },
  'raffles-place': { lat: 1.2839, lng: 103.8515 },
  serangoon: { lat: 1.3497, lng: 103.8736 },
  woodlands: { lat: 1.4369, lng: 103.7865 },
};

function detectCommuterType(q: string): CommuterCategory | undefined {
  if (/\b(student|primary|secondary|poly|ite|uni|undergraduate)\b/i.test(q)) {
    return 'student';
  }
  if (/\b(senior|elderly|silver|passion|pwd|disabilit)\b/i.test(q)) {
    return 'seniorPwd';
  }
  if (/\b(wtcs|workfare)\b/i.test(q)) {
    return 'wtcs';
  }
  if (/\badult\b/i.test(q)) {
    return 'adult';
  }
  return undefined;
}

function summarizeOfficeStock(officeId?: string): string {
  if (!officeId) return '';
  const stockMap = TICKET_OFFICE_STOCK[officeId];
  if (!stockMap) return '';
  const items: string[] = [];
  for (const [designId, entry] of Object.entries(stockMap)) {
    const design = CARD_CHARM_DESIGNS.find((d) => d.id === designId);
    if (!design) continue;
    const shortName = design.name
      .replace(' SimplyGo EZ-Link Charm', '')
      .replace(' SimplyGo EZ-Link', '')
      .replace(' EZ-Link', '');
    if (entry.status === 'available') {
      items.push(`${shortName}: In stock`);
    } else if (entry.status === 'low') {
      items.push(`${shortName}: ${entry.note}`);
    }
  }
  return items.slice(0, 2).join(' · ');
}

function findNearestTicketOfficeForCoords(lat: number, lng: number) {
  const ticketOffices = SERVICE_LOCATIONS.filter(
    (loc) => loc.category === 'ticket-office' && loc.officeId
  );

  let bestLoc = ticketOffices[0];
  let bestDist = Infinity;

  for (const loc of ticketOffices) {
    const coords = loc.officeId ? TICKET_OFFICE_COORDS[loc.officeId] : undefined;
    if (!coords) continue;
    const dist = haversineDistanceKm(lat, lng, coords.lat, coords.lng);
    if (dist < bestDist) {
      bestDist = dist;
      bestLoc = loc;
    }
  }

  return { location: bestLoc, distanceKm: bestDist };
}

function findCoordsForLocationName(locName: string, station: string): { lat: number; lng: number } | null {
  const stopMatch = findMatchingStops(station.split('(')[0].trim(), 1)[0] ??
    findMatchingStops(locName.split(' ')[0], 1)[0];
  if (stopMatch) return { lat: stopMatch.lat, lng: stopMatch.lng };
  return null;
}

export function searchSiteData(rawQuery: string): SiteSearchResult[] {
  const query = rawQuery.trim();
  const q = query.toLowerCase();
  if (!q) return [];

  const results: SiteSearchResult[] = [];
  const seenIds = new Set<string>();
  const pushUnique = (item: SiteSearchResult) => {
    if (seenIds.has(item.id)) return;
    seenIds.add(item.id);
    results.push(item);
  };

  // 1. Parse direct Fare Calculator intent (commuter type + optional "A to B" stations)
  const detectedCommuter = detectCommuterType(q);
  const pre745am = /\b(pre-?peak|7\.?45|morning\s+discount)\b/i.test(q);
  const hasFareKeyword = /\b(fare|fares|price|cost|calc|calculator|calculate|trip|route)\b/i.test(q);

  const routeRegex = /^(?:.*?from\s+)?([a-z0-9\s/-]+?)\s+to\s+([a-z0-9\s/-]+)$/i;
  const cleanedForRoute = q
    .replace(/\b(calculate|calc|fare|fares|student|senior|pwd|wtcs|workfare|adult|mrt|lrt|station|bus|stop)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const routeMatch = cleanedForRoute.match(routeRegex) ?? q.match(routeRegex);

  let boardingStop: SingaporeStop | undefined;
  let alightingStop: SingaporeStop | undefined;

  if (routeMatch) {
    boardingStop = findBestStopMatch(routeMatch[1]);
    alightingStop = findBestStopMatch(routeMatch[2]);
  }

  if (boardingStop && alightingStop) {
    const categoryKey: CommuterCategory = detectedCommuter ?? 'adult';
    const km = estimateTransitDistanceKm(boardingStop, alightingStop);
    const band =
      DISTANCE_FARE_BANDS.find((b) => km <= b.maxKm) ??
      DISTANCE_FARE_BANDS[DISTANCE_FARE_BANDS.length - 1];
    const baseFare = band[categoryKey];
    const discount = pre745am ? Math.min(0.5, baseFare - 0.1) : 0;
    const finalFare = Math.max(0.1, baseFare - discount);

    pushUnique({
      id: `fare-route-${boardingStop.id}-${alightingStop.id}-${categoryKey}`,
      category: 'Fare Calculator · Direct Estimate',
      title: `${boardingStop.name} → ${alightingStop.name} · ${COMMUTER_META[categoryKey].label} Fare $${finalFare.toFixed(2)}`,
      subtitle: `Est. ~${km.toFixed(1)} km (${band.label})${pre745am ? ' · Pre-7:45 AM discount applied' : ''} · Open in Fare Calculator`,
      screen: 'services',
      options: {
        fareCalculator: {
          commuterType: categoryKey,
          boardingStopId: boardingStop.id,
          alightingStopId: alightingStop.id,
          pre745am,
        },
      },
    });
  } else if (detectedCommuter && (hasFareKeyword || q.split(/\s+/).length <= 3)) {
    const meta = COMMUTER_META[detectedCommuter];
    pushUnique({
      id: `fare-cat-${detectedCommuter}`,
      category: 'Fare Calculator · Auto-Selected',
      title: `${meta.label} Fare Calculator (From ${meta.minFare})`,
      subtitle: `${meta.description} · Opens calculator pre-set to ${meta.label}`,
      screen: 'services',
      options: {
        fareCalculator: {
          commuterType: detectedCommuter,
          pre745am,
        },
      },
    });
  } else if (hasFareKeyword || pre745am) {
    pushUnique({
      id: 'fare-calc-general',
      category: 'Online Services',
      title: pre745am
        ? 'Fare Calculator (Morning Pre-Peak Before 7:45 AM)'
        : 'Bus & MRT Distance Fare Calculator',
      subtitle: 'Enter boarding & alighting stations across Singapore to compute exact fares',
      screen: 'services',
      options: {
        fareCalculator: {
          commuterType: detectedCommuter ?? 'adult',
          pre745am,
        },
      },
    });
  }

  // 2. Extract SimplyGo Locations, Operating Hours, Stock & Nearest Ticket Office
  let nearestOfficeAdded = false;
  const matchingLocations = SERVICE_LOCATIONS.filter(
    (loc) =>
      loc.name.toLowerCase().includes(q) ||
      loc.station.toLowerCase().includes(q) ||
      loc.address.toLowerCase().includes(q) ||
      loc.region.toLowerCase().includes(q) ||
      loc.services.some((s) => s.toLowerCase().includes(q))
  );

  for (const loc of matchingLocations.slice(0, 3)) {
    const stockSummary = summarizeOfficeStock(loc.officeId);
    const typeLabel =
      loc.category === 'ticket-office'
        ? 'Ticket Office · Operating Hours & Stock'
        : loc.category === 'service-centre'
        ? 'Ticketing Service Centre · Operating Hours'
        : 'Self-Help Kiosk · Operating Hours';

    const subtitleParts = [`Hours: ${loc.hours}`, loc.station];
    if (stockSummary) {
      subtitleParts.push(stockSummary);
    } else {
      subtitleParts.push(loc.services.slice(0, 2).join(' · '));
    }

    pushUnique({
      id: `loc-direct-${loc.id}`,
      category: typeLabel,
      title: loc.name,
      subtitle: subtitleParts.join(' · '),
      screen: 'locations',
      options: {
        assistanceCategory: loc.category,
        locationSearch: loc.name.split(' SimplyGo')[0].split(' Self-Help')[0],
      },
    });

    // If matched location is NOT a Ticket Office (e.g. Somerset Service Centre), surface nearest Ticket Office
    if (loc.category !== 'ticket-office') {
      const coords = findCoordsForLocationName(loc.name, loc.station);
      if (coords) {
        const nearest = findNearestTicketOfficeForCoords(coords.lat, coords.lng);
        if (nearest.location) {
          const nearestStock = summarizeOfficeStock(nearest.location.officeId);
          nearestOfficeAdded = true;
          pushUnique({
            id: `nearest-ticket-office-${nearest.location.id}`,
            category: 'Nearest Ticket Office (Card & Charm Sales)',
            title: `${nearest.location.name} (${nearest.distanceKm.toFixed(1)} km away)`,
            subtitle: `Hours: ${nearest.location.hours}${nearestStock ? ` · ${nearestStock}` : ''}`,
            screen: 'locations',
            options: {
              assistanceCategory: 'ticket-office',
              locationSearch: nearest.location.name.replace(' SimplyGo Ticket Office', ''),
            },
          });
        }
      }
    }
  }

  // 3. Match Singapore MRT/LRT/Bus stops (for Nearest Ticket Office + Station Fare Calculator)
  if (!routeMatch) {
    const matchedStop = findBestStopMatch(q);
    if (matchedStop) {
      const alreadyHasTicketOffice =
        nearestOfficeAdded ||
        matchingLocations.some((l) => l.category === 'ticket-office');
      if (!alreadyHasTicketOffice) {
        const nearest = findNearestTicketOfficeForCoords(matchedStop.lat, matchedStop.lng);
        if (nearest.location) {
          const nearestStock = summarizeOfficeStock(nearest.location.officeId);
          pushUnique({
            id: `stop-nearest-office-${matchedStop.id}`,
            category: `Nearest Ticket Office to ${matchedStop.name}`,
            title: `${nearest.location.name} (${nearest.distanceKm.toFixed(1)} km away)`,
            subtitle: `Hours: ${nearest.location.hours}${nearestStock ? ` · ${nearestStock}` : ''}`,
            screen: 'locations',
            options: {
              assistanceCategory: 'ticket-office',
              locationSearch: nearest.location.name.replace(' SimplyGo Ticket Office', ''),
            },
          });
        }
      }

      pushUnique({
        id: `fare-from-stop-${matchedStop.id}`,
        category: 'Fare Calculator · Station Lookup',
        title: `Calculate Fare from ${matchedStop.name}${matchedStop.code ? ` (${matchedStop.code})` : ''}`,
        subtitle: `${matchedStop.lines} · Open Fare Calculator with ${matchedStop.name} pre-filled`,
        screen: 'services',
        options: {
          fareCalculator: {
            boardingStopId: matchedStop.id,
            ...(detectedCommuter ? { commuterType: detectedCommuter } : {}),
            ...(pre745am ? { pre745am } : {}),
          },
        },
      });
    }
  }

  // 4. Extract Cards, Charms & Live Ticket Office Stock
  for (const design of CARD_CHARM_DESIGNS) {
    const haystack = `${design.name} ${design.badge} ${design.description}`.toLowerCase();
    if (haystack.includes(q)) {
      const inStockOffices = TICKET_OFFICES.filter((o) => {
        const st = TICKET_OFFICE_STOCK[o.id]?.[design.id]?.status;
        return st === 'available' || st === 'low';
      }).map((o) => o.name.replace(' Ticket Office', ''));

      const tab =
        design.category === 'concession'
          ? 'concession'
          : design.category === 'charm'
          ? 'charms'
          : 'ezlink';

      pushUnique({
        id: `design-${design.id}`,
        category: design.badge,
        title: `${design.name} · ${design.priceOrFee}`,
        subtitle:
          inStockOffices.length > 0
            ? `In stock at: ${inStockOffices.join(', ')} Ticket Offices`
            : design.whereToBuy,
        screen: 'cards',
        options: { cardTab: tab },
      });
    }
  }

  // 5. Extract Card & Motoring Products
  for (const prod of CARD_PRODUCTS) {
    const haystack = `${prod.name} ${prod.tagline} ${prod.eligibility}`.toLowerCase();
    if (haystack.includes(q)) {
      pushUnique({
        id: `prod-${prod.id}`,
        category:
          prod.category === 'motoring'
            ? 'Cards & Motoring'
            : prod.category === 'concession'
            ? 'Concession Cards'
            : 'EZ-Link Cards',
        title: prod.name,
        subtitle: `${prod.monthlyPassPrice ?? prod.fareExample} · ${prod.tagline}`,
        screen: 'cards',
        options: { cardTab: prod.category },
      });
    }
  }

  // 6. Extract App Features
  for (const feat of APP_FEATURES) {
    const haystack = `${feat.title} ${feat.shortTitle} ${feat.description}`.toLowerCase();
    if (haystack.includes(q)) {
      pushUnique({
        id: `app-${feat.id}`,
        category: 'SimplyGo App Feature',
        title: feat.title,
        subtitle: feat.description,
        screen: 'app',
        options: { appFeature: feat.id },
      });
    }
  }

  // 7. Quick Search Items fallback
  for (const item of QUICK_SEARCH_ITEMS) {
    if (
      item.label.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    ) {
      pushUnique({
        id: `quick-${item.id}`,
        category: item.category,
        title: item.label,
        subtitle: `Go to ${item.category}`,
        screen: item.screen,
        options: {
          appFeature: item.appFeature,
          cardTab: item.cardTab,
          assistanceCategory: item.assistanceCategory,
        },
      });
    }
  }

  // Suppress redundant concession card search if user specifically asked for "<type> fare"
  if (detectedCommuter && hasFareKeyword) {
    return results
      .filter((r) => !r.id.startsWith('design-'))
      .slice(0, 7);
  }

  // Also include a helpful Fare Calculator option for generic single-word queries if few matches exist
  if (results.length === 0) {
    const altStops = findMatchingStops(q, 2);
    for (const s of altStops) {
      pushUnique({
        id: `alt-stop-${s.id}`,
        category: 'Fare Calculator · Station Match',
        title: `Calculate Fare from ${s.name}${s.code ? ` (${s.code})` : ''}`,
        subtitle: `${s.lines}`,
        screen: 'services',
        options: {
          fareCalculator: { boardingStopId: s.id },
        },
      });
    }
  }

  return results.slice(0, 7);
}
