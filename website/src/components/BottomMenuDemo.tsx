import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  BottomMenu,
  Button,
  CheckBox,
  Slider,
  useTheme,
} from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function ActionSheetBottomMenuExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  return (
    <LivePreview
      title="Action Sheet (через проп items)"
      description="Выдвижное меню действий с иконками, описанием, destructive-пунктом и кнопкой отмены."
    >
      <View style={styles.col}>
        <Button
          title="Открыть меню действий"
          iconName="dots-horizontal"
          onPress={() => setVisible(true)}
        />
        {lastAction && (
          <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
            Выбрано:{' '}
            <Text style={{ color: theme.colors.text, fontWeight: '600' }}>
              {lastAction}
            </Text>
          </Text>
        )}

        <BottomMenu
          visible={visible}
          onClose={() => setVisible(false)}
          title="Действия с документом"
          subtitle="Отчёт_2026.pdf"
          showCancelButton
          items={[
            {
              key: 'share',
              title: 'Поделиться',
              description: 'Отправить ссылку или файл',
              iconName: 'share-variant-outline',
              onPress: () => setLastAction('Поделиться'),
            },
            {
              key: 'edit',
              title: 'Переименовать',
              iconName: 'pencil-outline',
              onPress: () => setLastAction('Переименовать'),
            },
            {
              key: 'copy',
              title: 'Копировать ссылку',
              iconName: 'link-variant',
              onPress: () => setLastAction('Копировать ссылку'),
            },
            {
              key: 'delete',
              title: 'Удалить документ',
              description: 'Действие нельзя отменить',
              iconName: 'trash-can-outline',
              destructive: true,
              onPress: () => setLastAction('Удалить документ'),
            },
          ]}
        />
      </View>
    </LivePreview>
  );
}

export function SelectableBottomMenuExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date');

  const label =
    sortBy === 'date'
      ? 'По дате изменения'
      : sortBy === 'name'
        ? 'По названию (А–Я)'
        : 'По размеру файла';

  return (
    <LivePreview
      title="Выбор опции (<BottomMenu.Item />)"
      description="Подсвечивает активный пункт и показывает галочку справа."
    >
      <View style={styles.col}>
        <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
          Сортировка:{' '}
          <Text style={{ color: theme.colors.text, fontWeight: '700' }}>
            {label}
          </Text>
        </Text>
        <Button
          title="Выбрать сортировку"
          mode="outlined"
          iconName="sort"
          onPress={() => setVisible(true)}
        />

        <BottomMenu
          visible={visible}
          onClose={() => setVisible(false)}
          title="Сортировка"
        >
          <BottomMenu.Item
            title="По дате изменения"
            iconName="clock-outline"
            selected={sortBy === 'date'}
            divider
            onPress={() => setSortBy('date')}
          />
          <BottomMenu.Item
            title="По названию (А–Я)"
            iconName="sort-alphabetical-ascending"
            selected={sortBy === 'name'}
            divider
            onPress={() => setSortBy('name')}
          />
          <BottomMenu.Item
            title="По размеру файла"
            iconName="harddisk"
            selected={sortBy === 'size'}
            onPress={() => setSortBy('size')}
          />
        </BottomMenu>
      </View>
    </LivePreview>
  );
}

export function CustomContentBottomMenuExample() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [maxPrice, setMaxPrice] = useState(500);

  return (
    <LivePreview
      title="Произвольное содержимое (Фильтры)"
      description="Внутрь BottomMenu можно поместить любые компоненты: чекбоксы, слайдеры, формы."
    >
      <View style={styles.col}>
        <Button
          title={`Фильтры (до ${maxPrice} $)`}
          iconName="tune"
          onPress={() => setVisible(true)}
        />

        <BottomMenu
          visible={visible}
          onClose={() => setVisible(false)}
          title="Фильтры поиска"
          subtitle={`Макс. цена: ${maxPrice} $`}
          backgroundGradient={theme.colors.gradient.colorPrimary}
          gradientStart={{ x: 0, y: 0 }}
          gradientEnd={{ x: 1, y: 1 }}
          headerRight={
            <Button
              title="Сброс"
              mode="text"
              onPress={() => {
                setOnlyAvailable(false);
                setMaxPrice(1000);
              }}
            />
          }
          contentStyle={styles.filterContent}
        >
          <CheckBox
            label="Только в наличии"
            checked={onlyAvailable}
            onPress={() => setOnlyAvailable((v) => !v)}
          />
          <View style={styles.sliderBlock}>
            <Text style={[styles.sliderLabel, { color: theme.colors.text }]}>
              Цена до: {maxPrice} $
            </Text>
            <Slider
              value={maxPrice}
              min={100}
              max={1000}
              step={50}
              onChange={setMaxPrice}
            />
          </View>
          <Button title="Применить" onPress={() => setVisible(false)} />
        </BottomMenu>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    padding: 14,
    alignItems: 'center',
    gap: 10,
  },
  note: {
    fontSize: 13,
  },
  filterContent: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 16,
  },
  sliderBlock: {
    gap: 6,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
