import ListRoot from './List';
import ListAccordion from './ListAccordion';
import ListItem from './ListItem';

/**
 * Составной компонент списка:
 * - `<List>` — контейнер-карточка списка
 * - `<List.Item>` — строка списка
 * - `<List.Accordion>` — раскрывающаяся секция списка
 */
const List = Object.assign(ListRoot, {
  Accordion: ListAccordion,
  Item: ListItem,
});

export type { ListProps } from './List';
export type {
  ListAccordionProps,
  ListAccordionRenderProp,
} from './ListAccordion';
export type { ListItemProps } from './ListItem';

export default List;
