import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CheckBox } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function BasicCheckBoxContent() {
  const [agreed, setAgreed] = useState(true);
  const [news, setNews] = useState(false);

  return (
    <View style={styles.col}>
      <CheckBox
        checked={agreed}
        onPress={() => setAgreed((v) => !v)}
        label="Принимаю условия использования"
      />
      <CheckBox
        checked={news}
        onPress={() => setNews((v) => !v)}
        label="Получать новости и обновления"
      />
      <CheckBox checked={true} disabled label="Обязательный пункт (disabled)" />
    </View>
  );
}

export function BasicCheckBoxExample() {
  return (
    <LivePreview>
      <BasicCheckBoxContent />
    </LivePreview>
  );
}

function CustomCheckBoxContent() {
  const [favorite, setFavorite] = useState(true);
  const [bookmark, setBookmark] = useState(false);

  return (
    <View style={styles.col}>
      <CheckBox
        checked={favorite}
        onPress={() => setFavorite((v) => !v)}
        label="В избранном"
        checkedIconName="star"
        uncheckedIconName="star-outline"
        iconColor="#f59e0b"
        iconSize={28}
      />
      <CheckBox
        checked={bookmark}
        onPress={() => setBookmark((v) => !v)}
        label="Закладка (подпись слева)"
        labelPosition="left"
        checkedIconName="bookmark"
        uncheckedIconName="bookmark-outline"
        iconColor="#6366f1"
        iconSize={28}
      />
    </View>
  );
}

export function CustomCheckBoxExample() {
  return (
    <LivePreview>
      <CustomCheckBoxContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    gap: 12,
    width: '100%',
  },
});
