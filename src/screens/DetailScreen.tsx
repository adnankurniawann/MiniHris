import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { jamMasuk, jamPulang, catatan } = route.params;

  return (
    <View style={{ padding: 24, gap: 8 }}>
      <Text>Jam masuk: {jamMasuk ?? '-'}</Text>
      <Text>Jam pulang: {jamPulang ?? '-'}</Text>
      <Text>Catatan: {catatan || '-'}</Text>
    </View>
  );
}
