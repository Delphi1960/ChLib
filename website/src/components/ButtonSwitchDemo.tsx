import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ButtonSwitch } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicButtonSwitchExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <ButtonSwitch
          nameIconOn="bell-ring"
          nameIconOff="bell-off"
          textIconOn="Вкл"
          textIconOff="Выкл"
          defaultPressed
        />
        <ButtonSwitch
          nameIconOn="wifi"
          nameIconOff="wifi-off"
          colorIconOn="#10b981"
          colorIconOff="#94a3b8"
          textIconOn="Wi-Fi"
          textIconOff="Офлайн"
        />
        <ButtonSwitch
          nameIconOn="heart"
          nameIconOff="heart-outline"
          colorIconOn="#e11d48"
          textIconOn="Нравится"
          textIconOff="Лайк"
        />
      </View>
    </LivePreview>
  );
}

function ControlledContent() {
  const [muted, setMuted] = useState(false);

  return (
    <View style={styles.row}>
      <ButtonSwitch
        pressed={muted}
        onPress={setMuted}
        nameIconOn="volume-off"
        nameIconOff="volume-high"
        colorIconOn="#ef4444"
        colorIconOff="#3b82f6"
        textIconOn="Без звука"
        textIconOff="Звук вкл"
        sizeIcon={44}
      />
      <ButtonSwitch
        nameIconOn="lock"
        nameIconOff="lock-open"
        textIconOff="Отключён"
        disabled
      />
    </View>
  );
}

export function ControlledButtonSwitchExample() {
  return (
    <LivePreview>
      <ControlledContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 24,
    width: '100%',
  },
});
