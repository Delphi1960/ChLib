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
  const [errorText, setErrorText] = useState('');
  const validateEmail = (text: string) => {
    setErrorText(text);
  };

  return (
    <LivePreview>
      <View style={styles.col}>
        <Input
          label="Имя пользователя"
          placeholder="Только латинские буквы"
          value={errorText}
          onChangeText={validateEmail}
          errorText={
            errorText.length > 0 && errorText.length < 4
              ? 'Имя должно быть не менее 4 символов'
              : undefined
          }
          leftIcon={<Icon name="account-outline" family="material-community" size={20} />}
        />
        <Input label="Промокод" value="CHERRY2026" disabled />
      </View>
    </LivePreview>
  );
}

export function MultilineInputExample() {
  return (
    <LivePreview>
      <Input
        label="О себе"
        placeholder="Расскажите немного о себе..."
        multiline={true}
        numberOfLines={4}
        textAlignVertical="top"
      />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    gap: 14,
  },
});
