import React from 'react';
import { ParamListBase, StackNavigationProps } from './types';
/**
 * Типизированный стековый навигатор (`StackNavigation`) на чистых примитивах React Native
 * без сторонних зависимостей.
 *
 * Поддерживает `RootStackParamList`, хуки `useNavigation()` / `useRoute()`,
 * сохранение состояния предыдущих экранов, анимации (`'slide'`, `'modal'`, `'fade'`, `'none'`),
 * встроенную шапку с темой, вложенные стеки и системную кнопку «Назад» на Android.
 */
declare function StackNavigation<ParamList extends ParamListBase = ParamListBase>({ screens, initialRouteName, initialParams, screenOptions, handleHardwareBack, popToTopOnTabPress, onRouteChange, style, testID, }: StackNavigationProps<ParamList>): React.JSX.Element;
export default StackNavigation;
