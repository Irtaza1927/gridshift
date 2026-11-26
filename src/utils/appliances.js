// catalogue of common household appliances with their typical per cycle energy draw
// values are rounded averages from uk manufacturer spec sheets and regulator data
// only loads that are realistically shiftable within the day are listed here

export const APPLIANCES = [
  { id: 'dishwasher',   label: 'Dishwasher',       kwh: 1.5 },
  { id: 'washer',       label: 'Washing Machine',  kwh: 1.0 },
  { id: 'dryer',        label: 'Tumble Dryer',     kwh: 2.5 },
  { id: 'ev',           label: 'EV Charge',        kwh: 10.0 },
  { id: 'water_heater', label: 'Water Heater',     kwh: 3.5 },
  { id: 'heat_pump',    label: 'Heat Pump',        kwh: 4.0 },
  { id: 'oven',         label: 'Electric Oven',    kwh: 2.0 },
  { id: 'space_heater', label: 'Space Heater',     kwh: 1.8 },
]
