import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TextStroke } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicTextStrokeExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <TextStroke
          stroke={2}
          color="#1e293b"
          textStyle={{ fontSize: 28, fontWeight: '800', color: '#facc15' }}
        >
          LEVEL UP!
        </TextStroke>
        <TextStroke stroke={2.5} color="#7f1d1d" shadow shadowColor="rgba(0,0,0,0.6)">
          <Text style={{ fontSize: 30, fontWeight: '900', color: '#ffffff' }}>CHERRY LIB</Text>
        </TextStroke>
      </View>
    </LivePreview>
  );
}

export function SubtleTextStrokeExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <TextStroke
          stroke={1.5}
          color="#0f766e"
          shadow
          shadowOffset={{ width: 3, height: 3 }}
          textStyle={{ fontSize: 24, fontWeight: '700', color: '#99f6e4' }}
        >
          Победа +250 XP
        </TextStroke>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 14,
  },
});
