import ListRoot from './List';
import ListAccordion from './ListAccordion';
import ListItem from './ListItem';
const List = Object.assign(ListRoot, {
    Accordion: ListAccordion,
    Item: ListItem,
});
export default List;
