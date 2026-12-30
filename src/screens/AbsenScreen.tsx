import {
  Button,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AttendanceCard from '../components/AttendanceCard';
import { useAttendance } from '../hooks/useAttendance';
import type { RootStackParamList } from '../types';
import { simpanShiftContoh } from '../shift';

type Props = NativeStackScreenProps<RootStackParamList, 'Absen'>;

export default function AbsenScreen({ navigation }: Props) {
  const { tanggal, status, jamMasuk, jamPulang, catatan, ubahCatatan, absen } =
    useAttendance();

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView
        contentContainerStyle={styles.isi}
        keyboardShouldPersistTaps="handled"
      >
        <AttendanceCard
          tanggal={tanggal}
          status={status}
          jamMasuk={jamMasuk}
          jamPulang={jamPulang}
        />
        <TextInput
          style={styles.input}
          placeholder="Catatan (WFH, alasan telat)"
          value={catatan}
          onChangeText={ubahCatatan}
        />
        <Button
          title={jamMasuk ? 'Absen Pulang' : 'Absen Masuk'}
          onPress={absen}
          disabled={jamPulang !== null}
        />
        <Button
          title="Lihat Detail"
          onPress={() =>
            navigation.navigate('Detail', {
              jamMasuk,
              jamPulang,
              catatan,
              tanggal,
            })
          }
        />
        <Button
          title="Lihat Riwayat"
          onPress={() => navigation.navigate('Riwayat')}
        />
        <Button
          title="Ajukan Cuti"
          onPress={() => navigation.navigate('Cuti')}
        />
        <Button
          title="Daftar Karyawan"
          onPress={() => navigation.navigate('Karyawan')}
        />
        <Button title="Simpan Shift" onPress={simpanShiftContoh} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  isi: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
});
