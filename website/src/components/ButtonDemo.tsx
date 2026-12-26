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

export function ButtonSizesExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <View style={styles.row}>
          <Button title="Small" size="small" onPress={() => { }} />
          <Button title="Medium" size="medium" onPress={() => { }} />
          <Button title="Large" size="large" onPress={() => { }} />
        </View>
        <View style={[styles.row, { gap: 6 }]}>
          <Button title="Сегодня" size="small" isActive onPress={() => { }} />
          <Button title="10 дней" size="small" onPress={() => { }} />
          <Button title="Прогноз" size="small" onPress={() => { }} />
          <Button title="График" size="small" onPress={() => { }} />
        </View>
        <View style={[styles.row, { gap: 4 }]}>
          <Button title="Созвездия" mode="outlined" textStyle={{ fontSize: 11 }} onPress={() => { }} />
          <Button title="Сетка" mode="outlined" textStyle={{ fontSize: 11 }} onPress={() => { }} />
          <Button title="Эклиптика" mode="outlined" textStyle={{ fontSize: 11 }} onPress={() => { }} />
          <Button title="Мессье" mode="outlined" textStyle={{ fontSize: 11 }} onPress={() => { }} />
          <Button title="Подписи" mode="outlined" textStyle={{ fontSize: 11 }} onPress={() => { }} />
        </View>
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
  col: {
    width: '100%',
    gap: 12,
    alignItems: 'center',
  },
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
