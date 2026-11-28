import type { Langs } from '@interfaces/lang';
import type { Icons } from '@interfaces/icons';

export type MenuID =
  | 'home'
  | 'suites'
  | 'suites-standard'
  | 'suites-superior'
  | 'suites-deluxe'
  | 'suites-elite'
  | 'amenities'
  | 'amenities-gym'
  | 'amenities-coworking'
  | 'amenities-wellness-zone'
  | 'amenities-gastropub'
  | 'amenities-spa-zone'
  | 'blog'
  | 'contact';

export interface SubmenuItem {
  LABEL: Record<Langs, string>;
  DESCRIPTION: Record<Langs, string>;
  HREF: Record<Langs, string>;
  target: '_self' | '_blank' | string;
  icon?: Icons | string;
  id: MenuID;
}

export interface MenuItem {
  LABEL: Record<Langs, string>;
  DESCRIPTION: Record<Langs, string>;
  HREF: Record<Langs, string>;
  target: '_self' | '_blank' | string;
  id: MenuID;
  submenus?: Array<SubmenuItem>;
}
