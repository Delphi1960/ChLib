import RadioButtonBase from './RadioButton';
import RadioButtonGroup, { useRadioButtonGroup } from './RadioButtonGroup';
/**
 * Составной компонент RadioButton:
 * - `<RadioButton value="..." label="..." />` — отдельная радиокнопка
 * - `<RadioButton.Group value={...} onValueChange={...}>` — группа радиокнопок
 */
declare const RadioButton: typeof RadioButtonBase & {
    Group: typeof RadioButtonGroup;
};
export { useRadioButtonGroup };
export type { RadioButtonProps } from './RadioButton';
export type { RadioButtonGroupProps, RadioButtonValue, RadioButtonContextType, } from './RadioButtonGroup';
export default RadioButton;
