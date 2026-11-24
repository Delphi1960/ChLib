import ListRoot from './List';
import ListAccordion from './ListAccordion';
import ListItem from './ListItem';

const List = Object.assign(ListRoot, {
    Accordion: ListAccordion,
    Item: ListItem,
});

export type { ListProps } from './List';
export type { ListAccordionProps } from './ListAccordion';
export type { ListItemProps } from './ListItem';

export default List;