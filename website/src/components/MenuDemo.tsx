import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Menu, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function BasicMenuContent() {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState('date');
  const { theme } = useTheme();

  return (
    <View style={styles.col}>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        title="Сортировка"
        anchor={
          <Button
            title="Открыть меню"
            iconName="dots-vertical"
            onPress={() => setVisible(true)}
          />
        }
      >
        <Menu.Item
          title="По дате"
          leadingIcon="calendar"
          selected={selected === 'date'}
          onPress={() => setSelected('date')}
        />
        <Menu.Item
          title="По имени"
          leadingIcon="sort-alphabetical-ascending"
          selected={selected === 'name'}
          onPress={() => setSelected('name')}
        />
        <Menu.Item
          title="Удалить всё"
          leadingIcon="trash-can-outline"
          destructive
          onPress={() => {}}
        />
      </Menu>
      <Text style={{ fontSize: 13, color: theme.colors.secondaryText }}>
        Выбрано: {selected === 'date' ? 'По дате' : 'По имени'}
      </Text>
    </View>
  );
}

export function BasicMenuExample() {
  return (
    <LivePreview>
      <BasicMenuContent />
    </LivePreview>
  );
}

function GroupedMenuContent() {
  const [visible, setVisible] = useState(false);

  return (
    <Menu
      visible={visible}
      onDismiss={() => setVisible(false)}
      position="center"
      title="Действия с файлом"
      anchor={
        <Button
          mode="outlined"
          title="Меню с группами"
          iconName="menu"
          onPress={() => setVisible(true)}
        />
      }
    >
      <Menu.Group title="Основные" bordered showDividers>
        <Menu.Item title="Переименовать" leadingIcon="pencil-outline" onPress={() => {}} />
        <Menu.Item title="Поделиться" leadingIcon="share-variant-outline" onPress={() => {}} />
      </Menu.Group>
      <Menu.Group title="Опасная зона" bordered>
        <Menu.Item title="Удалить" leadingIcon="delete-outline" destructive onPress={() => {}} />
      </Menu.Group>
    </Menu>
  );
}

export function GroupedMenuExample() {
  return (
    <LivePreview>
      <GroupedMenuContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 10,
  },
});
