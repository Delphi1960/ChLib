import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, Input } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function BasicInputContent() {
  const [name, setName] = useState('');

  return (
    <View style={styles.col}>
      <Input
        label="Имя пользователя"
        placeholder="Введите имя"
        value={name}
        onChangeText={setName}
        clearable
        helperText="Отображается в профиле и комментариях"
      />
    </View>
  );
}

export function BasicInputExample() {
  return (
    <LivePreview>
      <BasicInputContent />
    </LivePreview>
  );
}

function IconsInputContent() {
  const [search, setSearch] = useState('CherryLib');
  const [password, setPassword] = useState('secret123');
  const [secure, setSecure] = useState(true);

  return (
    <View style={styles.col}>
      <Input
        label="Поиск"
        placeholder="Найти компонент..."
        value={search}
        onChangeText={setSearch}
        leftIcon={<Icon name="magnify" size={20} />}
        clearable
      />
      <Input
        label="Пароль"
        placeholder="Введите пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={secure}
        leftIcon={<Icon name="lock-outline" size={20} />}
        rightIcon={
          <Pressable onPress={() => setSecure((s) => !s)}>
            <Icon name={secure ? 'eye-off-outline' : 'eye-outline'} size={20} />
          </Pressable>
        }
      />
    </View>
  );
}

export function IconsInputExample() {
  return (
    <LivePreview>
      <IconsInputContent />
    </LivePreview>
  );
}

export function StatesInputExample() {
  return (
    <LivePreview>
      <View style={styles.col}>
        <Input
          label="Email"
          value="not-an-email"
          errorText="Введите корректный адрес электронной почты"
        />
        <Input label="Промокод" value="CHERRY2026" disabled />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    gap: 14,
  },
});
