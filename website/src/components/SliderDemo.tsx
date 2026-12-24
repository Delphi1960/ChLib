import React, { useState } from 'react';
import { Slider } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import scullThumb from '../assets/scull.png';
import gothikSlider from '../assets/gothikSlider.png';
import { StyleSheet, View } from 'react-native';

export function BasicSliderExample() {
  const [val, setVal] = useState(40);

  return (
    <LivePreview
      title="1. Базовый слайдер"
      description="Простой ползунок со стандартными цветами от 0 до 100."
    >
      <View style={styles.sliderContainer}>
        <Slider
          min={0}
          max={100}
          step={1}
          value={val}
          onChange={setVal}
          showCurrentValue
          formatValue={(v) => `${Math.round(v)}%`}
        />

        <Slider
          min={0}
          max={100}
          value={30}
          disabled={true}
          activeColor="#9E9E9E"
          thumbColor="#757575"
        />
      </View>
    </LivePreview>
  );
}

export function GradientScaleSliderExample() {
  const [val, setVal] = useState(86);

  return (
    <LivePreview
      minHeight={130}
      title="Градиент, шкала с мелкими делениями и tooltip"
      description="Крупные и мелкие риски под треком, градиентная заливка (fillGradient), точка в ползунке (thumbDotColor) и всплывающий пузырь значения."
    >
      <View style={styles.sliderContainer}>
        <Slider
          min={0}
          max={100}
          step={1}
          value={val}
          onChange={setVal}
          trackHeight={12}
          thumbSize={26}
          thumbColor="#FFFFFF"
          thumbDotColor="#E07A5F"
          fillGradient={['#4FB3D9', '#8A9A9B', '#E07A5F']}
          showValueTooltip="always"
          formatValue={(v) => `${Math.round(v)} %`}
          showScale
          tickCount={5}
          minorTicks={4}
        />
      </View>
    </LivePreview>
  );
}

export function ScaleSliderExample() {
  const [val, setVal] = useState(50);

  return (
    <LivePreview minHeight={120}
      title="2. Слайдер с шагом и шкалой"
      description="Значение меняется с шагом 1. Добавлена визуальная шкала (scale)."
    >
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
        style={styles.sliderContainer}
      />
    </LivePreview>
  );
}

export function CustomThumbSliderExample() {
  const [val, setVal] = useState(65);

  return (
    <LivePreview minHeight={116}
      title="4. Image Slider"
      description="Использование `trackImage`"
    >
      <Slider
        min={0}
        max={100}
        value={val}
        onChange={setVal}
        trackImage={{ uri: gothikSlider }}
        trackHeight={100}
        fillHeight="50%"
        activeColor="#dc2626"
        inactiveColor="transparent"
        thumbImage={{ uri: scullThumb }}
        thumbSize={50}
        showCurrentValue
        formatValue={(v) => `Сложность: ${Math.round(v)}%`}
        trackPaddingLeft="13%"
        trackPaddingRight="13%"
        fillStyle={{ borderRadius: 0 }}
        style={styles.sliderContainer}
      />
    </LivePreview>
  );
}


export function FractionalStepSliderExample() {
  const [decimalValue, setDecimalValue] = useState(0.5);

  return (
    <LivePreview minHeight={116}
      title="5. Дробный шаг (step={0.1})"
      description="Точное округление без артефактов плавающей точки (0.1, 0.2, 0.3...)."
    >
      <Slider
        min={0}
        max={1}
        step={0.1}
        value={decimalValue}
        onChange={setDecimalValue}
        showCurrentValue
        formatValue={val => `Прозрачность: ${val}`}
        style={styles.sliderContainer}
      />
    </LivePreview>
  );
}


const styles = StyleSheet.create({
  sliderContainer: {
    width: '100%',
  },
});
