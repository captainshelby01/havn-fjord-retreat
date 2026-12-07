export type SceneAction = {
  label: string
  target?: string
  href?: string
  enquire?: boolean
}

export type SceneMeta = {
  label: string
  value: string
}

export type Scene = {
  id: string
  label: string
  eyebrow: string
  title: string
  accent: string
  description: string
  meta: SceneMeta[]
  image: string
  previousScene: string
  nextScene: string
  actions: SceneAction[]
  tone: 'cool' | 'warm'
}

export const scenes: Scene[] = [
  {
    id: 'exterior',
    label: 'The arrival',
    eyebrow: '01 / The house',
    title: 'WILD',
    accent: 'north',
    description:
      'A quiet house held between mountain and water. Built for long stays, slow mornings, and the particular silence of the fjord.',
    meta: [
      { label: 'Location', value: 'Sognefjord, Norway' },
      { label: 'Sleeps', value: '8 guests' },
      { label: 'From', value: '€480 / night' },
      { label: 'Reply', value: 'Within 24 hours' },
      { label: 'Bedrooms', value: '4' },
      { label: 'Area', value: '220 m²' },
      { label: 'Stay', value: 'Entire house' },
      { label: 'Availability', value: 'Year-round' },
    ],
    image: 'exterior',
    previousScene: 'booking',
    nextScene: 'lounge',
    actions: [
      { label: 'Explore the lounge', target: 'lounge' },
      { label: 'Enquire about a stay', enquire: true },
    ],
    tone: 'cool',
  },
  {
    id: 'lounge',
    label: 'The lounge',
    eyebrow: '02 / The lounge',
    title: 'WARM',
    accent: 'stillness',
    description:
      'Eleven metres of glass face the landscape beyond. A wood stove, deep sofas, and quiet natural materials make a warm place to slow down.',
    meta: [
      { label: 'Room', value: 'The lounge' },
      { label: 'Area', value: '46 m²' },
      { label: 'Glass', value: '11 metres' },
      { label: 'Fire', value: 'Wood-burning stove' },
      { label: 'View', value: 'Fjord and mountains' },
    ],
    image: 'lounge',
    previousScene: 'exterior',
    nextScene: 'kitchen',
    actions: [
      { label: 'Explore the kitchen', target: 'kitchen' },
      { label: 'View the bedrooms', target: 'bedrooms' },
    ],
    tone: 'warm',
  },
  {
    id: 'kitchen',
    label: 'The kitchen',
    eyebrow: '03 / The kitchen',
    title: 'SLOW',
    accent: 'days',
    description:
      'An architect’s kitchen in pale oak and black stone. The landscape sits in the window like a painting that never repeats itself.',
    meta: [
      { label: 'Room', value: 'The kitchen' },
      { label: 'Area', value: '34 m²' },
      { label: 'Seats', value: '8 at the island' },
      { label: 'Materials', value: 'Oak and black stone' },
    ],
    image: 'kitchen',
    previousScene: 'lounge',
    nextScene: 'bedrooms',
    actions: [
      { label: 'Return to the lounge', target: 'lounge' },
      { label: 'See the bedrooms', target: 'bedrooms' },
    ],
    tone: 'warm',
  },
  {
    id: 'bedrooms',
    label: 'The bedrooms',
    eyebrow: '04 / The bedrooms',
    title: 'DEEP',
    accent: 'rest',
    description:
      'Four quiet rooms with linen beds and long views. Wake to light moving slowly across the water, and fall asleep to the sound of it.',
    meta: [
      { label: 'Rooms', value: '4 bedrooms' },
      { label: 'Sleeps', value: '8 guests' },
      { label: 'Beds', value: '2 king, 2 twin' },
      { label: 'View', value: 'Fjord' },
    ],
    image: 'bedrooms',
    previousScene: 'kitchen',
    nextScene: 'sauna',
    actions: [
      { label: 'Back to the kitchen', target: 'kitchen' },
      { label: 'See the sauna', target: 'sauna' },
    ],
    tone: 'warm',
  },
  {
    id: 'sauna',
    label: 'The sauna',
    eyebrow: '05 / The sauna',
    title: 'WARM',
    accent: 'contrast',
    description:
      'Cedar, steam, and amber light. Then the cold blue of the fjord through a small window — the house at its most elemental.',
    meta: [
      { label: 'Room', value: 'The sauna' },
      { label: 'Area', value: '12 m²' },
      { label: 'Heat', value: 'Wood-fired' },
      { label: 'Ritual', value: 'Cold plunge' },
    ],
    image: 'sauna',
    previousScene: 'bedrooms',
    nextScene: 'booking',
    actions: [
      { label: 'Return to the house', target: 'exterior' },
      { label: 'Check availability', enquire: true },
    ],
    tone: 'warm',
  },
  {
    id: 'booking',
    label: 'Your stay',
    eyebrow: '06 / Your stay',
    title: 'YOURS',
    accent: 'for a while',
    description:
      'Make the house yours for a while. Choose your dates and we will come back to you personally within twenty-four hours.',
    meta: [
      { label: 'Sleeps', value: '8 guests' },
      { label: 'Minimum', value: '3 nights' },
      { label: 'From', value: '€480 / night' },
      { label: 'Reply', value: 'Within 24 hours' },
    ],
    image: 'booking',
    previousScene: 'sauna',
    nextScene: 'exterior',
    actions: [
      { label: 'Return to the house', target: 'exterior' },
      { label: 'Start an enquiry', enquire: true },
    ],
    tone: 'cool',
  },
]

export const sceneById = (id: string): Scene =>
  scenes.find((scene) => scene.id === id) ?? scenes[0]

export const sceneIndex = (id: string): number =>
  Math.max(0, scenes.findIndex((scene) => scene.id === id))
