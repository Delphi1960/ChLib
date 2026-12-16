import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon, Tabs } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicTabsExample() {
  const [index, setIndex] = useState(0);

  return (
    <LivePreview maxWidth={480} minHeight={140}>
      <View style={styles.wrapper}>
        <Tabs>
          <Tabs.Tab value={index} onChange={setIndex} scrollable={true}>
            <Tabs.Tab.Item
              title="Главная"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="home" family="material-community" size={20} color={index === 0 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Избранное"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="heart" family="material-community" size={20} color={index === 1 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Профиль"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="account" family="material-community" size={20} color={index === 2 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Настройки"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="cog" family="material-community" size={20} color={index === 3 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>
          </Tabs.Tab>

          {/* Свайпаемый контент (TabView) */}
          <Tabs.TabView value={index} onChange={setIndex}>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgBlue]}>
                <Text style={styles.pageText}>Главная страница 🏠</Text>
                <Text style={styles.pageSubtext}>
                  Свайпайте влево и вправо для переключения между вкладками.
                  Верхняя панель (Tab) синхронизируется с нижним экраном (TabView).
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgPink]}>
                <Text style={styles.pageText}>Экран Избранного ❤️</Text>
                <Text style={styles.pageSubtext}>
                  Здесь можно расположить список любимых элементов.
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgGreen]}>
                <Text style={styles.pageText}>Ваш Профиль 👤</Text>
                <Text style={styles.pageSubtext}>
                  Информация о пользователе и настройки аккаунта.
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgOrange]}>
                <Text style={styles.pageText}>Настройки приложения ⚙️</Text>
                <Text style={styles.pageSubtext}>
                  Регулировка различных параметров.
                </Text>
              </View>
            </Tabs.TabView.Item>

          </Tabs.TabView>
        </Tabs>
      </View>
    </LivePreview>
  );
}

export function ScrollableTabsExample() {
  const [index, setIndex] = useState(0);
  const categories = ['Все', 'Кнопки', 'Ввод', 'Навигация', 'Списки', 'Диалоги', 'Графика'];

  return (
    <LivePreview maxWidth={480}>
      <View style={styles.wrapper}>
        <Tabs.Tab value={index} onChange={setIndex} scrollable>
          {categories.map((cat) => (
            <Tabs.Tab.Item key={cat} title={cat} />
          ))}
        </Tabs.Tab>
      </View>
    </LivePreview>
  );
}

const LAZY_PAGES = ['День 1', 'День 2', 'День 3', 'День 4', 'День 5', 'День 6'];

function LazyPageContent({
  pageIndex,
  title,
  onMountChange,
}: {
  pageIndex: number;
  title: string;
  onMountChange: (idx: number, mounted: boolean) => void;
}) {
  useEffect(() => {
    onMountChange(pageIndex, true);
    return () => onMountChange(pageIndex, false);
  }, [pageIndex, onMountChange]);

  return (
    <View style={[styles.page, styles.lazyPage]}>
      <Text style={styles.pageText}>{title}</Text>
      <Text style={styles.pageSubtext}>
        Страница смонтирована и готова к отображению.
      </Text>
    </View>
  );
}

export function LazyTabsExample() {
  const [index, setIndex] = useState(0);
  const [unmountInactive, setUnmountInactive] = useState(true);
  const [mountedSet, setMountedSet] = useState<number[]>([]);

  const handleMountChange = React.useCallback((idx: number, mounted: boolean) => {
    setMountedSet((prev) => {
      if (mounted) {
        return prev.includes(idx) ? prev : [...prev, idx].sort((a, b) => a - b);
      }
      return prev.filter((item) => item !== idx);
    });
  }, []);

  return (
    <LivePreview maxWidth={480} minHeight={240}>
      <View style={styles.wrapper}>
        <View style={styles.controlsRow}>
          <Pressable
            onPress={() => setUnmountInactive((v) => !v)}
            style={[
              styles.toggleButton,
              unmountInactive && styles.toggleButtonActive,
            ]}
          >
            <Text
              style={[
                styles.toggleButtonText,
                unmountInactive && styles.toggleButtonTextActive,
              ]}
            >
              unmountInactive: {unmountInactive ? 'true' : 'false'}
            </Text>
          </Pressable>
          <Text style={styles.mountedInfo}>
            В памяти: [{mountedSet.map((i) => i + 1).join(', ')}]
          </Text>
        </View>

        <Tabs>
          <Tabs.Tab value={index} onChange={setIndex} scrollable>
            {LAZY_PAGES.map((title) => (
              <Tabs.Tab.Item key={title} title={title} />
            ))}
          </Tabs.Tab>

          <Tabs.TabView
            value={index}
            onChange={setIndex}
            lazy
            lazyPreloadDistance={1}
            unmountInactive={unmountInactive}
            renderLazyPlaceholder={(idx) => (
              <View style={[styles.page, styles.lazyPlaceholder]}>
                <Text style={styles.pageSubtext}>
                  Загрузка страницы {idx + 1}...
                </Text>
              </View>
            )}
          >
            {LAZY_PAGES.map((title, i) => (
              <Tabs.TabView.Item key={title}>
                <LazyPageContent
                  pageIndex={i}
                  title={title}
                  onMountChange={handleMountChange}
                />
              </Tabs.TabView.Item>
            ))}
          </Tabs.TabView>
        </Tabs>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  tabItemGap: {
    marginRight: 10,
  },
  activeText: {
    color: '#007AFF', // Подкрашиваем текст при активности
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    height: '100%'
  },
  pageText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  pageSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  bgBlue: {
    backgroundColor: '#E3F2FD',
  },
  bgPink: {
    backgroundColor: '#FCE4EC',
  },
  bgGreen: {
    backgroundColor: '#E8F5E9',
  },
  bgOrange: {
    backgroundColor: '#FFF3E0',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  toggleButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f5f5f5',
  },
  toggleButtonActive: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  toggleButtonText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#007AFF',
  },
  mountedInfo: {
    fontSize: 13,
    color: '#555',
  },
  lazyPage: {
    backgroundColor: '#EEF6FF',
    minHeight: 120,
  },
  lazyPlaceholder: {
    backgroundColor: '#F5F5F5',
    minHeight: 120,
  },
});
