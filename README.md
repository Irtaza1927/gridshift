# GridShift

**Run your appliances when the grid is green.**

**Live demo:** [https://gridshift-beta.vercel.app/](https://gridshift-beta.vercel.app/)

GridShift is a web app that shows you the cleanest half hour of the day to run high power appliances, how much CO2 you will save, and a 3D view of the full day ahead, all powered by live UK grid data.

> This is our team submission for **[Green Shift Hacks 2026](https://green-shift-hacks.devpost.com/)**, an online student hackathon conducted by Devpost. The hackathon asks students to build practical technology that makes sustainable choices easier, clearer, and more scalable.

For a detailed problem statement, solution write up, testing notes and future plans, see [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md).

## The team

GridShift is built by three Cybersecurity students from FAST NUCES Islamabad, Pakistan, all currently in their 7th semester.

| Name | Role |
| --- | --- |
| Irtaza Zahid | Team lead |
| Ammar Shahid | Developer |
| Touqeer Ahmed Khan | Developer |

The three of us worked together on the problem framing, the code, the visuals, and the submission.

## The problem in one paragraph

The UK electricity grid swings from around 100 g of CO2 per kilowatt hour at its cleanest, to above 450 g at its dirtiest, within the same day. Most people do not see this. They run the dishwasher or charge the car whenever they get a chance, which is often the dirtiest window of the day. Shifting a single cycle to the clean window can save roughly 500 g of CO2, at no cost to the user.

## Our solution in one paragraph

GridShift reads the live UK National Energy System Operator carbon intensity forecast, finds the cleanest half hour of the next 24 hours, and shows the user the exact time to run their appliance plus how much CO2 they will save. The result is one headline, one time, one number, and a 3D chart that proves it.

## Features

- Live UK grid carbon intensity forecast at half hour resolution for the next 48 hours
- 18 UK regions covered: National, England, Scotland, Wales, and all 14 Distribution Network Operator zones
- 8 common appliance presets plus a free form kilowatt hour input
- 3D bar chart with mirror reflective floor, HDR bloom glow, floating sparkles, entry wave animation and hover tooltips
- Clean and dirty slot pulsing emissive glow, plus a now marker on the time axis
- Live countdown that tells you how long until the clean window starts
- Count up animation on the savings number
- Downloadable PNG impact card for social sharing
- Three state region picker with live data, paid API sample data, and an honest no open data state
- Dark theme by default, which also saves screen power on OLED displays

## Live data source

GridShift uses the official [UK Carbon Intensity API](https://carbonintensity.org.uk) by the National Energy System Operator (NESO) and the University of Oxford.

- Base URL: `https://api.carbonintensity.org.uk`
- Licence: Open Government Licence v3.0
- No API key, no registration, no rate limit for reasonable use

Judges and users can verify the data at the source directly, without logging in anywhere.

## Paid API expansion plan

For regions outside the UK our architecture can plug in these providers with minor changes:

| Region | Provider | Access type |
| --- | --- | --- |
| Germany | ElectricityMaps paid tier or Agora Energy | Paid or registration |
| France | ElectricityMaps paid tier or RTE Data | Paid or registration |
| USA California | WattTime registration tier | Email signup |
| USA Texas | WattTime Pro | Paid |
| Australia | ElectricityMaps paid tier or AEMO | Paid |
| Japan | ElectricityMaps paid tier | Paid |

For Pakistan, India and China, no open carbon intensity API currently exists. We show a transparent "No open data" state for these regions rather than inventing numbers.

## Tech stack

- **Vite** and **React 18** for the application shell
- **React Three Fiber** and **Drei** for the 3D chart
- **React Three Postprocessing** for HDR bloom
- **Tailwind CSS** for the design system
- **Native Canvas 2D API** for the share card
- **NESO Carbon Intensity API** for the live data

## Setup guide

You need Node.js version 18 or newer installed.

1. Clone this repository and open the folder.

   ```bash
   git clone https://github.com/Irtaza1927/gridshift.git
   cd gridshift
   ```

2. Install the dependencies.

   ```bash
   npm install
   ```

3. Start the development server.

   ```bash
   npm run dev
   ```

4. Open the URL that Vite prints, usually `http://localhost:5173`.

To build a production copy:

```bash
npm run build
npm run preview
```

The build output lands in the `dist/` folder, ready to deploy on Vercel, Netlify or GitHub Pages.

## Project structure

```
gridshift/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  public/
    favicon.svg
  src/
    main.jsx              vite entry point
    App.jsx               page composition and shared state
    index.css             global styles and tailwind layers
    api/
      carbonIntensity.js  thin client for the uk api
    hooks/
      useCarbonData.js    data fetch hook with sample fallback
    utils/
      appliances.js       appliance presets
      regions.js          regions catalogue with status
      mockPatterns.js     per region sample day generators
      calculations.js     savings math
      colors.js           intensity to color mapping
      useCountUp.js       count up animation hook
      shareCard.js        png share card generator
    components/
      Header.jsx
      Hero.jsx
      ApplianceIcon.jsx
      RegionPicker.jsx
      CountdownBadge.jsx
      Chart3D.jsx         the 3d bar chart centerpiece
      ImpactStrip.jsx
      HowItWorks.jsx
      ScaleImpact.jsx
      Landing.jsx
      NoDataView.jsx
      Footer.jsx
```

## Testing

We tested GridShift manually through the browser at every step of development.

- All 18 UK regions were clicked through and verified against live NESO data
- All 6 paid regions showed sample data with the correct yellow badge
- All 3 no data regions showed the honest empty state card
- All 8 appliance presets were tested and produced distinct savings numbers
- The Calculate button was verified as the only trigger for the first dashboard reveal
- The 3D chart was tested at narrow and wide screen widths
- The share card download was verified in Chrome and Edge
- The countdown badge was verified to update every 30 seconds

Automated tests (Playwright for end to end flows, Vitest for the pure math in `src/utils/calculations.js`) are a planned next step.

More detail in [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md).

## Credits

- Carbon intensity data by the National Energy System Operator (NESO) and the University of Oxford, released under the Open Government Licence v3.0
- React Three Fiber and Drei by the Poimandres community
- Hackathon host: Devpost and the Green Shift Hacks organising team

## Links

- Hackathon page: https://green-shift-hacks.devpost.com/
- Carbon Intensity API docs: https://carbon-intensity.github.io/api-definitions/
- Carbon Intensity live site: https://carbonintensity.org.uk
