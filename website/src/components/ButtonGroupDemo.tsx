import React, { useState } from 'react';
import { ButtonGroup } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function SingleSelectContent() {
  const [selected, setSelected] = useState(0);

  return (
    <ButtonGroup
      buttons={[{ title: 'День' }, { title: 'Неделя' }, { title: 'Месяц' }]}
      selectedIndex={selected}
      onPress={(index) => setSelected(index)}
      mode="outlined"
      selectedButtonProps={{ mode: 'standart' }}
      gap={8}
    />
  );
}

export function SingleSelectButtonGroupExample() {
  return (
    <LivePreview>
      <SingleSelectContent />
    </LivePreview>
  );
}

function MultiSelectContent() {
  const [selected, setSelected] = useState<number[]>([0, 2]);

  return (
    <ButtonGroup
      buttons={[
        { title: 'Жирный', iconName: 'format-bold' },
        { title: 'Курсив', iconName: 'format-italic' },
        { title: 'Подчёркнутый', iconName: 'format-underline' },
      ]}
      multiSelect
      selectedIndexes={selected}
      onSelectIndexes={setSelected}
      mode="outlined"
      selectedButtonProps={{ mode: 'standart' }}
      gap={8}
    />
  );
}

export function MultiSelectButtonGroupExample() {
  return (
    <LivePreview>
      <MultiSelectContent />
    </LivePreview>
  );
}

function VerticalContent() {
  const [selected, setSelected] = useState(0);

  return (
    <ButtonGroup
      orientation="col"
      buttons={[
        { title: 'Светлая тема', iconName: 'white-balance-sunny' },
        { title: 'Тёмная тема', iconName: 'weather-night' },
        { title: 'Системная (недоступно)', iconName: 'theme-light-dark' },
      ]}
      selectedIndex={selected}
      disabledIndexes={[2]}
      onPress={(index) => setSelected(index)}
      mode="outlined"
      selectedButtonProps={{ mode: 'standart' }}
      gap={8}
    />
  );
}

export function VerticalButtonGroupExample() {
  return (
    <LivePreview minHeight={170}>
      <VerticalContent />
    </LivePreview>
  );
}
