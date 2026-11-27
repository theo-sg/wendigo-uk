export const NAV_ITEMS = [
  { id: 'live', label: 'live', href: '/#live' },
  { id: 'merch', label: 'merch', href: '/#merch' },
  { id: 'music', label: 'music', href: '/#music' },  
  { id: 'news', label: 'news', href: '/#news' },
  { id: 'press-kit', label: 'press', href: '/press' },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
