// react hook that resolves the carbon intensity forecast for a given region
// routes to the most specific live endpoint available on the region, falls back to a
// sample day when the region has no free api or when a live fetch fails

import { useEffect, useState } from 'react'
import {
  fetchNationalForecast,
  fetchRegionalForecast,
  fetchRegionIdForecast,
} from '../api/carbonIntensity.js'
import { REGION_STATUS } from '../utils/regions.js'
import { buildSampleDay } from '../utils/mockPatterns.js'

const INITIAL = { slots: [], loading: false, source: 'idle', error: null }

export function useCarbonData(region) {
  const [state, setState] = useState(INITIAL)

  useEffect(() => {
    if (!region) {
      setState(INITIAL)
      return
    }

    if (region.status === REGION_STATUS.NONE) {
      setState({ slots: [], loading: false, source: 'none', error: null })
      return
    }

    if (region.status === REGION_STATUS.SAMPLE) {
      setState({ slots: buildSampleDay(region.id), loading: false, source: 'sample', error: null })
      return
    }

    let cancelled = false
    setState(prev => ({ ...prev, loading: true, error: null }))

    const loader = pickLoader(region)

    loader
      .then(data => {
        if (cancelled) return
        if (!data || data.length === 0) throw new Error('empty response')
        setState({ slots: data, loading: false, source: 'live', error: null })
      })
      .catch(err => {
        if (cancelled) return
        console.warn('carbon api failed, using sample day:', err.message)
        setState({ slots: buildSampleDay(region.id), loading: false, source: 'error', error: err.message })
      })

    return () => {
      cancelled = true
    }
  }, [region])

  return state
}

// chooses the most specific live endpoint a region supports
// regionId is preferred because it is a stable dno identifier, outcode is the postcode route
// otherwise the national average endpoint is used
function pickLoader(region) {
  if (region.regionId != null) return fetchRegionIdForecast(region.regionId)
  if (region.outcode) return fetchRegionalForecast(region.outcode)
  return fetchNationalForecast()
}
