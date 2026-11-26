import RadioButtonBase from './RadioButton';
import RadioButtonGroup, { useRadioButtonGroup } from './RadioButtonGroup';

/**
 * Составной компонент RadioButton:
 * - `<RadioButton value="..." label="..." />` — отдельная радиокнопка
 * - `<RadioButton.Group value={...} onValueChange={...}>` — группа радиокнопок
 */
const RadioButton = Object.assign(RadioButtonBase, {
  Group: RadioButtonGroup,
});

export { useRadioButtonGroup };
export type { RadioButtonProps } from './RadioButton';
export type {
  RadioButtonGroupProps,
  RadioButtonValue,
  RadioButtonContextType,
} from './RadioButtonGroup';

export default RadioButton;
