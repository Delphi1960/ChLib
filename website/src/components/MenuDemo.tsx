import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, Menu, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

type SortMode = 'name' | 'date' | 'size';
type BookStatus = 'new' | 'open' | 'done';


const showAction = (label: string) => {
  Alert.alert('Выбран пункт', label);
};


function BasicMenuContent() {
  const { theme } = useTheme();
  const [topLeftVisible, setTopLeftVisible] = useState(false);
  const [topRightVisible, setTopRightVisible] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('name');


  return (
    <View style={styles.col}>
      <View style={styles.edgeRow}>
        <Menu
          visible={topLeftVisible}
          onDismiss={() => setTopLeftVisible(false)}
          anchor={
            <Button
              title="Действия"
              iconName="dots-vertical"
              onPress={() => setTopLeftVisible(true)}
            />
          }
        >
          <Menu.Item
            title="Редактировать"
            leadingIcon="pencil-outline"
            onPress={() => { }}
          />
          <Menu.Item
            title="Дублировать"
            leadingIcon="content-copy"
            onPress={() => { }}
          />
          <Menu.Item
            title="Поделиться"
            leadingIcon="share-variant-outline"
            showDivider
            onPress={() => { }}
          />
          <Menu.Item
            title="Архив (недоступно)"
            leadingIcon="archive-outline"
            disabled
          />
          <Menu.Item
            title="Удалить"
            leadingIcon="delete-outline"
            destructive
            onPress={() => { }}
          />
        </Menu>

        <Menu
          visible={topRightVisible}
          onDismiss={() => setTopRightVisible(false)}
          anchor={
            <Button
              title="Сортировка"
              mode="outlined"
              iconName="sort"
              onPress={() => setTopRightVisible(true)}
            />
          }
        >
          <Menu.Item
            title="По имени"
            leadingIcon="sort-alphabetical-ascending"
            trailingIcon={sortMode === 'name' ? 'check' : undefined}
            trailingIconColor={theme.colors.primary}
            onPress={() => setSortMode('name')}
          />
          <Menu.Item
            title="По дате"
            leadingIcon="calendar-outline"
            trailingIcon={sortMode === 'date' ? 'check' : undefined}
            trailingIconColor={theme.colors.primary}
            onPress={() => setSortMode('date')}
          />
          <Menu.Item
            title="По размеру"
            leadingIcon="database-outline"
            trailingIcon={sortMode === 'size' ? 'check' : undefined}
            trailingIconColor={theme.colors.primary}
            onPress={() => setSortMode('size')}
          />
        </Menu>
      </View>
    </View>
  );
}

export function BasicMenuExample() {
  return (
    <LivePreview
      title="1. Выпадение вниз и выравнивание по краям"
      description="Левая кнопка открывает меню слева направо, правая автоматически прижимается к правому краю экрана."
    >
      <BasicMenuContent />
    </LivePreview>
  );
}

function GroupedMenuContent() {
  const [visible, setVisible] = useState(false);
  const [groupedVisible, setGroupedVisible] = useState(false);
  const [bookStatus, setBookStatus] = useState<BookStatus>('new');

  return (
    // <Menu
    //   visible={visible}
    //   onDismiss={() => setVisible(false)}
    //   position="center"
    //   title="Действия с файлом"
    //   anchor={
    //     <Button
    //       mode="outlined"
    //       title="Меню с группами"
    //       iconName="menu"
    //       onPress={() => setVisible(true)}
    //     />
    //   }
    // >
    //   <Menu.Group title="Основные" bordered showDividers>
    //     <Menu.Item title="Переименовать" leadingIcon="pencil-outline" onPress={() => { }} />
    //     <Menu.Item title="Поделиться" leadingIcon="share-variant-outline" onPress={() => { }} />
    //   </Menu.Group>
    //   <Menu.Group title="Опасная зона" bordered>
    //     <Menu.Item title="Удалить" leadingIcon="delete-outline" destructive onPress={() => { }} />
    //   </Menu.Group>
    // </Menu>
    <>
      <Button
        title="Меню книги (по центру)"
        iconName="book-open-variant"
        onPress={() => setGroupedVisible(true)}
      />

      <Menu
        visible={groupedVisible}
        onDismiss={() => setGroupedVisible(false)}
        anchor={false}
        title="Принцип оборотня"
      >
        <Menu.Group title="Изменить статус книги" showDividers>
          <Menu.Item
            title="Новая"
            leadingIcon="book-plus-outline"
            selected={bookStatus === 'new'}
            onPress={() => setBookStatus('new')}
          />
          <Menu.Item
            title="Открытая"
            leadingIcon="book-open-page-variant-outline"
            selected={bookStatus === 'open'}
            onPress={() => setBookStatus('open')}
          />
          <Menu.Item
            title="Прослушанная"
            leadingIcon="book-check-outline"
            selected={bookStatus === 'done'}
            onPress={() => setBookStatus('done')}
          />
        </Menu.Group>

        <Menu.Group title="Действия" showDividers>
          <Menu.Item
            title="Добавить в плейлист"
            leadingIcon="playlist-plus"
            onPress={() => showAction('Добавить в плейлист')}
          />
          <Menu.Item
            title="Найти обложку в интернете"
            leadingIcon="image-search-outline"
            onPress={() => showAction('Найти обложку')}
          />
          <Menu.Item
            title="Сбросить обложку"
            leadingIcon="image-off-outline"
            destructive
            onPress={() => showAction('Сбросить обложку')}
          />
        </Menu.Group>

        <Menu.Group>
          <Menu.Item
            title="Удалить книгу"
            leadingIcon="skull-outline"
            destructive
            onPress={() => showAction('Удалить книгу')}
          />
        </Menu.Group>

        <View style={styles.closeBtnWrap}>
          <Button
            title="Закрыть"
            iconName="check-all"
            onPress={() => setGroupedVisible(false)}
          />
        </View>
      </Menu>
    </>
  );
}

export function GroupedMenuExample() {
  return (
    <LivePreview
      title="2. Большое меню по центру экрана (anchor={false})"
      description="При anchor={false} (или без anchor) меню открывается по центру экрана с затемнением фона — удобно для больших меню с группами."
    >
      <GroupedMenuContent />
    </LivePreview>
  );
}

function AncorMenuContent() {
  const { theme } = useTheme();
  const [touchVisible, setTouchVisible] = useState(false);
  const [touchPoint, setTouchPoint] = useState<{ x: number; y: number } | null>(null);

  const handleAreaPress = (e: { nativeEvent?: { clientX?: number; clientY?: number; pageX?: number; pageY?: number } }) => {
    const native = e?.nativeEvent;
    const x = typeof native?.clientX === 'number' ? native.clientX : native?.pageX ?? 0;
    const y = typeof native?.clientY === 'number' ? native.clientY : native?.pageY ?? 0;
    setTouchPoint({ x, y });
    setTouchVisible(true);
  };

  return (
    <View style={{ width: '100%' }}>
      <Pressable
        onPress={handleAreaPress}
        style={[
          styles.touchArea,
          {
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.divider,
          },
        ]}
      >
        <Text style={[styles.touchText, { color: theme.colors.secondaryText }]}>
          Нажмите в любой точке этой области{'\n'}(верх, низ, левый или правый край)
        </Text>
      </Pressable>

      <Menu
        visible={touchVisible}
        onDismiss={() => setTouchVisible(false)}
        anchor={touchPoint}
      >
        <Menu.Item
          title="Создать заметку"
          titleStyle={{ fontSize: 18, color: 'blue' }}
          leadingIcon="note-plus-outline"
          onPress={() => showAction('Создать заметку')}
        />
        <Menu.Item
          title="Вставить из буфера обмена"
          leadingIcon="clipboard-text-outline"
          onPress={() => showAction('Вставить')}
        />
        <Menu.Item
          title="Свойства"
          leadingIcon="information-outline"
          onPress={() => showAction('Свойства')}
        />
        <Menu.Item
          title="Удалить"
          destructive
          leadingIcon="delete-circle"
          onPress={() => showAction('Удалить')}
        />
      </Menu>
    </View>
  );
}

export function AncorMenuExample() {
  return (
    <LivePreview
      title="3. Открытие в точке касания (openAtTouchPoint)"
      description="Нажмите в любом месте области ниже — Menu откроется прямо в точке клика/касания."
    >
      <AncorMenuContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    alignItems: 'center',
    gap: 10,
  },
  edgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
  },
  closeBtnWrap: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 6,
    alignItems: 'center',
  },
  touchArea: {
    height: 180,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  touchText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },

});
