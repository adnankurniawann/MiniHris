import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AbsenScreen from './src/screens/AbsenScreen';
import DetailScreen from './src/screens/DetailScreen';
import RiwayatScreen from './src/screens/RiwayatScreen';
import CutiScreen from './src/screens/CutiScreen'; 
import type { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Absen" component={AbsenScreen} options={{ title: 'MiniHris' }} />
        <Stack.Screen name="Riwayat" component={RiwayatScreen} />
        <Stack.Screen name="Detail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.tanggal })}
        />
        <Stack.Screen name="Cuti"
        component={CutiScreen}
        options={{title: 'Ajukan Cuti'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
