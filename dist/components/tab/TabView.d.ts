import { ReactElement } from "react";
import TabViewItem from "./TabViewItem";
export interface TabViewProps {
    /** Индекс активного таба */
    value: number;
    /** Функция обратного вызова при свайпе (ЭТОЙ ЧАСТИ СКОРЕЕ ВСЕГО НЕ ХВАТАЕТ) */
    onChange?: (index: number) => void;
    /** Вложенные элементы TabView.Item */
    children: ReactElement[] | ReactElement;
}
declare function TabView({ value, onChange, children }: TabViewProps): import("react/jsx-runtime").JSX.Element;
declare namespace TabView {
    var Item: typeof TabViewItem;
}
export default TabView;
