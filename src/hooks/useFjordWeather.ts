import { useEffect, useState } from 'react'

export type FjordConditionsData = {
  temperatureC: number
  windKmh: number
  condition: string
  sunrise: string
  sunset: string
  daylight: string
  live: boolean
}

const CACHE_KEY = 'havn_fjord_conditions_v1'
const CACHE_TTL_MS = 15 * 60 * 1000

const fallbackData: FjordConditionsData = {
  temperatureC: 3,
  windKmh: 9,
  condition: 'Still fjord air',
  sunrise: '08:42',
  sunset: '15:24',
  daylight: '6h 42m',
  live: false,
}

function describeWeatherCode(code: number): string {
  if (code === 0) return 'Clear sky'
  if (code <= 3) return 'Partly cloudy'
  if (code <= 48) return 'Fjord mist'
  if (code <= 67) return 'Light rain'
  if (code <= 77) return 'Snowfall'
  if (code <= 86) return 'Passing showers'
  return 'Coastal weather'
}

function formatTime(iso: string): string {
  const part = iso.split('T')[1]
  return part ? part.slice(0, 5) : '--:--'
}

function formatDaylight(sunriseIso: string, sunsetIso: string): string {
  const diffMs = new Date(sunsetIso).getTime() - new Date(sunriseIso).getTime()
  if (!Number.isFinite(diffMs) || diffMs <= 0) return '—'
  const totalMinutes = Math.round(diffMs / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${hours}h ${String(minutes).padStart(2, '0')}m`
}

export function useFjordWeather() {
  const [data, setData] = useState<FjordConditionsData>(fallbackData)

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached) as { timestamp: number; data: FjordConditionsData }
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          setData(parsed.data)
          return
        }
      }
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController()
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=61.07&longitude=7.18&current=temperature_2m,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=Europe%2FOslo&forecast_days=1'

    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Weather fetch failed'))))
      .then(
        (json: {
          current?: { temperature_2m?: number; wind_speed_10m?: number; weather_code?: number }
          daily?: { sunrise?: string[]; sunset?: string[] }
        }) => {
          const temp = json.current?.temperature_2m
          const wind = json.current?.wind_speed_10m
          const code = json.current?.weather_code ?? 1
          const sunriseRaw = json.daily?.sunrise?.[0] ?? ''
          const sunsetRaw = json.daily?.sunset?.[0] ?? ''

          if (typeof temp !== 'number' || typeof wind !== 'number') return

          const nextData: FjordConditionsData = {
            temperatureC: Math.round(temp),
            windKmh: Math.round(wind),
            condition: describeWeatherCode(code),
            sunrise: formatTime(sunriseRaw),
            sunset: formatTime(sunsetRaw),
            daylight: formatDaylight(sunriseRaw, sunsetRaw),
            live: true,
          }

          setData(nextData)
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: nextData }))
          } catch {
            // Ignore storage errors
          }
        },
      )
      .catch(() => {
        // Keep calm static fallback
      })

    return () => controller.abort()
  }, [])

  return data
}
