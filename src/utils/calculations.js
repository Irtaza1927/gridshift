// pure math helpers for savings and impact calculations shared across components

// returns the grams of co2 avoided when a load of a given kwh runs during the clean slot
// instead of the dirty slot
export function calculateSavings(cleanIntensity, dirtyIntensity, kwh) {
  return Math.max(0, (dirtyIntensity - cleanIntensity) * kwh)
}

// scales a single household saving to a hypothetical population and returns the total in kilograms
export function projectImpact(savingsGrams, households) {
  return (savingsGrams * households) / 1000
}

// returns a rough equivalence of saved emissions in kilometers driven by an average petrol car
// uses a fleet average emission factor of 170 g co2 per kilometer
export function emissionsToKmDriven(grams) {
  return grams / 170
}
