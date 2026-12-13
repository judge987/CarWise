import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Car, Part, PurchaseOption } from '@/types';
import { formatPriceRange } from '@/utils/format';
import { colors, durations, layout, radius, spacing, typography } from '@/theme';

export interface WhereToBuySheetProps {
  part: Part;
  car: Pick<Car, 'model' | 'version' | 'year'>;
  /** Opcje zakupu – równorzędne, w kolejności z danych (bez wyróżnienia graficznego). */
  options: PurchaseOption[];
}

/** Treść arkusza „Gdzie kupić”: część + dopasowanie do auta + 3 równorzędne opcje. Bez koszyka i cen. */
export function WhereToBuySheet({ part, car, options }: WhereToBuySheetProps) {
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const open = (option: PurchaseOption) => {
    setHighlighted(option.id);
    void Haptics.selectionAsync();
    setTimeout(() => {
      setHighlighted(null);
      Linking.openURL(option.url).catch(() => {
        Alert.alert('Nie udało się otworzyć przeglądarki', option.url);
      });
    }, durations.fast);
  };

  return (
    <View>
      <Text style={styles.title}>{part.name}</Text>
      <Text style={styles.fits}>
        pasuje do: {car.model} {car.version} {car.year}
      </Text>
      {part.context ? <Text style={styles.context}>{part.context}</Text> : null}
      <Text style={styles.price}>Orientacyjnie: {formatPriceRange(part.price)}</Text>

      <Text style={styles.section}>Gdzie kupić</Text>
      <View>
        {options.map((option, i) => (
          <View key={option.id}>
            {i > 0 && <View style={styles.separator} />}
            <Pressable
              onPress={() => open(option)}
              accessibilityRole="link"
              accessibilityHint="Otworzy się w przeglądarce"
              style={({ pressed }) => [styles.row, (pressed || highlighted === option.id) && styles.rowActive]}
            >
              <View style={styles.rowText}>
                <Text style={styles.name}>{option.name}</Text>
                <Text style={styles.description}>{option.description}</Text>
              </View>
              <Ionicons name="open-outline" size={20} color={colors.textTertiary} />
            </Pressable>
          </View>
        ))}
      </View>
      <Text style={styles.note}>Otworzy się w przeglądarce</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.textPrimary },
  fits: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xxs },
  context: { ...typography.caption, color: colors.textTertiary, marginTop: spacing.xxs },
  price: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs },
  section: { ...typography.sectionTitle, color: colors.textTertiary, marginTop: spacing.lg, marginBottom: spacing.xs },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
  row: {
    minHeight: layout.touchSos,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.md,
  },
  rowActive: { backgroundColor: colors.accentSoft },
  rowText: { flex: 1 },
  name: { ...typography.body, color: colors.textPrimary },
  description: { ...typography.caption, color: colors.textSecondary },
  note: { ...typography.caption, color: colors.textTertiary, marginTop: spacing.sm },
});
