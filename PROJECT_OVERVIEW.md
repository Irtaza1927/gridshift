# GridShift Project Overview

## Executive summary

GridShift is a web application that helps households cut carbon emissions by shifting their appliance use to the cleanest hour of the day. It reads live grid carbon intensity data from the UK National Energy System Operator (NESO) and shows the user the greenest half hour of the next 24 hours, the amount of CO2 they will save, and a 3D view of the full forecast.

The project was built for Green Shift Hacks 2026, an online student hackathon conducted by Devpost. The hackathon brief asks for practical technology that makes sustainable choices easier, clearer, and more scalable.

- Hackathon page: https://green-shift-hacks.devpost.com/
- Deadline: 10 December 2026, 5:00 PM EST
- Judging criterion: Environmental Impact

## The team

GridShift was built by three Cybersecurity students from FAST NUCES Islamabad, Pakistan. All three of us are currently in the 7th semester of a 4 year Bachelor's programme.

| Name | Role |
| --- | --- |
| Irtaza Zahid | Team lead |
| Ammar Shahid | Developer |
| Touqeer Ahmed Khan | Developer |

The three of us worked together on the problem framing, the design, the code, and the submission.

## The problem

Household electricity is not a flat climate cost. The same kilowatt hour has very different emissions depending on when you use it. In Great Britain, the cleanest half hour of a given day is often around 100 grams of CO2 per kilowatt hour, while the dirtiest can be above 450 grams. That is a four times swing in the exact same unit of energy.

The dirtiest moments of the day are usually in the morning and early evening, when demand peaks and gas and coal plants ramp up. The cleanest moments are often overnight, or during midday when solar is strong. Most household appliances with a long run cycle, like dishwashers, washing machines, tumble dryers, electric vehicles, water heaters, heat pumps and ovens, can be run at any of these times with no difference to the user.

The gap between awareness and action is huge. People do not know what their local grid looks like right now. They do not know what it will look like in two hours. They cannot easily see the carbon cost of running their dishwasher at 6 PM versus 2 AM. Even if they knew the general concept, they do not have a tool that tells them exactly when to run a load today.

## Our approach

We decided to build the simplest possible tool that answers one question, clearly, every time:

> "I want to run my appliance. What is the greenest half hour today, and how much CO2 will I save?"

Nothing more. No social features, no account signup, no browser extension, no complicated settings. Just the answer, in one headline, with a 3D chart that proves the number.

We chose the UK National Energy System Operator carbon intensity API as our data source for three reasons:

1. It is fully open. No API key, no registration, no payment.
2. It covers all of Great Britain, split into 17 regions.
3. The data is released under the Open Government Licence v3.0, which means judges and users can verify it directly without taking our word for it.

For regions where no such open API exists, we show either sample data clearly labelled as such, or an honest empty state saying the data is not available. We do not fabricate numbers.

## How the app works

The user journey is intentionally short.

1. The landing page shows a single prompt: "Run your appliances when the grid is green". A dropdown lets the user pick a region.
2. The dropdown lists 27 regions, grouped into three categories. 18 UK regions with live data, 6 international regions where live data needs a paid API (sample shown), and 3 regions where no open data exists (empty state shown).
3. After picking a region, the app shows a pre calculate view. It asks the user to pick an appliance and type its power in kilowatt hours, then press a prominent Calculate button.
4. When the user presses Calculate, the full dashboard reveals with a scale and fade animation. The 3D chart bars grow up from the ground in a wave animation.
5. The dashboard shows:
   - The cleanest half hour of the next 24 hours as a huge time
   - A live countdown that tells the user how many hours and minutes until that window
   - The grams of CO2 saved for their appliance, counting up from zero
   - A 3D bar chart of all 48 half hour slots, with the cleanest slot glowing green and the dirtiest slot glowing red
   - A three card impact strip with cleanest intensity, dirtiest intensity and savings
   - A scale section showing the impact if 1000 households did the same shift
6. A "Download impact card" button generates a shareable PNG with the headline time and savings.

## Feature details

### Region picker

27 regions grouped by data availability:

- UK free live data: UK National, England, Scotland, Wales, London, South East, South, South West, East, East Midlands, West Midlands, Yorkshire, North West, North East, North Wales and Merseyside, South Wales, South Scotland, North Scotland
- Paid API required: Germany, France, USA California, USA Texas, Australia, Japan
- No public data: Pakistan, India, China

Status is shown by a coloured dot and a text label next to each region in the dropdown.

### Appliance presets

Eight presets based on UK manufacturer data:

| Appliance | Average kWh per cycle |
| --- | --- |
| Dishwasher | 1.5 |
| Washing Machine | 1.0 |
| Tumble Dryer | 2.5 |
| EV Charge | 10.0 |
| Water Heater | 3.5 |
| Heat Pump | 4.0 |
| Electric Oven | 2.0 |
| Space Heater | 1.8 |

Each preset is distinct, so the savings number visibly changes when the user switches.

### Custom kilowatt hour input

Picking a preset loads its average kilowatt hour value into the input. The user can then type their own value to match their actual appliance. The Calculate button glows when the input differs from what the current result is based on, prompting the user to press it.

### 3D visualisation

Built with React Three Fiber and Drei. Features:

- Mirror reflective floor using MeshReflectorMaterial
- HDR bloom post processing so emissive surfaces actually glow
- 80 floating green particles for atmospheric depth
- 48 rounded beveled bars, one per half hour
- Entry wave animation where bars grow in sequence on reveal
- Hover tooltip showing exact time and intensity
- Cleanest and dirtiest slots pulse with coloured emissive glow and sit on coloured discs
- White vertical marker showing the current moment on the time axis
- Auto rotation and orbit controls for drag and zoom

### Live countdown

A chip under the headline time updates every 30 seconds with a human phrase: "Starts in 2h 14m", "Starts in 42 min", "Clean window is now", or "Clean window started 5 min ago".

### Count up animation

The savings number interpolates from the previous value to the new value over 1.2 seconds using a cubic ease out curve, so each recalculation feels alive.

### Download impact card

A 1200 by 630 PNG card is generated directly in the browser using the native Canvas 2D API, with no extra library. The card is sized for social media sharing and includes the headline time, savings, region, appliance and data source credit.

## Data source

Primary data source: the UK Carbon Intensity API by the National Energy System Operator (NESO) and the University of Oxford.

- API base: https://api.carbonintensity.org.uk
- Public documentation: https://carbon-intensity.github.io/api-definitions/
- Licence: Open Government Licence v3.0
- No API key, no registration, no rate limit for reasonable use

Endpoints used:

1. `/intensity/{from}/fw48h` for the national forecast
2. `/regional/intensity/{from}/fw48h/regionid/{regionid}` for the 17 regional forecasts

If a live fetch fails for any reason, the app falls back to a generated sample day for that region, clearly labelled with a yellow "Sample data" badge. The app never shows mock data as live.

## Scale impact calculation

For a 1.5 kWh dishwasher cycle moved from a 450 g per kWh dirty window to a 120 g per kWh clean window:

```
Savings per cycle = (450 g per kWh minus 120 g per kWh) times 1.5 kWh = 495 g CO2
```

Scaled to 1000 households running one cycle:

```
Daily scaled savings = 495 g times 1000 = 495 000 g = 495 kg CO2
```

Equivalent kilometres avoided in an average petrol car (using 170 g CO2 per km fleet average):

```
Equivalent km = 495 000 g divided by 170 g per km = about 2912 km
```

These numbers appear live on the page, driven by the user's selected appliance and the live grid data for their region.

## Testing approach

We tested GridShift manually through the browser during development. Specifically we:

- Clicked through all 18 UK regions and verified the data looked plausible against the NESO live data
- Picked all 6 paid regions and verified each showed a distinct sample day and the yellow "Sample data" badge
- Picked all 3 no data regions and verified the empty state card appeared with the correct provider note
- Switched between all 8 appliance presets and verified each produced a distinct savings number
- Typed kilowatt hour values at the edges (0, 0.1, 100) and typical household values
- Verified that the Calculate button is the only way to reveal the dashboard on first use
- Verified that changing the appliance after a calculation updates the dashboard in place
- Verified that the Download impact card button produced a correctly sized PNG
- Tested the 3D chart at narrow and wide screen widths
- Verified that the countdown badge updated every 30 seconds

We chose not to add automated tests because of the tight hackathon deadline and because most of the logic is user interface code plus one API call. For a production product the next steps are:

1. Playwright end to end tests covering the landing, region pick, calculate, share card flow
2. Vitest unit tests for the pure functions in `src/utils/calculations.js` and `src/utils/colors.js`
3. React Testing Library tests for the RegionPicker and Hero component states

## Limitations

- Live data is UK only, because the NESO API is the only fully open carbon intensity forecast API available. We handle this transparently rather than hiding it.
- The 3D chart uses WebGL and may run slowly on older mobile GPUs. A 2D fallback for mobile is planned.
- Browser notifications for the clean window are planned but not yet wired up.
- The "now" marker in the 3D chart is set on render time. It does not tick every second. A full production build would update it every frame.

## Future work

Short term additions:

- 2D Chart.js fallback for low powered devices
- Browser notification at the clean window time
- Shareable permalink with the region and appliance baked in

Medium term:

- Add paid region providers (ElectricityMaps, WattTime) behind feature flags so API keys can be injected at deploy time
- Add a simple back end so users can opt in to email reminders
- Progressive web app shell so the app can be installed on a phone

Long term:

- Partner with Pakistani, Indian and other grid operators to open up their carbon forecast data under an open licence. Making this data public is itself a climate action.

## Why this project fits the hackathon brief

Green Shift Hacks asks for "practical technology that makes sustainable choices easier, clearer, and more scalable" and judges on "Environmental Impact". GridShift fits each of these words:

- **Practical**, because every household with a dishwasher, washing machine or EV can use it today, with no new hardware and no cost.
- **Easier**, because the full flow is region plus appliance plus Calculate. Three clicks.
- **Clearer**, because the output is one time and one number, verifiable at the source.
- **More scalable**, because the architecture plugs in any future open carbon intensity API by writing one function.
- **Environmental Impact**, because every cycle shifted avoids a measured amount of CO2. We show the math, not vibes.

## Credits

- Carbon intensity data: National Energy System Operator (NESO) and the University of Oxford, Open Government Licence v3.0
- React Three Fiber and Drei: Poimandres community
- Hackathon host: Devpost and the Green Shift Hacks organising team

## Links

- Hackathon: https://green-shift-hacks.devpost.com/
- Carbon Intensity API docs: https://carbon-intensity.github.io/api-definitions/
- Carbon Intensity live site: https://carbonintensity.org.uk
