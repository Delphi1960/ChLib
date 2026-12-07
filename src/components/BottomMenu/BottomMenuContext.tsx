import { createContext, useContext } from 'react';

interface BottomMenuContextValue {
  onClose?: () => void;
}

export const BottomMenuContext = createContext<BottomMenuContextValue>({});

export function useBottomMenuContext() {
  return useContext(BottomMenuContext);
}
