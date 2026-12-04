import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, ImageBackground } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import day40Image from '../assets/day40.png';

export function BasicImageBackgroundExample() {
  return (
    <LivePreview minHeight={180}>
      <ImageBackground
        source={{ uri: day40Image }}
        resizeMode="cover"
        style={[styles.card, styles.centered]}
      >
        <Button
          title="Стандартная кнопка"
          style={{ width: 180 }}
          isActive={true}
          onPress={() => {}}
        />
      </ImageBackground>
    </LivePreview>
  );
}

export function OverlayImageBackgroundExample() {
  return (
    <LivePreview minHeight={180}>
      <ImageBackground
        source={{ uri: day40Image }}
        overlayColor="rgba(15, 23, 42, 0.45)"
        style={styles.card}
        imageStyle={{ borderRadius: 14 }}
      >
        <Text style={styles.title}>Карточка с вуалью</Text>
        <Text style={styles.subtitle}>
          overlayColor затемняет фон, чтобы текст оставался контрастным
        </Text>
      </ImageBackground>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 150,
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 16,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 13,
  },
});
