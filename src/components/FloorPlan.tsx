import { useRef, useState, type KeyboardEvent } from 'react'
import { Eyebrow } from './primitives'

type ZoneId = 'lounge' | 'kitchen' | 'bedrooms' | 'sauna'

type Zone = {
  id: ZoneId
  name: string
  area: string
  orientation: string
  detail: string
}

const zones: Zone[] = [
  {
    id: 'lounge',
    name: 'The lounge',
    area: '46 m²',
    orientation: 'West · 11m glass to fjord',
    detail: 'Central wood-burning stove, deep linen seating, and direct access to the main deck.',
  },
  {
    id: 'kitchen',
    name: 'The kitchen & dining',
    area: '34 m²',
    orientation: 'South-west · Mountain & water',
    detail: 'Pale oak cabinetry, honed black-stone island, and a long table seating eight.',
  },
  {
    id: 'bedrooms',
    name: 'Four bedrooms',
    area: '128 m² wing',
    orientation: 'East & north · Quiet wing',
    detail: 'Two king suites and two twin rooms under sloped timber ceilings, set away from the hearth.',
  },
  {
    id: 'sauna',
    name: 'Sauna & cold plunge',
    area: '12 m² + deck',
    orientation: 'Water’s edge · Cedar & stone',
    detail: 'Wood-fired cedar sauna with a round fjord window and steps to the terrace cold plunge.',
  },
]

export function FloorPlan() {
  const [activeId, setActiveId] = useState<ZoneId>('lounge')
  const active = zones.find((z) => z.id === activeId) ?? zones[0]
  const tabRefs = useRef<Partial<Record<ZoneId, HTMLButtonElement | null>>>({})

  const onTabKeyDown = (event: KeyboardEvent, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % zones.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + zones.length) % zones.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = zones.length - 1
    else return

    event.preventDefault()
    setActiveId(zones[next].id)
    tabRefs.current[zones[next].id]?.focus()
  }

  return (
    <div className="floorplan" data-reveal>
      <div className="floorplan__head">
        <Eyebrow tone="dark">Spatial plan · 220 m²</Eyebrow>
        <h3>One level, turned toward the water.</h3>
      </div>

      <div className="floorplan__grid">
        <div className="floorplan__map">
          <svg viewBox="0 0 640 320" aria-hidden="true" focusable="false">
            {/* Fjord water edge */}
            <path d="M24 272 Q180 258 340 270 T616 266" className="fp-water" />
            <text x="320" y="302" textAnchor="middle" className="fp-water-label">
              SOGNEFJORD · WEST
            </text>

            {/* Waterside terrace */}
            <rect x="44" y="204" width="552" height="44" rx="2" className="fp-terrace" />
            <text x="150" y="230" textAnchor="middle" className="fp-label-muted">
              WATERSIDE TERRACE
            </text>

            {/* Lounge */}
            <g
              className={`fp-zone${activeId === 'lounge' ? ' is-active' : ''}`}
              onClick={() => setActiveId('lounge')}
            >
              <rect x="44" y="56" width="210" height="148" rx="2" />
              <text x="149" y="122" textAnchor="middle" className="fp-zone-title">
                01 · LOUNGE
              </text>
              <text x="149" y="144" textAnchor="middle" className="fp-zone-meta">
                46 m² · 11m glass
              </text>
            </g>

            {/* Kitchen */}
            <g
              className={`fp-zone${activeId === 'kitchen' ? ' is-active' : ''}`}
              onClick={() => setActiveId('kitchen')}
            >
              <rect x="254" y="56" width="150" height="148" rx="2" />
              <text x="329" y="122" textAnchor="middle" className="fp-zone-title">
                02 · KITCHEN
              </text>
              <text x="329" y="144" textAnchor="middle" className="fp-zone-meta">
                34 m² · Seats 8
              </text>
            </g>

            {/* Bedrooms wing */}
            <g
              className={`fp-zone${activeId === 'bedrooms' ? ' is-active' : ''}`}
              onClick={() => setActiveId('bedrooms')}
            >
              <rect x="404" y="56" width="192" height="148" rx="2" />
              <text x="500" y="122" textAnchor="middle" className="fp-zone-title">
                03 · 4 BEDROOMS
              </text>
              <text x="500" y="144" textAnchor="middle" className="fp-zone-meta">
                Sleeps 8 · Quiet wing
              </text>
            </g>

            {/* Sauna & Cold Plunge */}
            <g
              className={`fp-zone${activeId === 'sauna' ? ' is-active' : ''}`}
              onClick={() => setActiveId('sauna')}
            >
              <rect x="464" y="204" width="132" height="44" rx="2" />
              <text x="530" y="230" textAnchor="middle" className="fp-zone-title">
                04 · SAUNA
              </text>
            </g>
          </svg>
        </div>

        <div className="floorplan__detail">
          <div className="floorplan__tabs" role="tablist" aria-label="House zones">
            {zones.map((zone, index) => (
              <button
                key={zone.id}
                ref={(element) => {
                  tabRefs.current[zone.id] = element
                }}
                id={`floorplan-tab-${zone.id}`}
                type="button"
                role="tab"
                aria-selected={zone.id === activeId}
                aria-controls="floorplan-panel"
                className={`floorplan__tab${zone.id === activeId ? ' is-active' : ''}`}
                onClick={() => setActiveId(zone.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                {zone.name}
              </button>
            ))}
          </div>
          <div
            id="floorplan-panel"
            role="tabpanel"
            aria-labelledby={`floorplan-tab-${activeId}`}
            tabIndex={0}
          >
            <h4>{active.name}</h4>
            <p className="floorplan__meta">
              {active.area} · {active.orientation}
            </p>
            <p className="floorplan__copy">{active.detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
