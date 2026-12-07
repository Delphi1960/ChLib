import { createContext, useContext } from 'react';
export const BottomMenuContext = createContext({});
export function useBottomMenuContext() {
    return useContext(BottomMenuContext);
}
