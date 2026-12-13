import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, typography } from '@/theme';

/** Tymczasowy ekran – agent podmienia eksport w features/<nazwa>/ po zbudowaniu właściwego. */
export function Placeholder({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <SafeAreaView style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.note}>Ekran w budowie</Text>
      <View style={styles.extra}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, padding: spacing.md },
  title: { ...typography.title, color: colors.textPrimary, marginTop: spacing.lg },
  note: { ...typography.caption, color: colors.textTertiary, marginTop: spacing.xxs },
  extra: { marginTop: spacing.lg },
});
