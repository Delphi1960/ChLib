import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ActivityIndicator, Button, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function ClassicContent() {
  const { theme } = useTheme();
  const captionStyle = [styles.caption, { color: theme.colors.secondaryText }];

  return (
    <View style={styles.row}>
      <View style={styles.item}>
        <ActivityIndicator size="small" />
        <Text style={captionStyle}>small (36px)</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={captionStyle}>large (60px)</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator size={80} strokeWidth={8} color="#FF9500" />
        <Text style={captionStyle}>custom (80px)</Text>
      </View>
    </View>
  );
}

export function ClassicActivityExample() {
  return (
    <LivePreview minHeight={132}>
      <ClassicContent />
    </LivePreview>
  );
}

function TrackColorContent() {
  const { theme } = useTheme();
  const captionStyle = [styles.caption, { color: theme.colors.secondaryText }];

  return (
    <View style={styles.row}>
      <View style={styles.item}>
        <ActivityIndicator
          size="large"
          color="#007AFF"
          trackColor={theme.colors.progress.inactiveColor}
        />
        <Text style={captionStyle}>Синий</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator
          size="large"
          color="#34C759"
          trackColor={theme.colors.progress.inactiveColor}
        />
        <Text style={captionStyle}>Зелёный</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator
          size="large"
          color="#AF52DE"
          trackColor={theme.colors.progress.inactiveColor}
          minArc={0.02}
          maxArc={0.99}
        />
        <Text style={captionStyle}>Фиолетовый</Text>
      </View>
    </View>
  );
}

export function TrackColorActivityExample() {
  return (
    <LivePreview minHeight={120}>
      <TrackColorContent />
    </LivePreview>
  );
}

function DurationContent() {
  const { theme } = useTheme();
  const captionStyle = [styles.caption, { color: theme.colors.secondaryText }];

  return (
    <View style={styles.row}>
      <View style={styles.item}>
        <ActivityIndicator size={50} color="#FF3B30" duration={1000} />
        <Text style={captionStyle}>Быстро (1000ms)</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator size={50} color="#007AFF" duration={1600} />
        <Text style={captionStyle}>Стандарт (1600ms)</Text>
      </View>
      <View style={styles.item}>
        <ActivityIndicator size={50} color="#34C759" duration={2400} minArc={0.06} maxArc={1} />
        <Text style={captionStyle}>Плавно (2400ms)</Text>
      </View>
    </View>
  );
}

export function DurationActivityExample() {
  return (
    <LivePreview minHeight={116}>
      <DurationContent />
    </LivePreview>
  );
}

function ToggleContent() {
  const [isAnimating, setIsAnimating] = useState(true);

  return (
    <View style={styles.row}>
      <ActivityIndicator
        size="large"
        animating={isAnimating}
        hidesWhenStopped={false}
        color="#FF9500"
      />
      <Button
        mode="standart"
        title={isAnimating ? 'Остановить' : 'Запустить'}
        buttonStyle={{ width: 150 }}
        onPress={() => setIsAnimating((prev) => !prev)}
      />
    </View>
  );
}

export function ToggleActivityExample() {
  return (
    <LivePreview minHeight={116}>
      <ToggleContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 20,
    width: '100%',
  },
  item: {
    alignItems: 'center',
    gap: 8,
  },
  caption: {
    fontSize: 12,
  },
});
