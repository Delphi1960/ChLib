import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ImageZoomViewer } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import day40Image from '../assets/day40.png';
import geminiImage from '../assets/Gemini_Generated_Image_vz22n0vz22n0vz22.png';
import stripesImage from '../assets/diagonal-stripes.jpg';

const images = [{ uri: day40Image }, { uri: geminiImage }, { uri: stripesImage }];

export function BasicImageZoomViewerExample() {
  return (
    <LivePreview minHeight={280}>
      <View style={styles.viewer}>
        <ImageZoomViewer images={[{ uri: day40Image }]} />
      </View>
    </LivePreview>
  );
}

export function GalleryImageZoomViewerExample() {
  const [index, setIndex] = useState(0);

  return (
    <LivePreview minHeight={320}>
      <Text style={styles.counter}>
        {index + 1} из {images.length}
      </Text>
      <View style={styles.viewer}>
        <ImageZoomViewer
          images={images}
          maxScale={8}
          doubleTapScale={3}
          backgroundColor="#0f172a"
          onChange={setIndex}
        />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  viewer: {
    width: '100%',
    height: 260,
    borderRadius: 14,
    overflow: 'hidden',
  },
  counter: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#64748b',
  },
});
