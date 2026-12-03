import React, { useState } from 'react';
import { Slider } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import scullThumb from '../assets/scull.png';

function BasicSliderContent() {
  const [val, setVal] = useState(40);

  return (
    <Slider
      min={0}
      max={100}
      step={1}
      value={val}
      onChange={setVal}
      showCurrentValue
      formatValue={(v) => `${Math.round(v)}%`}
    />
  );
}

export function BasicSliderExample() {
  return (
    <LivePreview>
      <BasicSliderContent />
    </LivePreview>
  );
}

function ScaleSliderContent() {
  const [val, setVal] = useState(50);

  return (
    <Slider
      min={0}
      max={100}
      step={10}
      value={val}
      onChange={setVal}
      showScale
      tickCount={5}
      showCurrentValue
      activeColor="#10b981"
      thumbColor="#059669"
      formatScale={(v) => `${v}`}
      formatValue={(v) => `Громкость: ${v}`}
    />
  );
}

export function ScaleSliderExample() {
  return (
    <LivePreview minHeight={120}>
      <ScaleSliderContent />
    </LivePreview>
  );
}

function CustomThumbSliderContent() {
  const [val, setVal] = useState(65);

  return (
    <Slider
      min={0}
      max={100}
      value={val}
      onChange={setVal}
      trackHeight={16}
      fillHeight={10}
      activeColor="#dc2626"
      inactiveColor="#334155"
      thumbImage={{ uri: scullThumb }}
      thumbSize={34}
      showCurrentValue
      formatValue={(v) => `Сложность: ${Math.round(v)}%`}
    />
  );
}

export function CustomThumbSliderExample() {
  return (
    <LivePreview minHeight={116}>
      <CustomThumbSliderContent />
    </LivePreview>
  );
}
