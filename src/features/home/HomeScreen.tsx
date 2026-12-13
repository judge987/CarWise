import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Link } from 'expo-router';
import { useRef } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Placeholder } from '@/components/Placeholder';
import { colors, radius, spacing, typography } from '@/theme';

// Placeholder ekranu Start + test bottom sheet (tik 03). Zastępuje go tik 05.
export default function HomeScreen() {
  const sheet = useRef<BottomSheetModal>(null);
  return (
    <Placeholder title="Start">
      {(['/sos', '/parts', '/mileage'] as const).map((href) => (
        <Link key={href} href={href} style={styles.link}>
          Otwórz {href}
        </Link>
      ))}
      <Pressable style={styles.button} onPress={() => sheet.current?.present()}>
        <Text style={styles.buttonText}>Test drawera</Text>
      </Pressable>
      <BottomSheetModal
        ref={sheet}
        backgroundStyle={{ backgroundColor: colors.surface }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}>
        <BottomSheetView style={styles.sheet}>
          <Text style={styles.sheetText}>Bottom sheet działa</Text>
        </BottomSheetView>
      </BottomSheetModal>
    </Placeholder>
  );
}

const styles = StyleSheet.create({
  link: { ...typography.body, color: colors.accent, paddingVertical: spacing.xs },
  button: {
    marginTop: spacing.md,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  buttonText: { ...typography.button, color: colors.onAccent },
  sheet: { padding: spacing.lg, paddingBottom: spacing.xxl },
  sheetText: { ...typography.body, color: colors.textPrimary },
});
