import CardBase from './Card';
import CardHeader from './CardHeader';
import CardCover from './CardCover';
import CardContent from './CardContent';
import CardActions from './CardActions';

/**
 * Составной компонент карточки:
 * - `<Card />` — контейнер (`elevated`, `outlined`, `filled`, интерактивный при `onPress`)
 * - `<Card.Header />` — шапка с заголовком, подзаголовком, иконкой и слотами `left`/`right`
 * - `<Card.Cover />` — изображение-обложка с опциональным `overlay`
 * - `<Card.Content />` — основное содержимое с отступами
 * - `<Card.Actions />` — панель кнопок действий с выравниванием и опциональным разделителем
 */
const Card = Object.assign(CardBase, {
  Header: CardHeader,
  Cover: CardCover,
  Content: CardContent,
  Actions: CardActions,
});

export type { CardProps, CardVariant } from './Card';
export type { CardHeaderProps } from './CardHeader';
export type { CardCoverProps } from './CardCover';
export type { CardContentProps } from './CardContent';
export type { CardActionsProps, CardActionsAlign } from './CardActions';

export default Card;
