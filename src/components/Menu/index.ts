import MenuBase from './Menu';
import MenuItem from './MenuItem';
import MenuGroup from './MenuGroup';

/**
 * Составной компонент выпадающего меню:
 * - `<Menu />` — выпадающее окно с автоматическим позиционированием вверх/вниз от якоря
 * - `<Menu.Group />` — группа пунктов с заголовком, скруглённой рамкой и разделителями
 * - `<Menu.Item />` — пункт меню с поддержкой иконок, `left`/`right`, `selected` и `destructive`
 */
const Menu = Object.assign(MenuBase, {
  Item: MenuItem,
  Group: MenuGroup,
});

export type { MenuProps, MenuAnchorPoint } from './Menu';
export type { MenuItemProps } from './MenuItem';
export type { MenuGroupProps } from './MenuGroup';

export default Menu;
