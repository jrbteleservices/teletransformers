export type SiteConfig = {
  title: string;
  shortName: string;
  description: string;
  url: string;
  twitter?: string;
};

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};
