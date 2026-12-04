import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function HorizontalDividerExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <Divider thickness={1} />
        <Divider title="ИЛИ" thickness={1} />
        <Divider title="Слева" textPosition="left" color="#6366f1" thickness={2} />
        <Divider title="Справа" textPosition="right" color="#10b981" thickness={2} />

        <Divider
          title="Свой стиль текста"
          color="#FF3b30"
          textColor="#FF3b30"
          titleStyle={{ fontSize: 18, fontStyle: 'italic', }}
          style={{ marginVertical: 8 }}
          thickness={3}
        />
      </View>
    </LivePreview>
  );
}

function VerticalDividerContent() {
  const { theme } = useTheme();
  const textStyle = { color: theme.colors.text, fontSize: 14 };

  return (
    <View style={styles.row}>
      <Text style={textStyle}>Профиль</Text>
      <Divider vertical height={24} thickness={1} />
      <Text style={textStyle}>Настройки</Text>
      <Divider vertical height={24} thickness={2} color="#e11d48" />
      <Text style={textStyle}>Выход</Text>
    </View>
  );
}

export function VerticalDividerExample() {
  return (
    <LivePreview>
      <VerticalDividerContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
});
