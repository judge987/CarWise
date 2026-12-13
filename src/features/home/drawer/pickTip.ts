import { tips } from '@/data';
import type { Drivetrain, Tip } from '@/types';

/** Losowa wskazówka dla napędu; nigdy ta sama dwa razy z rzędu. */
export function pickTip(drivetrain: Drivetrain, previousId: string | null, random = Math.random): Tip {
  const pool = tips.filter((t) => (t.drivetrain === 'all' || t.drivetrain === drivetrain) && t.id !== previousId);
  return pool[Math.floor(random() * pool.length)];
}
