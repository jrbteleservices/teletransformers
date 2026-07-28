export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Demo', href: '/demo' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];
