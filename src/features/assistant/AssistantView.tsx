import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cars, conversations, daysBetween, today } from '@/data';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';
import type { Conversation } from '@/types';

/** Wątek otwierany w widoku rozmowy; pozostałe to podgląd. */
const FULL_CONVERSATION_ID = conversations[0]?.id;

function relativeDate(iso: string): string {
  const d = daysBetween(iso, today());
  if (d <= 0) return 'dziś';
  if (d === 1) return 'wczoraj';
  if (d < 7) return `${d} dni temu`;
  const [y, m, day] = iso.split('-');
  return `${day}.${m}.${y}`;
}

function firstSentence(text: string): string {
  const m = text.match(/^.*?[.?!](\s|$)/);
  return (m ? m[0] : text).trim();
}

function carName(carId?: string): string | undefined {
  return cars.find((c) => c.id === carId)?.nickname;
}

export default function AssistantView() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = conversations.find((c) => c.id === openId);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      {open ? (
        <Animated.View key="thread" style={styles.flex} entering={FadeIn.duration(durations.base)} exiting={FadeOut.duration(durations.fast)}>
          <ThreadView conversation={open} onBack={() => setOpenId(null)} />
        </Animated.View>
      ) : (
        <Animated.View key="list" style={styles.flex} entering={FadeIn.duration(durations.base)} exiting={FadeOut.duration(durations.fast)}>
          <FlatList
            data={conversations}
            keyExtractor={(c) => c.id}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.title}>Asystent</Text>
                <Text style={styles.subtitle}>Twoje rozmowy o autach</Text>
              </View>
            }
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <ThreadRow
                conversation={item}
                interactive={item.id === FULL_CONVERSATION_ID}
                onPress={() => {
                  Haptics.selectionAsync();
                  setOpenId(item.id);
                }}
              />
            )}
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

function ThreadRow({ conversation, interactive, onPress }: { conversation: Conversation; interactive: boolean; onPress: () => void }) {
  const first = conversation.messages[0];
  const car = carName(conversation.carId);
  const meta = [car, relativeDate(conversation.updatedAt)].filter(Boolean).join(' · ');
  const content = (
    <>
      <View style={styles.rowTop}>
        <Text style={styles.rowTitle} numberOfLines={2}>
          {conversation.title}
        </Text>
        {interactive && <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textTertiary} />}
      </View>
      {first && (
        <Text style={styles.rowPreview} numberOfLines={2}>
          {firstSentence(first.text)}
        </Text>
      )}
      <Text style={styles.rowMeta}>{interactive ? meta : `${meta} · podgląd`}</Text>
    </>
  );

  if (!interactive) {
    return <View style={styles.row}>{content}</View>;
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint="Otwiera rozmowę"
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      {content}
    </Pressable>
  );
}

function ThreadView({ conversation, onBack }: { conversation: Conversation; onBack: () => void }) {
  const car = carName(conversation.carId);
  return (
    <View style={styles.flex}>
      <View style={styles.threadHeader}>
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Wróć do listy rozmów" style={styles.back} hitSlop={spacing.xs}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.accent} />
          <Text style={styles.backText}>Rozmowy</Text>
        </Pressable>
        <Text style={styles.threadTitle} numberOfLines={2}>
          {conversation.title}
        </Text>
        <Text style={styles.rowMeta}>{[car, relativeDate(conversation.updatedAt)].filter(Boolean).join(' · ')}</Text>
      </View>

      <ScrollView style={styles.flex} contentContainerStyle={styles.messages}>
        {conversation.messages.map((m) =>
          m.role === 'user' ? (
            <View key={m.id} style={[styles.bubble, styles.bubbleUser]}>
              <Text style={styles.bubbleText}>{m.text}</Text>
            </View>
          ) : (
            <View key={m.id} style={styles.assistantBlock}>
              <Text style={styles.assistantLabel}>Asystent</Text>
              <View style={[styles.bubble, styles.bubbleAssistant]}>
                <Text style={styles.bubbleText}>{m.text}</Text>
              </View>
            </View>
          ),
        )}
      </ScrollView>

      <View style={styles.composer}>
        <View style={styles.composerField} accessibilityState={{ disabled: true }}>
          <Text style={styles.composerPlaceholder}>Napisz do asystenta</Text>
          <MaterialCommunityIcons name="send" size={20} color={colors.textTertiary} />
        </View>
        <Text style={styles.composerNote}>Pełny czat – w kolejnej wersji</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  listContent: { paddingHorizontal: layout.screenPadding, paddingBottom: spacing.lg },
  header: { marginTop: spacing.lg, marginBottom: spacing.md, gap: spacing.xxs },
  title: { ...typography.title, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  separator: { height: 1, backgroundColor: colors.border },
  row: { paddingVertical: spacing.sm, paddingHorizontal: spacing.xs, gap: spacing.xxs, minHeight: 56, borderRadius: radius.md },
  rowPressed: { backgroundColor: colors.surfaceRaised },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  rowTitle: { ...typography.bodyStrong, color: colors.textPrimary, flex: 1 },
  rowPreview: { ...typography.body, color: colors.textSecondary },
  rowMeta: { ...typography.caption, color: colors.textTertiary },
  threadHeader: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.sm,
    gap: spacing.xxs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: { flexDirection: 'row', alignItems: 'center', minHeight: layout.touchMin, alignSelf: 'flex-start', marginLeft: -spacing.xs },
  backText: { ...typography.button, color: colors.accent },
  threadTitle: { ...typography.title, color: colors.textPrimary },
  messages: { padding: layout.screenPadding, gap: spacing.sm },
  bubble: { maxWidth: '85%', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.lg },
  bubbleUser: { alignSelf: 'flex-end', backgroundColor: colors.accentSoft, borderBottomRightRadius: radius.sm },
  bubbleAssistant: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderBottomLeftRadius: radius.sm },
  bubbleText: { ...typography.body, color: colors.textPrimary },
  assistantBlock: { gap: spacing.xxs },
  assistantLabel: { ...typography.caption, color: colors.textTertiary, marginLeft: spacing.xs },
  composer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.xxs,
  },
  composerField: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.touchMin,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    opacity: 0.6,
  },
  composerPlaceholder: { ...typography.body, color: colors.textTertiary, flex: 1 },
  composerNote: { ...typography.caption, color: colors.textTertiary, textAlign: 'center' },
});
