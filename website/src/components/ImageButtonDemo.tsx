import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ImageButton, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import moonPhoto from '../assets/moon_photo.png';
import moonMap from '../assets/moon_map.png';
import scullThumb from '../assets/scull.png';

export function ToggleImageButtonExample() {
  const [active, setActive] = useState(true);

  return (
    <LivePreview
      title="Переключатель с двумя картинками и подписями"
      description="Нажмите на кнопку — меняются изображение (image / inactiveImage) и подпись (label / inactiveLabel)."
    >
      <View style={styles.row}>
        <ImageButton
          image={{ uri: moonPhoto }}
          inactiveImage={{ uri: moonMap }}
          active={active}
          size={64}
          imageStyle={styles.roundedImage}
          label="Фото Луны"
          inactiveLabel="Карта Луны"
          onPress={() => setActive((v) => !v)}
        />
      </View>
    </LivePreview>
  );
}

export function BorderedImageButtonExample() {
  const { theme } = useTheme();
  const [active, setActive] = useState(false);

  return (
    <LivePreview
      title="Рамка, фон, скругление и disabled"
      description="Настройка рамки (showBorder, borderColor, borderRadius), фона и отключённого состояния."
    >
      <View style={styles.row}>
        <ImageButton
          image={{ uri: scullThumb }}
          size={48}
          showBorder
          borderColor={active ? theme.colors.primary : theme.colors.divider}
          borderWidth={2}
          borderRadius={14}
          backgroundColor={
            active ? theme.colors.bottomBar.indicatorBackground : 'transparent'
          }
          padding={8}
          active={active}
          label="Активна"
          inactiveLabel="Выкл"
          onPress={() => setActive((v) => !v)}
        />

        <ImageButton
          image={{ uri: scullThumb }}
          size={48}
          showBorder
          borderRadius={28}
          padding={8}
          label="Круглая"
          onPress={() => {}}
        />

        <ImageButton
          image={{ uri: scullThumb }}
          size={48}
          disabled
          label="Отключена"
          onPress={() => {}}
        />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    padding: 12,
    gap: 12,
  },
  roundedImage: {
    borderRadius: 12,
  },
});
