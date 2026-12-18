import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ImageBackground, ImageZoomViewer } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import day40Image from '../assets/day40.png';
import geminiImage from '../assets/Gemini_Generated_Image_vz22n0vz22n0vz22.png';
import stripesImage from '../assets/diagonal-stripes.jpg';

import moonFon from '../assets/moonFon.png';
import moon_photo from '../assets/moon_photo.png';
import moon_map from '../assets/moon_map.png';



const moonSlides = [
  { title: 'Фотография Луны', source: { uri: moon_photo } },
  { title: 'Карта с подписями', source: { uri: moon_map } },

];


export function BasicImageZoomViewerExample() {
  return (
    <LivePreview minHeight={280}>
      <ImageBackground
        source={{ uri: moonFon }}
        resizeMode="cover"
        style={styles.backgroundImage}
      >
        <View style={styles.header}>
          <Text style={styles.mainTitle}>Атлас Луны</Text>
          <Text style={styles.subtitle}>
            Фотография Луны
          </Text>
          <Text style={styles.hint}>
            Двойной клик увеличивает/уменьшает в 3,5 раза.
          </Text>
        </View>


        <View style={styles.viewer}>
          <ImageZoomViewer
            images={[{ uri: moon_photo }]}
            index={0}
            maxScale={10}
            doubleTapScale={3.5}
            showArrows
            showDots
          />
        </View>

      </ImageBackground>

    </LivePreview>
  );
}

export function GalleryImageZoomViewerExample() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const images = useMemo(() => moonSlides.map(item => item.source), []);


  return (
    <LivePreview minHeight={320}>
      <ImageBackground
        source={{ uri: moonFon }}
        resizeMode="cover"
        style={styles.backgroundImage}
      >
        <View style={styles.header}>
          <Text style={styles.mainTitle}>Атлас Луны</Text>
          <Text style={styles.subtitle}>
            {moonSlides[selectedIndex].title}
          </Text>
          <Text style={styles.hint}>
            Двойной клик увеличивает/уменьшает в 3,5 раза.
          </Text>
          <Text style={styles.counter}>
            {selectedIndex + 1} из {moonSlides.length}
          </Text>
        </View>

        <View style={styles.viewer}>
          <ImageZoomViewer
            images={images}
            index={selectedIndex}
            maxScale={10}
            doubleTapScale={3.5}
            showArrows
            showDots
            onChange={setSelectedIndex}
          />
        </View>

      </ImageBackground>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    width: '100%',
    height: 550,
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    paddingBottom: 6,
  },
  mainTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFD580',
    fontSize: 16,
    marginTop: 4,
  },
  hint: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 4,
  },
  counter: {
    color: 'white',
    marginTop: 5,
  },
  viewer: {
    flex: 1,
  },
});
