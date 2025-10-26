declare module "react-native-mmkv" {
  export class MMKV {
    constructor(options?: { id?: string; path?: string; encryptionKey?: string });
    getString(key: string): string | undefined;
    set(key: string, value: string): void;
    getBoolean(key: string): boolean | undefined;
    set(key: string, value: boolean): void;
    getNumber(key: string): number | undefined;
    set(key: string, value: number): void;
    delete(key: string): void;
    clearAll(): void;
  }
}
