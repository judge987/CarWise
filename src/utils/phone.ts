import { Alert, Linking } from 'react-native';

/** Otwiera telefon z numerem; gdy się nie da – pokazuje numer do wybrania ręcznie. */
export function callNumber(number: string) {
  Linking.openURL(`tel:${number.replace(/[^\d+]/g, '')}`).catch(() => {
    Alert.alert('Nie udało się otworzyć telefonu', `Wybierz numer ręcznie: ${number}`);
  });
}
