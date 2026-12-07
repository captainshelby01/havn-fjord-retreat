import { useFjordWeather } from '../hooks/useFjordWeather'
import { Eyebrow } from './primitives'

export function FjordConditions() {
  const weather = useFjordWeather()

  return (
    <div className="fjord-conditions" aria-label="Current conditions at Sognefjord">
      <div className="fjord-conditions__head">
        <Eyebrow tone="dark" rule={false}>
          {weather.live ? 'Live at Sognefjord' : 'Sognefjord · 61°04′ N'}
        </Eyebrow>
        {weather.live && <span className="fjord-conditions__dot" aria-hidden="true" />}
      </div>
      <dl className="fjord-conditions__grid">
        <div>
          <dt>Air</dt>
          <dd>{weather.temperatureC}°C</dd>
        </div>
        <div>
          <dt>Sky</dt>
          <dd>{weather.condition}</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{weather.windKmh} km/h</dd>
        </div>
        <div>
          <dt>Daylight</dt>
          <dd>{weather.daylight}</dd>
        </div>
      </dl>
      <p className="fjord-conditions__sun">
        First light {weather.sunrise} · Dusk {weather.sunset}
      </p>
    </div>
  )
}
