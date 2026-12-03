import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { ButtonSwitch, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicButtonSwitchExample() {
  return (
    <LivePreview
      title="1. Базовый переключатель (Неконтролируемый)"
      description="Внутреннее состояние управляется самим компонентом. Меняется иконка и цвет."
    >
      <View style={styles.row}>
        <ButtonSwitch
          nameIconOff="star-outline"
          nameIconOn="star"
          colorIconOn="#FFD700"
          sizeIcon={40}
          onPress={() => console.log('Basic pressed')}
        />

        <ButtonSwitch
          nameIconOff="heart-outline"
          nameIconOn="heart"
          colorIconOn="#FF3B30"
          sizeIcon={40}
          onPress={() => console.log('Heart pressed')}
        />
      </View>
    </LivePreview>
  );
}

export function BasicButtonSwitchTextExample() {
  return (
    <LivePreview
      title="2. Переключатель с текстом"
      description="Показывает текст под иконкой, который тоже может меняться."

    >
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
function ButtonSwitchControlContent() {
  const { theme } = useTheme();
  const [controlledState, setControlledState] = useState(false);

  return (
    <View style={{ alignItems: 'center', width: '100%' }}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.divider,
          },
        ]}
      >
        <ButtonSwitch
          pressed={controlledState}
          nameIconOff="lightbulb-outline"
          nameIconOn="lightbulb-on"
          colorIconOn="#FFCC00"
          textIconOff="Свет выключен"
          textIconOn="Свет включен"
          textOffStyle={styles.bulbTextOff}
          textOnStyle={styles.bulbTextOn}
          sizeIcon={50}
          onPress={() => setControlledState((prev) => !prev)}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.externalButton,
          { backgroundColor: theme.colors.primary },
        ]}
        onPress={() => setControlledState((prev) => !prev)}
      >
        <Text style={styles.externalButtonText}>
          Внешний переключатель: {controlledState ? 'Вкл' : 'Выкл'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export function ButtonSwitchControlExample() {
  return (
    <LivePreview
      title="3. Контролируемый режим"
      description="Состояние pressed передается снаружи. Нажмите на переключатель или на кнопку ниже, чтобы изменить состояние обоих."
    >
      <ButtonSwitchControlContent />
    </LivePreview>
  );
}

function ControlledContent() {
  const { theme } = useTheme();
  const [isDisabled, setIsDisabled] = useState(true);

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[
          styles.externalButton,
          { backgroundColor: theme.colors.primary },
        ]}
        onPress={() => setIsDisabled((prev) => !prev)}
      >
        <Text style={styles.externalButtonText}>
          {isDisabled ? 'Разблокировать' : 'Заблокировать'}
        </Text>
      </TouchableOpacity>
      <ButtonSwitch
        nameIconOn="lock"
        nameIconOff="lock-open"
        textIconOn="Закрыто"
        textIconOff="Открыто"
        disabled={isDisabled}
      />
    </View>
  );
}

export function ControlledButtonSwitchExample() {
  return (
    <LivePreview
      title="4. Блокировка (disabled)"
      description="Нажмите кнопку слева, чтобы заблокировать или разблокировать переключатель."
    >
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
  card: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 15,
  },
  externalButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  externalButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  bulbTextOff: {
    color: '#888',
  },
  bulbTextOn: {
    color: '#FF9500',
    fontWeight: 'bold',
  },

});
