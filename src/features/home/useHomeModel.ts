import { today } from '@/data';
import { useAppState, useSelectedCar } from '@/state';

import { buildHomeModel } from './logic';

export function useHomeModel() {
  const car = useSelectedCar();
  const carState = useAppState((s) => s.byCar[car.id]);
  return buildHomeModel(car, carState, today());
}
