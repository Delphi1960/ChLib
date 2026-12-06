import React, { useState } from 'react';
import { StyleSheet, Switch, View, Text } from 'react-native';
import { Badge, List, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicListExample() {
  // const { theme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  return (
    <LivePreview maxWidth={460}>
      <List title="Настройки аккаунта" bordered>
        <List.Item
          title="Профиль пользователя"
          // description="Иван Иванов, ivan@example.com — длинное описание обрезается в одну строку"
          descriptionNumberOfLines={1}
          leftIcon="account-circle"
          leftIconSize={28}
          leftIconColor="#1976D2"
          rightIcon="chevron-right"
          rightIconSize={24}
          showDivider
          onPress={() => { }}
          onLongPress={() => { }}
        />
        <List.Item
          title="Уведомления"
          description="Получать push-уведомления"
          leftIcon="bell-outline"
          leftIconSize={28}
          leftIconColor="#FB8C00"
          showDivider
          right={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
            />
          }
        />
        <List.Item
          title="Безопасность"
          description="Пароль и двухфакторная аутентификация"
          leftIcon="shield-check-outline"
          leftIconSize={28}
          leftIconColor="#43A047"
          rightIcon="chevron-right"
          rightIconSize={24}
          showDivider
          onPress={() => { }}
        />
        <List.Item
          title="Недоступный пункт (disabled)"
          description="Нажатие заблокировано"
          leftIcon="lock-outline"
          leftIconSize={26}
          disabled
          showDivider
          onPress={() => { }}
        />
        <List.Item
          title="Выйти из аккаунта"
          titleStyle={{ color: '#E53935' }}
          leftIcon="logout"
          leftIconSize={26}
          leftIconColor="#E53935"
          onPress={() => { }}
        />
      </List>
    </LivePreview>
  );
}

export function AccordionListExample() {
  const { theme } = useTheme()
  return (
    <LivePreview maxWidth={460}>
      <List bordered>
        <List.Accordion
          title="Документы (открыт по умолчанию)"
          icon="folder"
          iconSize={26}
          iconColor={theme.colors.primary}
          iconPosition="left"
          defaultExpanded={true}
          showChevron={true}
          showDivider={true}
        >
          <List.Item
            title="Первый документ"
            leftIcon="file"
            leftIconSize={26}
            leftIconColor={theme.colors.primary}
          />
          <List.Item
            title="Второй документ"
            leftIcon="file"
            leftIconSize={26}
            leftIconColor="#22C55E"
          />
        </List.Accordion>

        <List.Accordion
          title="Погода и аналитика"
          description="Пример со сложным заголовком и кастомным правым блоком"
          descriptionStyle={styles.descriptionStyle}
          left={({ isExpanded }) => (
            <Text style={{ fontSize: 24, marginRight: 10 }}>
              {isExpanded ? '🌤️' : '⛅'}
            </Text>
          )}
          right={() => (
            <View
              style={[
                styles.badge,
                { backgroundColor: theme.colors.tab.activeItemBackground },
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  { color: theme.colors.primary },
                ]}
              >
                +22°
              </Text>
            </View>
          )}
          showDivider={true}
        >
          <List.Item
            title="Влажность: 65%"
            leftIcon="water-percent"
            leftIconSize={24}
            leftIconColor="#0288D1"
            paddingVertical={4}
          />
          <List.Item
            title="Ветер: 3.5 м/с С-З"
            leftIcon="weather-windy"
            leftIconSize={24}
          />
        </List.Accordion>

        <List.Accordion
          title="Отключённый раздел (disabled)"
          description="Нельзя раскрыть"
          icon="folder-lock-outline"
          disabled
          showDivider={false}
        >
          <List.Item title="Скрытый элемент" />
        </List.Accordion>
      </List>
    </LivePreview>
  );
}

export function AccordionGroupListExample() {
  const { theme } = useTheme()
  return (
    <LivePreview
      title="Сгруппированный аккордеон (group)"
      description="Одновременно может быть открыт только один раздел — при открытии нового предыдущий автоматически закрывается."
    >
      <List bordered>
        <List.Accordion
          title="Вопрос 1: Как подключить тему?"
          icon="help-circle-outline"
          iconColor={theme.colors.primary}
          group
          defaultExpanded
          showDivider
        >
          <List.Item
            title="Оберните приложение в <ThemeProvider> и используйте хук useTheme()."
            paddingVertical={6}
          />
        </List.Accordion>

        <List.Accordion
          title="Вопрос 2: Как работает group?"
          icon="help-circle-outline"
          iconColor={theme.colors.primary}
          group
          showDivider
        >
          <List.Item
            title="Передайте group={true} (или имя группы строкой, например group='faq') на каждый List.Accordion."
            paddingVertical={6}
          />
        </List.Accordion>

        <List.Accordion
          title="Вопрос 3: Можно ли открыть все сразу?"
          icon="help-circle-outline"
          iconColor={theme.colors.primary}
          group
          showDivider={false}
        >
          <List.Item
            title="Если не передавать group (или group={false}), каждый аккордеон работает независимо."
            paddingVertical={6}
          />
        </List.Accordion>
      </List>
    </LivePreview>
  )
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 6,
  },
  badgeText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  descriptionStyle: {
    fontSize: 13,
    fontStyle: 'italic',
  },
});