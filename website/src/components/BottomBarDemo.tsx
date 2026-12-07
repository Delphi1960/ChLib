import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BottomBar,
  BottomBarIndicatorStyle,
  BottomBarItem,
  ButtonGroup,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

const DEMO_ITEMS: BottomBarItem[] = [
  {
    key: 'home',
    label: 'Главная',
    iconName: 'home-outline',
    activeIconName: 'home',
  },
  {
    key: 'search',
    label: 'Поиск',
    iconName: 'magnify',
  },
  {
    key: 'chat',
    label: 'Чаты',
    iconName: 'chat-outline',
    activeIconName: 'chat',
    badge: 12,
  },
  {
    key: 'alerts',
    label: 'События',
    iconName: 'bell-outline',
    activeIconName: 'bell',
    badge: true,
  },
  {
    key: 'profile',
    label: 'Профиль',
    iconName: 'account-outline',
    activeIconName: 'account',
    badge: 128,
    badgeMaxCount: 99,
  },
];

export function BasicBottomBarExample() {
  const { theme } = useTheme();
  const [active, setActive] = useState('home');
  const [indicator, setIndicator] = useState<BottomBarIndicatorStyle>('pill');
  const [showLabels, setShowLabels] = useState<boolean | 'active-only'>(true);

  return (
    <LivePreview
      title="Классический BottomBar"
      description="Иконки (обычные и активные), подписи, бейджи и переключение стиля индикатора."
    >
      <View style={styles.col}>
        <View
          style={[
            styles.frame,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.divider,
            },
          ]}
        >
          <Text style={[styles.status, { color: theme.colors.secondaryText }]}>
            Активная вкладка:{' '}
            <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
              {active}
            </Text>
          </Text>
          <BottomBar
            items={DEMO_ITEMS}
            activeKey={active}
            onChange={(key) => setActive(key)}
            indicatorStyle={indicator}
            showLabels={showLabels}
          />
        </View>

        <ButtonGroup
          buttons={[
            { title: 'pill', onPress: () => setIndicator('pill') },
            { title: 'line', onPress: () => setIndicator('line') },
            { title: 'none', onPress: () => setIndicator('none') },
          ]}
          selectedIndex={indicator === 'pill' ? 0 : indicator === 'line' ? 1 : 2}
        />

        <ButtonGroup
          buttons={[
            { title: 'Все подписи', onPress: () => setShowLabels(true) },
            { title: 'Только актив.', onPress: () => setShowLabels('active-only') },
            { title: 'Без подписей', onPress: () => setShowLabels(false) },
          ]}
          selectedIndex={
            showLabels === true ? 0 : showLabels === 'active-only' ? 1 : 2
          }
        />
      </View>
    </LivePreview>
  );
}

export function FloatingBottomBarExample() {
  const { theme } = useTheme();
  const [active, setActive] = useState('chat');

  return (
    <LivePreview
      title="Парящая панель (variant='floating')"
      description="Скруглённая капсула с отступами, тенью и режимом showLabels='active-only'."
    >
      <View
        style={[
          styles.floatingStage,
          {
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.divider,
          },
        ]}
      >
        <BottomBar
          variant="floating"
          items={DEMO_ITEMS.slice(0, 4)}
          activeKey={active}
          onChange={(key) => setActive(key)}
          showLabels="active-only"
        />
      </View>
    </LivePreview>
  );
}

export function CustomColorsBottomBarExample() {
  const { theme } = useTheme();
  const [active, setActive] = useState('home');

  return (
    <LivePreview
      title="Кастомные цвета и верхний индикатор"
      description="Цвета фона, границы, активной и неактивной вкладки можно задать напрямую."
    >
      <View
        style={[
          styles.frame,
          { borderColor: theme.colors.divider, width: '100%' },
        ]}
      >
        <BottomBar
          items={DEMO_ITEMS.slice(0, 4)}
          activeKey={active}
          onChange={(key) => setActive(key)}
          indicatorStyle="line"
          backgroundColor="#0F172A"
          borderColor="#1E293B"
          activeColor="#38BDF8"
          inactiveColor="#64748B"
        />
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    gap: 12,
    padding: 12,
  },
  frame: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  status: {
    fontSize: 13,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  floatingStage: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 12,
    paddingTop: 18,
    margin: 12,
  },
});
