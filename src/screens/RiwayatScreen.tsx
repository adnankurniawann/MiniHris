import { FlatList, Text, View } from 'react-native';

const RIWAYAT = [
  { id: '1', tanggal: '2026-12-22', jamMasuk: '08.02.11', jamPulang: '17.05.40', catatan: 'WFH' },
  { id: '2', tanggal: '2026-12-21', jamMasuk: '08.15.03', jamPulang: '17.00.12', catatan: 'ban bocor' },
  { id: '3', tanggal: '2026-12-18', jamMasuk: '07.55.47', jamPulang: '17.10.05', catatan: '' },
];

export default function RiwayatScreen() {
  return (
    <FlatList
      data={RIWAYAT}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ccc' }}>
          <Text>{item.tanggal}</Text>
          <Text>{item.jamMasuk} sampai {item.jamPulang}</Text>
        </View>
      )}
    />
  );
}