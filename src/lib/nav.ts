import type { ParseKeys } from 'i18next';

export type NavSection = {
  href: string;
  title: ParseKeys;
  pages: { href: string; title: ParseKeys; text: ParseKeys }[];
};

/** The sections of the header's menu and their pages. Leave it empty and there is no menu. */
export const NAV: NavSection[] = [
  {
    href: '#',
    title: 'nav.section',
    pages: [
      { href: '#', title: 'nav.first', text: 'nav.firstText' },
      { href: '#', title: 'nav.second', text: 'nav.secondText' },
    ],
  },
];
