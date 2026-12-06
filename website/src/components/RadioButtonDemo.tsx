import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { RadioButton, useTheme, type RadioButtonValue } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function VerticalRadioExample() {
  const [plan, setPlan] = useState<RadioButtonValue>('pro');

  return (
    <LivePreview>
      <RadioButton.Group value={plan} onValueChange={setPlan} gap={10}>
        <RadioButton value="free" label="Бесплатный тариф" />
        <RadioButton value="pro" label="Профессиональный" />
        <RadioButton value="team" label="Командный" />
        <RadioButton value="enterprise" label="Корпоративный (недоступно)" disabled />
      </RadioButton.Group>
    </LivePreview>
  );
}

export function HorizontalRadioExample() {
  const { theme } = useTheme();
  const [size, setSize] = useState<RadioButtonValue>('m');

  return (
    <LivePreview>
      <View style={{ alignItems: 'center', gap: 10 }}>
        <RadioButton.Group
          value={size}
          onValueChange={setSize}
          direction="horizontal"
          gap={20}
          color="#e11d48"
          size={24}
        >
          <RadioButton value="s" label="S" />
          <RadioButton value="m" label="M" />
          <RadioButton value="l" label="L" />
          <RadioButton value="xl" label="XL" />
        </RadioButton.Group>
        <Text style={{ color: theme.colors.text }}>{`Выбран элемент ${size}`}</Text>
      </View>
    </LivePreview>
  );
}
