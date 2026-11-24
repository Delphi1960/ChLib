import ListRoot from './List';
import ListAccordion from './ListAccordion';
import ListItem from './ListItem';
declare const List: typeof ListRoot & {
    Accordion: typeof ListAccordion;
    Item: typeof ListItem;
};
export type { ListProps } from './List';
export type { ListAccordionProps } from './ListAccordion';
export type { ListItemProps } from './ListItem';
export default List;
