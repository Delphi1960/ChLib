interface BottomMenuContextValue {
    onClose?: () => void;
}
export declare const BottomMenuContext: import("react").Context<BottomMenuContextValue>;
export declare function useBottomMenuContext(): BottomMenuContextValue;
export {};
