import type { NavItem } from "~/types/nav";

export const useNavItems = (): NavItem[] => [
  { title: 'nav.home', to: '/a' },
  { title: 'nav.governance', to: '/b' },
  {
    title: 'nav.about',
    to: '/c',
    children: [
      { title: 'nav.about', to: '/d' },
      { title: 'nav.mission', to: '/e' },
      { title: 'nav.vision', to: '/f' },
      { title: 'nav.values', to: '/g' },
      { title: 'nav.policy', to: '/h' },
      { title: 'nav.management', to: '/i' },
      { title: 'nav.news', to: '/j' },
    ],
  },
  {
    title: 'nav.products',
    to: '/k',
    children: [
      { title: 'nav.featuredProducts', to: '/l' },
      { title: 'nav.tehranProducts', to: '/m' },
      { title: 'nav.golpayeganProducts', to: '/n' },
      { title: 'nav.sistanProducts', to: '/o' },
    ],
  },
  {
    title: 'nav.technology',
    to: '/p',
    children: [
      { title: 'nav.rd', to: '/q' },
      { title: 'nav.machinery', to: '/r' },
    ],
  },
  {
    title: 'nav.quality',
    to: '/s',
    children: [
      { title: 'nav.lab', to: '/t' },
      { title: 'nav.qualitySystems', to: '/u' },
      { title: 'nav.quality', to: '/v' },
      { title: 'nav.certificates', to: '/w' },
    ],
  },
  {
    title: 'nav.training',
    to: '/x',
    children: [
      { title: 'nav.articles', to: '/y' },
      { title: 'nav.internship', to: '/z' },
    ],
  },
  { title: 'nav.agency', to: '/aa' },
  { title: 'nav.contact', to: '/bb' },
  { title: 'nav.voice', to: '/cc' },
  {
    title: 'nav.responsibility',
    to: '/dd',
    children: [
      { title: 'nav.csr', to: '/ee' },
    ],
  },
]
