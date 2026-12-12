/**
 * Составной компонент карточки:
 * - `<Card />` — контейнер (`elevated`, `outlined`, `filled`, интерактивный при `onPress`)
 * - `<Card.Header />` — шапка с заголовком, подзаголовком, иконкой и слотами `left`/`right`
 * - `<Card.Cover />` — изображение-обложка с опциональным `overlay`
 * - `<Card.Content />` — основное содержимое с отступами
 * - `<Card.Actions />` — панель кнопок действий с выравниванием и опциональным разделителем
 */
declare const Card: import("react").NamedExoticComponent<import("./Card").CardProps> & {
    readonly type: ({ variant, radius, padding, title, subtitle, onPress, onLongPress, disabled, backgroundColor, borderColor, elevation, style, children, accessibilityLabel, testID, }: import("./Card").CardProps) => import("react").JSX.Element;
} & {
    Header: import("react").MemoExoticComponent<({ title, subtitle, left, right, iconName, iconFamily, iconSize, iconColor, divider, style, titleStyle, subtitleStyle, }: import("./CardHeader").CardHeaderProps) => import("react").JSX.Element>;
    Cover: import("react").MemoExoticComponent<({ source, height, resizeMode, overlay, style, imageStyle, }: import("./CardCover").CardCoverProps) => import("react").JSX.Element>;
    Content: import("react").MemoExoticComponent<({ children, gap, style }: import("./CardContent").CardContentProps) => import("react").JSX.Element>;
    Actions: import("react").MemoExoticComponent<({ children, align, gap, divider, style, }: import("./CardActions").CardActionsProps) => import("react").JSX.Element>;
};
export type { CardProps, CardVariant } from './Card';
export type { CardHeaderProps } from './CardHeader';
export type { CardCoverProps } from './CardCover';
export type { CardContentProps } from './CardContent';
export type { CardActionsProps, CardActionsAlign } from './CardActions';
export default Card;
