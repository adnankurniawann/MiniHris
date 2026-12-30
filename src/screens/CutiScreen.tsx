import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Cuti'>;

const FORMAT_TANGGAL = /^\d{4}-\d{2}-\d{2}$/;

export default function CutiScreen({ navigation }: Props) {
  const [mulai, setMulai] = useState('');
  const [selesai, setSelesai] = useState('');
  const [alasan, setAlasan] = useState('');

  function onKirim() {
    if (!FORMAT_TANGGAL.test(mulai) || !FORMAT_TANGGAL.test(selesai)) {
      Alert.alert('Format tanggal harus YYYY-MM-DD');
      return;
    }
    if (selesai < mulai) {
      Alert.alert('Tanggal selesai lebih awal dari tanggal mulai');
      return;
    }
    if (!alasan.trim()) {
      Alert.alert('Alasan wajib diisi');
      return;
    }
    Alert.alert('Cuti terkirim');
    navigation.goBack();
  }

  return (
    <View style={styles.isi}>
      <Text>Tanggal mulai</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={mulai}
        onChangeText={setMulai}
      />

      <Text>Tanggal selesai</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={selesai}
        onChangeText={setSelesai}
      />

      <Text>Alasan</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: acara keluarga"
        value={alasan}
        onChangeText={setAlasan}
      />

      <Button title="Kirim" onPress={onKirim} />
    </View>
  );
}

const styles = StyleSheet.create({
  isi: { padding: 24, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
});
