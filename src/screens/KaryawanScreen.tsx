import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import { ambilKaryawan, type Karyawan } from '../api';

export default function KaryawanScreen() {
  const [karyawan, setKaryawan] = useState<Karyawan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const muat = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setKaryawan(await ambilKaryawan());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
        <Text style={{ textAlign: 'center' }}>Gagal memuat data</Text>
        <Button title="Coba Lagi" onPress={muat} />
      </View>
    );
  }

  return (
    <FlatList
      data={karyawan}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => (
        <View
          style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ccc' }}
        >
          <Text>{item.name}</Text>
          <Text>{item.email}</Text>
        </View>
      )}
    />
  );
}
