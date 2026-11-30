import React, { memo, ReactNode } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Divider from "../Divider";
import { useTheme } from "../../theme/chlibTheme";

/**
 * Пропсы группы пунктов меню (`Menu.Group`).
 */
export interface MenuGroupProps {
  /**
   * Заголовок группы (отображается над рамкой группы, например «Действия»).
   */
  title?: string;

  /**
   * Стили текста заголовка группы.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Отображать ли скруглённую рамку вокруг пунктов группы.
   * @default true
   */
  bordered?: boolean;

  /**
   * Автоматически добавлять тонкий разделитель между пунктами внутри группы.
   * @default false
   */
  showDividers?: boolean;

  /**
   * Цвет разделителей внутри группы (при `showDividers={true}`).
   */
  dividerColor?: string;

  /**
   * Стили внешней обёртки группы (включая заголовок и отступы).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили внутреннего контейнера-рамки вокруг пунктов.
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Пункты меню (`Menu.Item`) внутри группы.
   */
  children: ReactNode;
}

/**
 * Группа пунктов выпадающего меню (`Menu.Group`) с опциональным заголовком,
 * скруглённой рамкой и автоматическими разделителями между пунктами.
 */
function MenuGroup({
  title,
  titleStyle,
  bordered = true,
  showDividers = false,
  dividerColor,
  style,
  containerStyle,
  children,
}: MenuGroupProps) {
  const { theme } = useTheme();
  const items = React.Children.toArray(children);

  return (
    <View style={[styles.wrapper, style]}>
      {title ? (
        <Text
          numberOfLines={1}
          style={[
            styles.title,
            { color: theme.colors.list.sectionTitle },
            titleStyle,
          ]}
        >
          {title}
        </Text>
      ) : null}

      <View
        style={[
          styles.container,
          bordered && [
            styles.bordered,
            { borderColor: theme.colors.list.border },
          ],
          containerStyle,
        ]}
      >
        {showDividers
          ? items.map((child, index) => (
              <React.Fragment key={index}>
                {child}
                {index < items.length - 1 ? (
                  <Divider
                    color={dividerColor ?? theme.colors.list.border}
                    height={StyleSheet.hairlineWidth}
                    style={styles.divider}
                  />
                ) : null}
              </React.Fragment>
            ))
          : children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingHorizontal: 10,
    marginVertical: 5,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    marginLeft: 4,
  },
  container: {
    width: "100%",
    overflow: "hidden",
  },
  bordered: {
    borderWidth: 1,
    borderRadius: 12,
  },
  divider: {
    marginHorizontal: 10,
    width: undefined,
  },
});

export default memo(MenuGroup);
