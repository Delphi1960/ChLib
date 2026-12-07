import BottomMenuBase from './BottomMenu';
import BottomMenuItem from './BottomMenuItem';

/**
 * Составной компонент выдвижного нижнего меню (Bottom Sheet / Action Sheet):
 * - `<BottomMenu />` — модальная шторка с анимацией выезда и закрытием свайпом вниз
 * - `<BottomMenu.Item />` — пункт меню с иконкой, описанием, `selected` и `destructive`
 */
const BottomMenu = Object.assign(BottomMenuBase, {
  Item: BottomMenuItem,
});

export type { BottomMenuProps, BottomMenuItemConfig } from './BottomMenu';
export type { BottomMenuItemProps } from './BottomMenuItem';

export default BottomMenu;
