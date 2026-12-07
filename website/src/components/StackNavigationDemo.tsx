import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BottomNavigation,
  BottomNavigationRoute,
  Button,
  StackNavigation,
  StackScreenProps,
  useNavigation,
  useRoute,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

type DemoStackParamList = {
  MainTabs: undefined;
  BookDetails: { bookId: number; title: string };
  PlayerModal: { title: string };
  Settings: { section?: string } | undefined;
};

function LibraryTabScene() {
  const { theme } = useTheme();
  const navigation = useNavigation<DemoStackParamList>();
  const [counter, setCounter] = useState(0);

  return (
    <View style={styles.scene}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Библиотека
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>
        Счётчик ({counter}) сохранится после перехода на другой экран и возврата назад.
      </Text>
      <View style={styles.gap}>
        <Button
          title="Открыть «Дюна» (slide)"
          iconName="book-open-variant"
          onPress={() =>
            navigation.navigate('BookDetails', { bookId: 1, title: 'Дюна' })
          }
        />
        <Button
          title="Открыть плеер (modal)"
          mode="outlined"
          iconName="play-circle-outline"
          onPress={() =>
            navigation.navigate('PlayerModal', { title: 'Глава 1: Арракис' })
          }
        />
        <Button
          title={`+1 к счётчику (${counter})`}
          mode="text"
          onPress={() => setCounter((c) => c + 1)}
        />
      </View>
    </View>
  );
}

function QuickSettingsTabScene() {
  const { theme } = useTheme();
  const navigation = useNavigation<DemoStackParamList>();

  return (
    <View style={styles.scene}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Быстрые настройки
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>
        Из любой вкладки BottomNavigation можно открыть экран из StackNavigation.
      </Text>
      <Button
        title="Настройки аудио"
        iconName="cog-outline"
        onPress={() => navigation.navigate('Settings', { section: 'Аудио' })}
      />
    </View>
  );
}

function MainTabsScreen() {
  const routes = useMemo<BottomNavigationRoute[]>(
    () => [
      {
        key: 'library',
        label: 'Библиотека',
        iconName: 'bookshelf',
        renderScene: () => <LibraryTabScene />,
      },
      {
        key: 'quick',
        label: 'Настройки',
        iconName: 'tune',
        renderScene: () => <QuickSettingsTabScene />,
      },
    ],
    [],
  );

  return (
    <BottomNavigation
      routes={routes}
      defaultActiveKey="library"
      backBehavior="none"
    />
  );
}

function BookDetailsScreen({
  route,
  navigation,
}: StackScreenProps<DemoStackParamList, 'BookDetails'>) {
  const { theme } = useTheme();
  const { bookId, title } = route.params;

  return (
    <View style={styles.scene}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        {title} (#{bookId})
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>
        Открыт поверх BottomNavigation с анимацией slide и кнопкой «Назад».
      </Text>
      <View style={styles.gap}>
        <Button
          title="Слушать (modal)"
          iconName="headphones"
          onPress={() =>
            navigation.navigate('PlayerModal', { title: `${title} — Глава 1` })
          }
        />
        <Button
          title="Открыть настройки"
          mode="outlined"
          onPress={() => navigation.push('Settings', { section: 'Чтение' })}
        />
        <Button
          title="Сменить заголовок шапки"
          mode="text"
          onPress={() => navigation.setOptions({ title: `${title} ★` })}
        />
      </View>
    </View>
  );
}

function PlayerModalScreen() {
  const { theme } = useTheme();
  const route = useRoute<DemoStackParamList, 'PlayerModal'>();
  const navigation = useNavigation<DemoStackParamList>();

  return (
    <View style={styles.scene}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        {route.params.title}
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>
        Экран открыт с animation=&quot;modal&quot; (выезд снизу вверх).
      </Text>
      <View style={styles.gap}>
        <Button title="Закрыть (goBack)" onPress={() => navigation.goBack()} />
        <Button
          title="В самое начало (popToTop)"
          mode="outlined"
          onPress={() => navigation.popToTop()}
        />
      </View>
    </View>
  );
}

function SettingsScreen({
  route,
  navigation,
}: StackScreenProps<DemoStackParamList, 'Settings'>) {
  const { theme } = useTheme();

  return (
    <View style={styles.scene}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Раздел: {route.params?.section ?? 'Общие'}
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>
        Параметры опциональны и строго типизированы через ParamList.
      </Text>
      <View style={styles.gap}>
        <Button title="Назад" onPress={() => navigation.goBack()} />
        <Button
          title="На главный экран (popToTop)"
          mode="outlined"
          onPress={() => navigation.popToTop()}
        />
      </View>
    </View>
  );
}

export function BasicStackNavigationExample() {
  const { theme } = useTheme();

  return (
    <LivePreview
      title="StackNavigation + BottomNavigation"
      description="Полноценная стековая навигация с типизированными параметрами, анимациями slide / modal / fade и сохранением состояния."
    >
      <View style={styles.wrap}>
        <View style={[styles.phoneMock, { borderColor: theme.colors.divider }]}>
          <StackNavigation<DemoStackParamList>
            initialRouteName="MainTabs"
            handleHardwareBack={false}
            screens={{
              MainTabs: {
                component: MainTabsScreen,
                options: { headerShown: false },
              },
              BookDetails: {
                component: BookDetailsScreen,
                options: ({ route }) => ({
                  title: route.params.title,
                  animation: 'slide',
                }),
              },
              PlayerModal: {
                component: PlayerModalScreen,
                options: {
                  title: 'Плеер',
                  animation: 'modal',
                },
              },
              Settings: {
                component: SettingsScreen,
                options: {
                  title: 'Настройки',
                  animation: 'fade',
                },
              },
            }}
          />
        </View>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    padding: 12,
  },
  phoneMock: {
    width: '100%',
    height: 390,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  scene: {
    flex: 1,
    padding: 18,
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 4,
  },
  gap: {
    gap: 8,
  },
});
