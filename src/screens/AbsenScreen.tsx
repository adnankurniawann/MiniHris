import { useState } from 'react';
import {
  Button,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AttendanceCard from '../components/AttendanceCard';
import type { RootStackParamList } from '../types';
import RiwayatScreen from './RiwayatScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Absen'>;

export default function AbsenScreen({ navigation }: Props) {
  const [jamMasuk, setJamMasuk] = useState<string | null>(null);
  const [jamPulang, setJamPulang] = useState<string | null>(null);
  const [catatan, setCatatan] = useState('');

  const status = jamPulang ? 'Sudah pulang' : jamMasuk ? 'Sudah masuk' : 'Belum absen';

  function onAbsen() {
    const jam = new Date().toLocaleTimeString('id-ID');
    if (!jamMasuk) setJamMasuk(jam);
    else setJamPulang(jam);
  }
  
  const tanggal = new Date().toLocaleDateString('id-ID');

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.isi} keyboardShouldPersistTaps="handled">
        <AttendanceCard
          tanggal={'tanggal'}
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
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  isi: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
});
