import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BottomBarVariant,
  BottomNavigation,
  BottomNavigationRoute,
  Button,
  ButtonGroup,
  Input,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function HomeScene({ jumpTo }: { jumpTo: (key: string) => void }) {
  const { theme } = useTheme();
  const [counter, setCounter] = useState(0);

  return (
    <View style={styles.sceneBox}>
      <Text style={[styles.sceneTitle, { color: theme.colors.text }]}>
        Главная
      </Text>
      <Text style={[styles.sceneDesc, { color: theme.colors.secondaryText }]}>
        Состояние экрана сохраняется при переключении вкладок (unmountOnBlur=false).
      </Text>
      <Text style={[styles.counterText, { color: theme.colors.primary }]}>
        Счётчик: {counter}
      </Text>
      <View style={styles.rowButtons}>
        <Button title="+1" onPress={() => setCounter((c) => c + 1)} />
        <Button
          title="В профиль →"
          mode="outlined"
          onPress={() => jumpTo('profile')}
        />
      </View>
    </View>
  );
}

function SearchScene() {
  const { theme } = useTheme();
  const [query, setQuery] = useState('');

  return (
    <View style={styles.sceneBox}>
      <Text style={[styles.sceneTitle, { color: theme.colors.text }]}>
        Поиск
      </Text>
      <Text style={[styles.sceneDesc, { color: theme.colors.secondaryText }]}>
        Введите текст и перейдите на другую вкладку — ввод сохранится.
      </Text>
      <Input
        value={query}
        onChangeText={setQuery}
        placeholder="Поиск компонентов..."
        clearable
      />
    </View>
  );
}

function MessagesScene({
  unread,
  onClearUnread,
}: {
  unread: number;
  onClearUnread: () => void;
}) {
  const { theme } = useTheme();

  return (
    <View style={styles.sceneBox}>
      <Text style={[styles.sceneTitle, { color: theme.colors.text }]}>
        Сообщения ({unread})
      </Text>
      <Text style={[styles.sceneDesc, { color: theme.colors.secondaryText }]}>
        Бейдж на вкладке автоматически обновляется при изменении состояния.
      </Text>
      <Button
        title={unread > 0 ? 'Прочитать все' : 'Новых сообщений нет'}
        disabled={unread === 0}
        onPress={onClearUnread}
      />
    </View>
  );
}

function ProfileScene({ jumpTo }: { jumpTo: (key: string) => void }) {
  const { theme } = useTheme();

  return (
    <View style={styles.sceneBox}>
      <Text style={[styles.sceneTitle, { color: theme.colors.text }]}>
        Профиль
      </Text>
      <Text style={[styles.sceneDesc, { color: theme.colors.secondaryText }]}>
        Программный возврат на любую вкладку через jumpTo(key).
      </Text>
      <Button
        title="На главную"
        mode="outlined"
        onPress={() => jumpTo('home')}
      />
    </View>
  );
}

export function BasicBottomNavigationExample() {
  const { theme } = useTheme();
  const [unread, setUnread] = useState(4);
  const [variant, setVariant] = useState<BottomBarVariant>('default');

  const routes = useMemo<BottomNavigationRoute[]>(
    () => [
      {
        key: 'home',
        label: 'Главная',
        iconName: 'home-outline',
        activeIconName: 'home',
        renderScene: ({ jumpTo }) => <HomeScene jumpTo={jumpTo} />,
      },
      {
        key: 'search',
        label: 'Поиск',
        iconName: 'magnify',
        renderScene: () => <SearchScene />,
      },
      {
        key: 'messages',
        label: 'Чаты',
        iconName: 'chat-outline',
        activeIconName: 'chat',
        badge: unread,
        renderScene: () => (
          <MessagesScene unread={unread} onClearUnread={() => setUnread(0)} />
        ),
      },
      {
        key: 'profile',
        label: 'Профиль',
        iconName: 'account-outline',
        activeIconName: 'account',
        renderScene: ({ jumpTo }) => <ProfileScene jumpTo={jumpTo} />,
      },
    ],
    [unread],
  );

  return (
    <LivePreview
      title="Нижняя навигация с сохранением состояния"
      description="Попробуйте увеличить счётчик на «Главной» или ввести текст в «Поиске», затем переключите вкладку."
    >
      <View style={styles.col}>
        <ButtonGroup
          buttons={[
            { title: 'Default bar', onPress: () => setVariant('default') },
            { title: 'Floating bar', onPress: () => setVariant('floating') },
          ]}
          selectedIndex={variant === 'default' ? 0 : 1}
        />

        <View style={[styles.phoneMock, { borderColor: theme.colors.divider }]}>
          <BottomNavigation
            routes={routes}
            defaultActiveKey="home"
            backBehavior="none"
            barProps={{ variant }}
          />
        </View>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    padding: 12,
    gap: 12,
  },
  phoneMock: {
    width: '100%',
    height: 340,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  sceneBox: {
    flex: 1,
    padding: 18,
    justifyContent: 'center',
    gap: 10,
  },
  sceneTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  sceneDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  counterText: {
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 4,
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 10,
  },
});
