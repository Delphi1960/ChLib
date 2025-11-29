import React, { ReactElement } from 'react';
import TabViewItem from './TabViewItem';
export interface TabViewProps {
    /** Индекс активного таба */
    value: number;
    /** Вложенные элементы TabView.Item */
    children: ReactElement[] | ReactElement;
}
declare function TabView({ value, children }: TabViewProps): React.JSX.Element;
declare namespace TabView {
    var Item: typeof TabViewItem;
}
export default TabView;
