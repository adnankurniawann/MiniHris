import { createAsyncStorage } from '@react-native-async-storage/async-storage';

export type Absen = {
  tanggal: string;
  jamMasuk: string | null;
  jamPulang: string | null;
  catatan: string;
};

const storage = createAsyncStorage('minihris');
const KUNCI = 'riwayat';

export function tanggalHariIni() {
  const d = new Date();
  const bulan = String(d.getMonth() + 1).padStart(2, '0');
  const hari = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${bulan}-${hari}`;
}

export async function bacaRiwayat(): Promise<Absen[]> {
  const teks = await storage.getItem(KUNCI);
  return teks ? JSON.parse(teks) : [];
}

export async function simpanAbsen(absen: Absen) {
const lama = await bacaRiwayat();
  const sisa = lama.filter(item => item.tanggal !== absen.tanggal);
  await storage.setItem(KUNCI, JSON.stringify([absen, ...sisa]));
}   