import React, { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { Button, Input, ModalDialog, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';


export function BasicNotificationModal() {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <LivePreview
      title='1. Базовое уведомление (fade + тап по фону)'
    >
      <Button
        title="1. Базовое уведомление (fade + тап по фону)"
        onPress={() => setModalVisible(true)}
      />
      <ModalDialog
        visible={modalVisible}
        animationType="fade"
        closeOnBackdropPress
        title="Простое уведомление"
        message="Это простое модальное окно на базе ChModal. Нажмите «ОК» или за пределы окна, чтобы закрыть."
        onConfirm={() => setModalVisible(false)}
        onIgnore={() => setModalVisible(false)}
        confirmText="ОК"
      />
    </LivePreview>
  )
}


export function ConfirmModalExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('Ожидание действия');
  const { theme } = useTheme();

  return (
    <LivePreview title="2. Подтверждение (2 кнопки + крестик ×)">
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
    </LivePreview>
  );
}

export function ImageBodyModalExample() {
  const [visible, setVisible] = useState(false);
  return (
    <LivePreview title="3. Три кнопки (автоматический стек при нехватке ширины) + изображение">
      <Button
        title="Три кнопки + изображение"
        mode="outlined"
        onPress={() => setVisible(true)}
      />
      <ModalDialog
        visible={visible}
        title="Сохранить изменения?"
        message="Кнопки идут в ряд и автоматически переходят в вертикальный стек, если не помещаются по ширине."
        onConfirm={() => setVisible(false)}
        onNo={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        confirmText="Сохранить"
        noText="Не сохранять"
        cancelText="Отмена"
        iconConfirm="content-save"
      >
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.modalImage}
          resizeMode="contain"
        />
      </ModalDialog>
    </LivePreview>
  )
}

export function CustomBodyModalExample() {
  const [visible, setVisible] = useState(false);
  const [note, setNote] = useState('');
  const [clicked, setClicked] = useState(false);
  const { theme } = useTheme();

  return (
    <LivePreview title="4. Окно с кастомным компонентом">
      <View style={styles.col}>
        <Button mode="outlined" title="Диалог с формой" onPress={() => setVisible(true)} />
        <ModalDialog
          visible={visible}
          title="Новая заметка"
          backgroundGradient={theme.colors.gradient.colorPrimary}
          gradientStart={{ x: 0, y: 0 }}
          gradientEnd={{ x: 1, y: 1 }}
          confirmText="Сохранить"
          noText="Не сохранять"
          cancelText="Отмена"
          onConfirm={() => setVisible(false)}
          onNo={() => setVisible(false)}
          onCancel={() => setVisible(false)}
        >
          <View
            style={[
              styles.customComponent,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.divider,
              },
            ]}
          >
            <Text style={[styles.customComponentText, { color: theme.colors.text }]}>
              {clicked ? 'Кнопка внутри модалки нажата!' : 'Это кастомный компонент внутри модалки'}
            </Text>
            <Input
              label="Текст заметки"
              placeholder="Введите текст..."
              value={note}
              onChangeText={setNote}
              clearable
            />
            <Button
              mode="standart"
              title="Внутреннее действие"
              buttonStyle={styles.customButton}
              onPress={() => setClicked((prev) => !prev)}
            />
          </View>
        </ModalDialog>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 10,
  },
  modalImage: {
    width: 96,
    height: 96,
    alignSelf: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  customComponent: {
    width: '100%',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    marginVertical: 12,
    gap: 10,
  },
  customComponentText: {
    fontSize: 15,
    textAlign: 'center',
  },
  customButton: {
    width: '100%',
  },

});
