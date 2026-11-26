// catalogue of grid regions grouped by data availability
// each region's status drives whether the app pulls live data, shows a sample day
// or shows a clean "no public data" state
//
// uk regions use the neso carbon intensity regionId endpoint where the official mapping is
//   1 north scotland, 2 south scotland, 3 north west england, 4 north east england,
//   5 yorkshire, 6 north wales and merseyside, 7 south wales, 8 west midlands,
//   9 east midlands, 10 east england, 11 south west england, 12 south england,
//   13 london, 14 south east england, 15 england, 16 scotland, 17 wales

export const REGION_STATUS = {
  LIVE: 'live',
  SAMPLE: 'sample',
  NONE: 'none',
}

export const REGIONS = [
  { id: 'uk-national',       group: 'free', label: 'UK National',                country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: null },
  { id: 'uk-england',        group: 'free', label: 'UK England',                 country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 15 },
  { id: 'uk-scotland',       group: 'free', label: 'UK Scotland',                country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 16 },
  { id: 'uk-wales',          group: 'free', label: 'UK Wales',                   country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 17 },
  { id: 'uk-london',         group: 'free', label: 'UK London',                  country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 13 },
  { id: 'uk-south-east',     group: 'free', label: 'UK South East England',      country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 14 },
  { id: 'uk-south-england',  group: 'free', label: 'UK South England',           country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 12 },
  { id: 'uk-south-west',     group: 'free', label: 'UK South West England',      country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 11 },
  { id: 'uk-east-england',   group: 'free', label: 'UK East England',            country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 10 },
  { id: 'uk-east-midlands',  group: 'free', label: 'UK East Midlands',           country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 9 },
  { id: 'uk-west-midlands',  group: 'free', label: 'UK West Midlands',           country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 8 },
  { id: 'uk-yorkshire',      group: 'free', label: 'UK Yorkshire',               country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 5 },
  { id: 'uk-north-west',     group: 'free', label: 'UK North West England',      country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 3 },
  { id: 'uk-north-east',     group: 'free', label: 'UK North East England',      country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 4 },
  { id: 'uk-nw-merseyside',  group: 'free', label: 'UK North Wales and Merseyside', country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 6 },
  { id: 'uk-south-wales',    group: 'free', label: 'UK South Wales',             country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 7 },
  { id: 'uk-south-scotland', group: 'free', label: 'UK South Scotland',          country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 2 },
  { id: 'uk-north-scotland', group: 'free', label: 'UK North Scotland',          country: 'United Kingdom', status: REGION_STATUS.LIVE, provider: 'NESO Carbon Intensity API', regionId: 1 },

  { id: 'germany',           group: 'paid', label: 'Germany',                    country: 'Germany',        status: REGION_STATUS.SAMPLE, provider: 'ElectricityMaps paid tier or Agora Energy' },
  { id: 'france',            group: 'paid', label: 'France',                     country: 'France',         status: REGION_STATUS.SAMPLE, provider: 'ElectricityMaps paid tier or RTE Data' },
  { id: 'us-california',     group: 'paid', label: 'USA California',             country: 'United States', status: REGION_STATUS.SAMPLE, provider: 'WattTime registration tier or ElectricityMaps paid tier' },
  { id: 'us-texas',          group: 'paid', label: 'USA Texas',                  country: 'United States', status: REGION_STATUS.SAMPLE, provider: 'WattTime Pro or ElectricityMaps paid tier' },
  { id: 'australia',         group: 'paid', label: 'Australia',                  country: 'Australia',     status: REGION_STATUS.SAMPLE, provider: 'ElectricityMaps paid tier or AEMO Dashboard' },
  { id: 'japan',             group: 'paid', label: 'Japan',                      country: 'Japan',         status: REGION_STATUS.SAMPLE, provider: 'ElectricityMaps paid tier' },

  { id: 'pakistan',          group: 'none', label: 'Pakistan',                   country: 'Pakistan',       status: REGION_STATUS.NONE, provider: 'NTDC does not publish an open forecast API' },
  { id: 'india',             group: 'none', label: 'India',                      country: 'India',          status: REGION_STATUS.NONE, provider: 'POSOCO does not publish an open forecast API' },
  { id: 'china',             group: 'none', label: 'China',                      country: 'China',          status: REGION_STATUS.NONE, provider: 'SGCC does not publish an open forecast API' },
]

export const REGION_GROUPS = [
  { id: 'free', label: 'Live free data',               description: 'Fully open APIs, no key required.' },
  { id: 'paid', label: 'Needs paid or registered API', description: 'Forecast is only available through commercial or gated providers.' },
  { id: 'none', label: 'No public data',               description: 'No open carbon intensity feed is currently published for this grid.' },
]
