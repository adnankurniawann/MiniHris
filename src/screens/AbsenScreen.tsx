import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AttendanceCard from '../components/AttendanceCard';
import { bacaRiwayat, simpanAbsen, tanggalHariIni } from '../riwayat';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Absen'>;

export default function AbsenScreen({ navigation }: Props) {
  const [jamMasuk, setJamMasuk] = useState<string | null>(null);
  const [jamPulang, setJamPulang] = useState<string | null>(null);
  const [catatan, setCatatan] = useState('');

  const status = jamPulang ? 'Sudah pulang' : jamMasuk ? 'Sudah masuk' : 'Belum absen';

  const tanggal = tanggalHariIni();

  useEffect(() => {
    bacaRiwayat().then(riwayat => {
      const hariIni = riwayat.find(item => item.tanggal === tanggalHariIni());
      if (!hariIni) return;
      setJamMasuk(hariIni.jamMasuk);
      setJamPulang(hariIni.jamPulang);
      setCatatan(hariIni.catatan);
    });
  }, []);

  async function onAbsen() {
    const jam = new Date().toLocaleTimeString('id-ID');
    const masuk = jamMasuk ?? jam;
    const pulang = jamMasuk ? jam : null;

    try {
      await simpanAbsen({ tanggal, jamMasuk: masuk, jamPulang: pulang, catatan });
      setJamMasuk(masuk);
      setJamPulang(pulang);
    } catch {
      Alert.alert('Gagal menyimpan absen, coba lagi');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.isi} keyboardShouldPersistTaps="handled">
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
          onChangeText={setCatatan}
        />
        <Button
          title={jamMasuk ? 'Absen Pulang' : 'Absen Masuk'}
          onPress={onAbsen}
          disabled={jamPulang !== null}
        />
        <Button
          title="Lihat Detail"
          onPress={() => navigation.navigate('Detail', { jamMasuk, jamPulang, catatan, tanggal })}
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
          title='Daftar Karyawan'
          onPress={() => navigation.navigate('Karyawan')}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  isi: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
});
