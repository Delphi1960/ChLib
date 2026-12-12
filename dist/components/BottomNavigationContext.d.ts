export interface BottomNavigationContextValue {
    /** Ключ текущей активной вкладки. */
    activeKey: string;
    /** Программный переход на другую вкладку по её ключу. */
    jumpTo: (key: string) => void;
    /** Проверяет, зарегистрирована ли вкладка с указанным ключом. */
    hasTab: (key: string) => boolean;
}
export interface BottomNavigationSceneContextValue {
    /** Ключ текущей вкладки. */
    tabKey: string;
    /** Активна ли текущая вкладка. */
    isActive: boolean;
    /** Счётчик нажатий пользователя на текущую вкладку в нижней панели. */
    tabPressCount: number;
}
export declare const BottomNavigationContext: import("react").Context<BottomNavigationContextValue>;
export declare const BottomNavigationSceneContext: import("react").Context<BottomNavigationSceneContextValue>;
/**
 * Хук для доступа к управлению вкладками `BottomNavigation` из любого дочернего компонента.
 */
export declare function useTabNavigation(): BottomNavigationContextValue;
