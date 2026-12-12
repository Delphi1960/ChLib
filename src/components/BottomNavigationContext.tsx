import { createContext, useContext } from 'react';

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

export const BottomNavigationContext =
  createContext<BottomNavigationContextValue | null>(null);

export const BottomNavigationSceneContext =
  createContext<BottomNavigationSceneContextValue | null>(null);

/**
 * Хук для доступа к управлению вкладками `BottomNavigation` из любого дочернего компонента.
 */
export function useTabNavigation(): BottomNavigationContextValue {
  const ctx = useContext(BottomNavigationContext);
  if (!ctx) {
    throw new Error(
      'useTabNavigation() must be used inside a <BottomNavigation> component.',
    );
  }
  return ctx;
}
