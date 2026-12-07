export type Review = {
  name: string
  context: string
  season: string
  quote: string
}

// Add real, attributable reviews here only. Never publish invented testimonials.
export const reviews: Review[] = []

export const trustPillars = [
  {
    title: 'Quiet, properly quiet',
    detail:
      'No traffic, no neighbours in sight. The loudest sound is usually the water against the shore.',
  },
  {
    title: 'Room to slow down',
    detail:
      'Long views, deep sofas and a kitchen made for cooking together. The house is built for staying in.',
  },
  {
    title: 'Heat, then cold',
    detail:
      'A wood-fired sauna and a cold plunge on the terrace — the most requested part of a stay here.',
  },
]
