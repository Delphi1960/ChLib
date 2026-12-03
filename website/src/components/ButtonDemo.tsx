import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function ButtonModesExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <Button mode="standart" title="Standart" onPress={() => {}} />
        <Button mode="outlined" title="Outlined" onPress={() => {}} />
        <Button mode="text" title="Text" onPress={() => {}} />
        <Button mode="icon" iconName="heart" iconSize={26} iconColor="#e11d48" onPress={() => {}} />
      </View>
    </LivePreview>
  );
}

export function ButtonIconsExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <Button title="Сохранить" iconName="content-save" onPress={() => {}} />
        <Button
          mode="outlined"
          title="Далее"
          iconName="arrow-right"
          iconPosition="right"
          onPress={() => {}}
        />
      </View>
    </LivePreview>
  );
}

function ButtonStatesContent() {
  const [loading, setLoading] = useState(false);

  const handleLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <View style={styles.row}>
      <Button title={loading ? 'Загрузка…' : 'Загрузить'} loading={loading} onPress={handleLoad} />
      <Button title="Активная" isActive onPress={() => {}} />
      <Button title="Отключена" disabled onPress={() => {}} />
    </View>
  );
}

export function ButtonStatesExample() {
  return (
    <LivePreview>
      <ButtonStatesContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
});
