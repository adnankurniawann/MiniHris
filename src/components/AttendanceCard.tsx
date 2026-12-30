import { StyleSheet, Text, View } from 'react-native';

type Props = {
  tanggal: string;
  status: string;
  jamMasuk: string | null;
  jamPulang: string | null;
};

export default function AttendanceCard({
  tanggal,
  status,
  jamMasuk,
  jamPulang,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.tanggal}>{tanggal}</Text>
      <Text>Status: {status}</Text>
      <Text>Jam masuk: {jamMasuk ?? '-'}</Text>
      <Text>Jam pulang: {jamPulang ?? '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 16,
    gap: 4,
  },
  tanggal: { fontSize: 18, fontWeight: 'bold' },
});
