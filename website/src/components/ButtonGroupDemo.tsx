import React, { useState } from 'react';
import { Text, View, type TextStyle } from 'react-native';
import { ButtonGroup, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function SingleSelectContent() {
  const { theme } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [titleStyle, setTitleStyle] = useState<TextStyle>({
    fontStyle: 'italic',
    fontWeight: '400',
    textDecorationLine: 'none',
  });

  return (
    <View style={{ alignItems: 'center' }}>
      <ButtonGroup
        mode="outlined"
        buttonStyle={{ borderRadius: 0 }}
        selectedIndex={selectedIndex}
        onPress={(index) => setSelectedIndex(index)}
        selectedButtonProps={{
          mode: 'standart',
          iconColor: theme.colors.background,
        }}
        buttons={[
          {
            iconName: 'format-italic',
            onPress: () =>
              setTitleStyle({
                fontStyle: 'italic',
                fontWeight: '400',
                textDecorationLine: 'none',
              }),
          },
          {
            iconName: 'format-bold',
            onPress: () =>
              setTitleStyle({
                fontStyle: 'normal',
                fontWeight: 'bold',
                textDecorationLine: 'none',
              }),
          },
          {
            iconName: 'format-underline',
            onPress: () =>
              setTitleStyle({
                fontStyle: 'normal',
                fontWeight: '400',
                textDecorationLine: 'underline',
              }),
          },
        ]}
      />
      <Text style={[{ marginTop: 20, fontSize: 22, color: theme.colors.text }, titleStyle]}>
        Кнопки меняют стиль текста
      </Text>
    </View>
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
  const { theme } = useTheme();
  const [selected, setSelected] = useState<number[]>([0, 2]);

  const textStyle: TextStyle = {
    fontWeight: selected.includes(0) ? 'bold' : '400',
    fontStyle: selected.includes(1) ? 'italic' : 'normal',
    textDecorationLine: selected.includes(2) ? 'underline' : 'none',
  };

  return (
    <View style={{ alignItems: 'center' }}>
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
      <Text style={[{ marginTop: 20, fontSize: 22, color: theme.colors.text }, textStyle]}>
        Можно комбинировать стили
      </Text>
    </View>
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
