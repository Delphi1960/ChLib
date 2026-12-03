import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, List } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicListExample() {
  return (
    <LivePreview maxWidth={460}>
      <View style={styles.wrapper}>
        <List title="Настройки" bordered>
          <List.Item
            title="Профиль"
            description="Имя, аватар и контакты"
            leftIcon="account-circle-outline"
            rightIcon="chevron-right"
            showDivider
            onPress={() => {}}
          />
          <List.Item
            title="Уведомления"
            description="Push и email-оповещения"
            leftIcon="bell-outline"
            right={<Badge>{3}</Badge>}
            showDivider
            onPress={() => {}}
          />
          <List.Item
            title="Безопасность"
            description="Недоступно в демо"
            leftIcon="shield-lock-outline"
            disabled
          />
        </List>
      </View>
    </LivePreview>
  );
}

export function AccordionListExample() {
  return (
    <LivePreview maxWidth={460}>
      <View style={styles.wrapper}>
        <List bordered>
          <List.Accordion
            title="Документы"
            description="3 файла"
            icon="folder-outline"
            defaultExpanded
            showDivider
          >
            <List.Item title="Отчёт Q1.pdf" leftIcon="file-pdf-box" onPress={() => {}} />
            <List.Item title="Презентация.pptx" leftIcon="file-powerpoint-box" onPress={() => {}} />
          </List.Accordion>
          <List.Accordion title="Изображения" description="2 файла" icon="image-multiple-outline">
            <List.Item title="banner.png" leftIcon="image-outline" onPress={() => {}} />
            <List.Item title="logo.svg" leftIcon="vector-square" onPress={() => {}} />
          </List.Accordion>
        </List>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
});
