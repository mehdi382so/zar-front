import type { NavItem } from "~/types/nav";

export const useNavItems = (): NavItem[] => [
  { title: 'nav.home', to: '' },
  { title: 'nav.governance', to: '' },
  {
    title: 'nav.about',
    to: '',
    children: [
      { title: 'nav.about', to: '' },
      { title: 'nav.mission', to: '' },
      { title: 'nav.vision', to: '' },
      { title: 'nav.values', to: '' },
      { title: 'nav.policy', to: '' },
      { title: 'nav.management', to: '' },
      { title: 'nav.news', to: '' },
    ],
  },
  {
    title: 'nav.products',
    to: '',
    children: [
      { title: 'nav.featuredProducts', to: '' },
      { title: 'nav.tehranProducts', to: '' },
      { title: 'nav.golpayeganProducts', to: '' },
      { title: 'nav.sistanProducts', to: '' },
    ],
  },
  {
    title: 'nav.technology',
    to: '',
    children: [
      { title: 'nav.rd', to: '' },
      { title: 'nav.machinery', to: '' },
    ],
  },
  {
    title: 'nav.quality',
    to: '',
    children: [
      { title: 'nav.lab', to: '' },
      { title: 'nav.qualitySystems', to: '' },
      { title: 'nav.quality', to: '' },
      { title: 'nav.certificates', to: '' },
    ],
  },
  {
    title: 'nav.training',
    to: '',
    children: [
      { title: 'nav.articles', to: '' },
      { title: 'nav.internship', to: '' },
    ],
  },
  { title: 'nav.agency', to: '' },
  { title: 'nav.contact', to: '' },
  { title: 'nav.voice', to: '' },
  {
    title: 'nav.responsibility',
    to: '',
    children: [
      { title: 'nav.csr', to: '' },
    ],
  },
]
