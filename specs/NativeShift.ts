import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  simpanShift(nama: string, mulai: string, selesai: string): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeShift');