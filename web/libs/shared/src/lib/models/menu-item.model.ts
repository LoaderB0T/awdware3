import type { JigIcon } from '@awdlab/jig/icon';

export type MenuIcon = NonNullable<ReturnType<JigIcon['icon']>>;

export interface MenuItem {
  id: string;
  title: string;
  icon: MenuIcon;
  iconActive?: MenuIcon;
  action: (element: HTMLElement | null) => void;
  order: number;
}
