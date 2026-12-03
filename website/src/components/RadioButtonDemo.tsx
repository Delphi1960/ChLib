import React, { useState } from 'react';
import { RadioButton, type RadioButtonValue } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function VerticalRadioContent() {
  const [plan, setPlan] = useState<RadioButtonValue>('pro');

  return (
    <RadioButton.Group value={plan} onValueChange={setPlan} gap={10}>
      <RadioButton value="free" label="Бесплатный тариф" />
      <RadioButton value="pro" label="Профессиональный" />
      <RadioButton value="team" label="Командный" />
      <RadioButton value="enterprise" label="Корпоративный (недоступно)" disabled />
    </RadioButton.Group>
  );
}

export function VerticalRadioExample() {
  return (
    <LivePreview>
      <VerticalRadioContent />
    </LivePreview>
  );
}

function HorizontalRadioContent() {
  const [size, setSize] = useState<RadioButtonValue>('m');

  return (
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
  );
}

export function HorizontalRadioExample() {
  return (
    <LivePreview>
      <HorizontalRadioContent />
    </LivePreview>
  );
}
