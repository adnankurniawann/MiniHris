import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button } from 'react-native';
import {
  CommonActions,
  NavigationContainer,
  type LinkingOptions,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AbsenScreen from './src/screens/AbsenScreen';
import DetailScreen from './src/screens/DetailScreen';
import RiwayatScreen from './src/screens/RiwayatScreen';
import CutiScreen from './src/screens/CutiScreen';
import LoginScreen from './src/screens/LoginScreen';
import KaryawanScreen from './src/screens/KaryawanScreen';
import { bacaToken, hapusToken } from './src/auth';
import type { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['minihris://'],
  config: { screens: { Absen: 'absen' } },
  getActionFromState: () =>
    CommonActions.navigate('Absen', undefined, { pop: true }),
};

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [sedangCek, setSedangCek] = useState(true);

  useEffect(() => {
    bacaToken().then(hasil => {
      setToken(hasil);
      setSedangCek(false);
    });
  }, []);

  async function onKeluar() {
    try {
      await hapusToken();
      setToken(null);
    } catch {
      Alert.alert('Gagal keluar, coba lagi');
    }
  }

  if (sedangCek) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
        {token ? (
          <>
            <Stack.Screen
              name="Absen"
              component={AbsenScreen}
              options={{
                title: 'MiniHris',
                headerRight: () => <Button title="Keluar" onPress={onKeluar} />,
              }}
            />
            <Stack.Screen name="Riwayat" component={RiwayatScreen} />
            <Stack.Screen
              name="Detail"
              component={DetailScreen}
              options={({ route }) => ({ title: route.params.tanggal })}
            />
            <Stack.Screen
              name="Cuti"
              component={CutiScreen}
              options={{ title: 'Ajukan Cuti' }}
            />
            <Stack.Screen
              name="Karyawan"
              component={KaryawanScreen}
              options={{ title: 'Daftar Karyawan' }}
            />
          </>
        ) : (
          <Stack.Screen name="Login" options={{ title: 'Masuk' }}>
            {() => <LoginScreen onLogin={setToken} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
