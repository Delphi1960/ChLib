import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Button, Card, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

const COVER_URI =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=70';

export function CardVariantsExample() {
  const { theme } = useTheme();

  return (
    <LivePreview
      title="Варианты оформления (variant)"
      description="elevated (с тенью), outlined (с рамкой) и filled (с мягкой заливкой)."
    >
      <View style={styles.col}>
        <Card
          variant="elevated"
          title="Elevated (по умолчанию)"
          subtitle="Мягкая тень и автоматическая адаптация под тему"
        >
          <Card.Content>
            <Text style={{ color: theme.colors.card.content }}>
              Подходит для выделения ключевых блоков контента.
            </Text>
          </Card.Content>
        </Card>

        <Card variant="outlined" title="Outlined" subtitle="Аккуратная рамка без тени">
          <Card.Content>
            <Text style={{ color: theme.colors.card.content }}>
              Хорошо смотрится в списках и формах.
            </Text>
          </Card.Content>
        </Card>

        <Card variant="filled" title="Filled" subtitle="Контрастная заливка фона">
          <Card.Content>
            <Text style={{ color: theme.colors.card.content }}>
              Выделяет вторичный или информационный блок без обводки.
            </Text>
          </Card.Content>
        </Card>
      </View>
    </LivePreview>
  );
}

export function ComposedCardExample() {
  const { theme } = useTheme();
  const [liked, setLiked] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  return (
    <LivePreview
      title="Составная карточка"
      description="Card.Cover + Card.Header + Card.Content + Card.Actions."
    >
      <View style={styles.col}>
        <Card variant="elevated">
          <Card.Cover
            source={{ uri: COVER_URI }}
            height={170}
            overlay={
              <View style={styles.coverBadge}>
                <Badge backgroundColor="#16A34A">Новинка</Badge>
              </View>
            }
          />
          <Card.Header
            title="Горный маршрут"
            subtitle="Альпы · 14 км · 4 часа"
            iconName="image-filter-hdr"
            right={
              <Button
                mode="icon"
                iconName={liked ? 'heart' : 'heart-outline'}
                iconColor={liked ? '#EF4444' : theme.colors.icon}
                iconSize={24}
                onPress={() => setLiked((v) => !v)}
              />
            }
            divider
          />
          <Card.Content>
            <Text style={[styles.bodyText, { color: theme.colors.card.content }]}>
              Живописная тропа через сосновый лес к высокогорному озеру. Подходит для однодневной прогулки.
            </Text>
          </Card.Content>
          <Card.Actions divider align="between">
            <Button
              title="Поделиться"
              mode="text"
              iconName="share-variant-outline"
              onPress={() => setNote('Ссылка скопирована')}
            />
            <Button
              title="Открыть"
              iconName="arrow-right"
              iconPosition="right"
              onPress={() => setNote('Маршрут открыт')}
            />
          </Card.Actions>
        </Card>
        {note && (
          <Text style={[styles.note, { color: theme.colors.secondaryText }]}>
            {note}
          </Text>
        )}
      </View>
    </LivePreview>
  );
}

export function InteractiveCardExample() {
  const [tapCount, setTapCount] = useState(0);

  return (
    <LivePreview
      title="Интерактивная карточка (onPress)"
      description="При передаче onPress вся карточка становится кликабельной с плавным откликом."
    >
      <View style={styles.col}>
        <Card variant="outlined" onPress={() => setTapCount((c) => c + 1)}>
          <Card.Header
            title="Нажми на карточку"
            subtitle={`Нажатий: ${tapCount}`}
            iconName="gesture-tap"
            right={<Badge>{tapCount > 0 ? tapCount : undefined}</Badge>}
          />
        </Card>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  col: {
    width: '100%',
    padding: 14,
    gap: 12,
  },
  coverBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  note: {
    fontSize: 13,
    textAlign: 'center',
  },
});
