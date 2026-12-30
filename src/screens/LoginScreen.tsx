import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { simpanToken } from '../auth';

// akun karangan buat latihan
const AKUN = { username: 'karyawan', password: 'latihan123' };

type Props = { onLogin: (token: string) => void };

export default function LoginScreen({ onLogin }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function onMasuk() {
    if (username !== AKUN.username || password !== AKUN.password) {
      Alert.alert('Username atau password salah');
      return;
    }
    const token = `token-palsu-${Date.now()}`;
    try {
      await simpanToken(username, token);
      onLogin(token);
    } catch {
      Alert.alert('Gagal menyimpan token');
    }
  }

  return (
    <View style={styles.isi}>
      <Text>Username</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <Text>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Masuk" onPress={onMasuk} />
    </View>
  );
}

const styles = StyleSheet.create({
  isi: { padding: 24, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
});
