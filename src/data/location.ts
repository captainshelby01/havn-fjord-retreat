export type LocationNote = {
  label: string
  title: string
  detail: string
}

// Keep these facts accurate as booking details are confirmed.
export const locationNotes: LocationNote[] = [
  {
    label: 'By air',
    title: 'Fly, then drive',
    detail:
      'Most guests fly to Bergen or Sogndal and collect a car at the airport. The drive is part of the journey — mountain road, then the slow descent toward the water.',
  },
  {
    label: 'By road',
    title: 'The last stretch',
    detail:
      'The final road is narrow and quiet. Take it slowly, especially in winter. Exact directions and road conditions are sent with your arrival details.',
  },
  {
    label: 'On arrival',
    title: 'Check-in',
    detail:
      'Parking is at the house. Check-in details and the door code are sent after your enquiry is confirmed, so you can arrive at your own hour.',
  },
]

export const locationFacts = [
  { label: 'Region', value: 'Sognefjord, Norway' },
  { label: 'Transfer', value: 'Car recommended' },
  { label: 'Parking', value: 'At the house' },
  { label: 'Arrival details', value: 'Sent after enquiry' },
]

export const areaMapUrl =
  'https://www.google.com/maps/search/?api=1&query=Sognefjord%2C+Norway'
