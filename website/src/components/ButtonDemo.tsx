import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Button } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function ButtonModesExample() {
  const [badge, setBadge] = useState(0);
  return (
    <LivePreview>
      <View style={styles.row}>
        <Button mode="standart" title="Standart" onPress={() => { }}
          buttonStyle={{
            boxShadow: '3px 3px 6px rgba(0, 0, 0, 0.4)',
          }} />
        <Button mode="outlined" title="Outlined" onPress={() => { }}
          buttonStyle={{
            boxShadow: '3px 3px 6px rgba(0, 0, 0, 0.4)',
          }} />
        <Button mode="text" title="Text" onPress={() => { }} />

        <Button mode="icon" iconName="heart" iconSize={26} iconColor="#e11d48" onPress={() => { }} />

        <View style={styles.iconWithBadge}>
          <Button
            mode="icon"
            iconName="star"
            iconFamily="FontAwesome"
            iconColor="red"
            onPress={() => setBadge((b) => b + 1)}
          />
          <Badge visible={true} style={styles.badge}>
            {badge}
          </Badge>
        </View>
      </View>
    </LivePreview>
  );
}

export function ButtonIconsExample() {
  return (
    <LivePreview maxWidth={760}>
      <View style={styles.row}>
        <Button title="Сохранить" iconName="content-save" onPress={() => { }} />
        <Button
          mode="outlined"
          title="Далее"
          iconName="arrow-right"
          iconPosition="right"
          onPress={() => { }}
        />
        <Button
          title="С изображением слева"
          imageSource={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          onPress={() => { }}
        />
        <Button
          title="С изображением справа"
          mode="text"
          imageSource={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          iconPosition="right"
          onPress={() => { }}
        />
      </View>
    </LivePreview>
  );
}

export function ButtonStatesExample() {
  const [loading, setLoading] = useState(false);

  const handleLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <LivePreview>
      <View style={styles.row}>
        <Button title={loading ? 'Загрузка…' : 'Загрузить'} loading={loading} onPress={handleLoad} />
        <Button title="Активная" isActive onPress={() => { }} />
        <Button title="Отключена" disabled onPress={() => { }} />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  iconWithBadge: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'center',
    marginTop: -4,
  },
});
