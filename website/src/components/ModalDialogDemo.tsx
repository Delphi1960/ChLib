import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Input, ModalDialog, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function ConfirmModalContent() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('Ожидание действия');
  const { theme } = useTheme();

  return (
    <View style={styles.col}>
      <Button title="Открыть диалог подтверждения" onPress={() => setVisible(true)} />
      <Text style={{ fontSize: 13, color: theme.colors.secondaryText }}>Результат: {result}</Text>

      <ModalDialog
        visible={visible}
        title="Удалить элемент?"
        message="Это действие нельзя будет отменить. Вы уверены, что хотите продолжить?"
        confirmText="Удалить"
        cancelText="Отмена"
        closeOnBackdropPress
        onConfirm={() => {
          setResult('Подтверждено');
          setVisible(false);
        }}
        onCancel={() => {
          setResult('Отменено');
          setVisible(false);
        }}
        onIgnore={() => {
          setResult('Закрыто крестиком');
          setVisible(false);
        }}
      />
    </View>
  );
}

export function ConfirmModalExample() {
  return (
    <LivePreview>
      <ConfirmModalContent />
    </LivePreview>
  );
}

function CustomBodyModalContent() {
  const [visible, setVisible] = useState(false);
  const [note, setNote] = useState('');

  return (
    <View style={styles.col}>
      <Button mode="outlined" title="Диалог с формой" onPress={() => setVisible(true)} />
      <ModalDialog
        visible={visible}
        title="Новая заметка"
        confirmText="Сохранить"
        noText="Не сохранять"
        cancelText="Отмена"
        onConfirm={() => setVisible(false)}
        onNo={() => setVisible(false)}
        onCancel={() => setVisible(false)}
      >
        <Input
          label="Текст заметки"
          placeholder="Введите текст..."
          value={note}
          onChangeText={setNote}
          clearable
        />
      </ModalDialog>
    </View>
  );
}

export function CustomBodyModalExample() {
  return (
    <LivePreview>
      <CustomBodyModalContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 10,
  },
});
