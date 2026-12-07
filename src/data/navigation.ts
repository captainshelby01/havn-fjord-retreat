export type NavigationItem = {
  label: string
  href: string
}

export const enquiryHref =
  'mailto:stay@havn-retreat.no?subject=Stay%20enquiry'

export const primaryNavigation: NavigationItem[] = [
  { label: 'The House', href: '#the-house' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'The Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Reviews', href: '#reviews' },
]
