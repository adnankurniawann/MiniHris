import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { bacaRiwayat, type Absen } from '../riwayat';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Riwayat'>;

export default function RiwayatScreen({ navigation }: Props) {
  const [riwayat, setRiwayat] = useState<Absen[]>([]);

  useEffect(() => {
    bacaRiwayat().then(setRiwayat);
  }, []);

  return (
    <FlatList
      data={riwayat}
      keyExtractor={item => item.tanggal}
      ListEmptyComponent={
        <Text style={{ padding: 16 }}>Belum ada riwayat</Text>
      }
      renderItem={({ item }) => (
        <Pressable
          style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ccc' }}
          onPress={() => navigation.navigate('Detail', item)}
        >
          <Text>{item.tanggal}</Text>
          <Text>
            {item.jamMasuk} sampai {item.jamPulang ?? '-'}
          </Text>
        </Pressable>
      )}
    />
  );
}
