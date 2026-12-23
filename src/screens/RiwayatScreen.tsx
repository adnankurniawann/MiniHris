import { FlatList, Pressable, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Riwayat'>;


const RIWAYAT = [
  { id: '1', tanggal: '2026-12-22', jamMasuk: '08.02.11', jamPulang: '17.05.40', catatan: 'WFH' },
  { id: '2', tanggal: '2026-12-21', jamMasuk: '08.15.03', jamPulang: '17.00.12', catatan: 'ban bocor' },
  { id: '3', tanggal: '2026-12-18', jamMasuk: '07.55.47', jamPulang: '17.10.05', catatan: '' },
];

export default function RiwayatScreen({ navigation }: Props) {
  return (
    <FlatList
      data={RIWAYAT}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
<Pressable
  style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ccc' }}
  onPress={() => navigation.navigate('Detail', {jamMasuk: item.jamMasuk, jamPulang: item.jamPulang, catatan: item.catatan, tanggal: item.tanggal})}
><Text>{item.tanggal}</Text>
<Text>{item.jamMasuk} sampai {item.jamPulang}</Text>
        </Pressable>
      )}
    />
  );
}