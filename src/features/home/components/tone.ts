import { colors } from '@/theme';

import type { CardKind, DeadlineState } from '../logic';

export const toneColor: Record<CardKind, string> = {
  overdue: colors.status.overdue,
  anomaly: colors.status.anomaly,
  dueSoon: colors.status.dueSoon,
  ok: colors.status.ok,
  onboarding: colors.status.neutral,
};

export const deadlineColor: Record<DeadlineState, string> = {
  overdue: colors.status.overdue,
  dueSoon: colors.status.dueSoon,
  far: colors.textTertiary,
  estimated: colors.status.neutral,
};
