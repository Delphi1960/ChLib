import React, { ReactNode } from 'react';

/**
 * Пропсы корневого контейнера Tabs.
 */
export interface TabsProps {
    /** Дочерние компоненты (`Tabs.Tab` и `Tabs.TabView`). */
    children?: ReactNode;
}

/**
 * Корневая обёртка-пространство имён для `Tabs.Tab` и `Tabs.TabView`.
 */
export default function Tabs({ children }: TabsProps) {
    return <>{children}</>;
}
