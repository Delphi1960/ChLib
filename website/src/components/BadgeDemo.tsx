import React from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';
import { Badge, Icon, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';
import scullImg from '../assets/scull.png';

export function BasicBadgeExample() {
  return (
    <LivePreview>
      <View style={styles.row}>
        <Badge>{3}</Badge>
        <Badge>{42}</Badge>
        <Badge maxCount={99}>{150}</Badge>
        <Badge backgroundColor="#10b981">NEW</Badge>
        <Badge size={18} backgroundColor="#f59e0b" />
      </View>
    </LivePreview>
  );
}

export function IconWithBadgeExample() {
  const { theme } = useTheme();
  return (
    <LivePreview>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Icon name="bell-outline" size={30} />
          <Badge size={18} style={styles.cornerBadge}>
            {5}
          </Badge>
        </View>
        <View style={styles.iconWrap}>
          <Icon name="email-outline" size={30} />
          <Badge size={18} maxCount={99} backgroundColor="#3b82f6" style={styles.cornerBadge}>
            {128}
          </Badge>
        </View>

        <View style={styles.iconWrap}>
          <Icon name="account-circle-outline" size={32} />
          <Badge size={16} backgroundColor="#22c55e" style={styles.dotBadge} />
        </View>

        <View style={styles.iconWrap}>
          <Badge size={50} backgroundColor="skyblue">
            <Image
              source={{ uri: scullImg }}
              style={{ width: 36, height: 27 }}
            />
          </Badge>
        </View>

        <View style={styles.iconWrap}>
          <Badge visible={true}>Visible</Badge>
        </View>

        <View style={styles.iconWrap}>
          <Badge visible={false}>Hidden</Badge>
          <Text style={{ color: theme.colors.secondaryText }}>(Здесь скрытый бейдж)</Text>
        </View>

      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    flexWrap: 'wrap',
  },
  iconWrap: {
    position: 'relative',
    padding: 4,
  },
  cornerBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
  },
  dotBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
  },
});
