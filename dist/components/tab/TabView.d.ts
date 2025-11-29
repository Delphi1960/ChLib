import { ReactElement } from 'react';
import TabViewItem from './TabViewItem';
export interface TabViewProps {
    /** Индекс активного таба */
    value: number;
    /** Вложенные элементы TabView.Item */
    children: ReactElement[] | ReactElement;
}
declare function TabView({ value, children }: TabViewProps): import("react/jsx-runtime").JSX.Element;
declare namespace TabView {
    var Item: typeof TabViewItem;
}
export default TabView;
