import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ImageBackground, TextStroke } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import day40Image from '../assets/day40.png';

export function BasicTextStrokeExample() {
  return (
    <LivePreview
      title='Варианты обводки'
    >
      <ImageBackground
        source={{ uri: day40Image }}
        style={styles.card}
        imageStyle={{ borderRadius: 14 }}
      >
        <View style={styles.col}>
          <TextStroke color="black" stroke={1} style={styles.center}>
            <Text style={styles.text}>Чёрная обводка (stroke: 1)</Text>
          </TextStroke>

          <TextStroke color="#D32F2F" stroke={1.2} style={styles.center}>
            <Text style={styles.text}>Красная обводка</Text>
          </TextStroke>

          <TextStroke color="white" stroke={1.2} style={styles.center}>
            <Text style={[styles.text, { color: '#111111ff' }]}>
              Белая обводка на чёрном
            </Text>
          </TextStroke>
        </View>
      </ImageBackground>
    </LivePreview>
  );
}

export function SizeTextStrokeExample() {
  return (
    <LivePreview
      title='Толщина обводки и размеры шрифта'
    >
      <ImageBackground
        source={{ uri: day40Image }}
        style={styles.card}
        imageStyle={{ borderRadius: 14 }}
      >

        <View style={styles.col}>
          <TextStroke color="white" stroke={0.5} style={styles.center}>
            <Text style={[styles.text, { fontSize: 13, color: '#111' }]}>
              Мелкий текст (fontSize: 13, stroke: 0.5)
            </Text>
          </TextStroke>

          <TextStroke color="white" stroke={0.8} style={styles.center}>
            <Text style={[styles.text, { fontSize: 18, color: '#111' }]}>
              Средний текст (fontSize: 18, stroke: 0.8)
            </Text>
          </TextStroke>

          <TextStroke color="#000" stroke={3} style={styles.center}>
            <Text style={[styles.text, { fontSize: 28, color: '#FFD54F' }]}>
              Толстая (stroke: 3)
            </Text>
          </TextStroke>

          <TextStroke color="#000" stroke={0} style={styles.center}>
            <Text style={styles.text}>Без обводки (stroke: 0)</Text>
          </TextStroke>
        </View>
      </ImageBackground>
    </LivePreview>
  );
}

export function ShadowTextStrokeExample() {
  return (
    <LivePreview
      title='Варианты с тенью'
    >
      <ImageBackground
        source={{ uri: day40Image }}
        style={styles.card}
        imageStyle={{ borderRadius: 14 }}
      >
        <View style={styles.col}>
          <TextStroke color="black" stroke={1} shadow style={styles.center}>
            <Text style={styles.text}>Стандартная тень (shadow)</Text>
          </TextStroke>

          <TextStroke
            color="#1A237E"
            stroke={1.5}
            shadowColor="rgba(0, 0, 0, 0.85)"
            shadowOffset={{ width: 4, height: 5 }}
            shadowRadius={5}
            style={styles.center}
          >
            <Text style={[styles.text, { fontSize: 26, color: '#FFF' }]}>
              Глубокая объёмная тень
            </Text>
          </TextStroke>

          <TextStroke
            color="black"
            stroke={0}
            shadowColor="rgba(0, 0, 0, 0.8)"
            shadowOffset={{ width: 2, height: 3 }}
            shadowRadius={4}
            style={styles.center}
          >
            <Text style={styles.text}>Только тень (stroke: 0)</Text>
          </TextStroke>
        </View>
      </ImageBackground>
    </LivePreview >
  );
}

export function MultilineTextStrokeExample() {
  const [clicks, setClicks] = useState(0);

  return (
    <LivePreview title="Интерактивность и многострочность">
      <ImageBackground
        source={{ uri: day40Image }}
        style={styles.card}
        imageStyle={{ borderRadius: 14 }}
      >
        <View style={styles.col}>
          <TextStroke
            color="#f6fa04ff"
            stroke={1.2}
            shadow
            style={styles.center}
          >
            <Text
              style={[styles.text, { color: '#0213ffff', textDecorationLine: 'underline' }]}
              onPress={() => setClicks((c) => c + 1)}
            >
              {clicks > 0
                ? `Клик сработал! (${clicks})`
                : 'Нажми на меня (onPress)'}
            </Text>
          </TextStroke>

          <TextStroke
            color="black"
            stroke={1.2}
            shadow
            style={styles.multilineBox}
          >
            <Text style={[styles.text, styles.multilineText]}>
              Многострочный текст с обводкой{'\n'}и мягкой тенью на фоне
            </Text>
          </TextStroke>
        </View>
      </ImageBackground>
    </LivePreview>
  );
}


const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 14,
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 16,
  },
  center: {
    alignSelf: 'center',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  multilineBox: {
    alignSelf: 'center',
    maxWidth: '95%',
  },
  multilineText: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
  },


});
