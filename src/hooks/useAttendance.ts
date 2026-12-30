import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { bacaRiwayat, simpanAbsen, tanggalHariIni } from '../riwayat';

export function useAttendance() {
  const [jamMasuk, setJamMasuk] = useState<string | null>(null);
  const [jamPulang, setJamPulang] = useState<string | null>(null);
  const [catatan, setCatatan] = useState('');

  const tanggal = tanggalHariIni();
  const status = jamPulang
    ? 'Sudah pulang'
    : jamMasuk
    ? 'Sudah masuk'
    : 'Belum absen';

  useEffect(() => {
    bacaRiwayat().then(riwayat => {
      const hariIni = riwayat.find(item => item.tanggal === tanggalHariIni());
      if (!hariIni) return;
      setJamMasuk(hariIni.jamMasuk);
      setJamPulang(hariIni.jamPulang);
      setCatatan(hariIni.catatan);
    });
  }, []);

  async function absen() {
    const jam = new Date().toLocaleTimeString('id-ID');
    const masuk = jamMasuk ?? jam;
    const pulang = jamMasuk ? jam : null;

    try {
      await simpanAbsen({
        tanggal,
        jamMasuk: masuk,
        jamPulang: pulang,
        catatan,
      });
      setJamMasuk(masuk);
      setJamPulang(pulang);
    } catch {
      Alert.alert('Gagal menyimpan absen, coba lagi');
    }
  }

  function ubahCatatan(teks: string) {
    setCatatan(teks);
    if (!jamMasuk) return;
    simpanAbsen({ tanggal, jamMasuk, jamPulang, catatan: teks }).catch(() =>
      Alert.alert('Gagal menyimpan catatan'),
    );
  }

  return { tanggal, status, jamMasuk, jamPulang, catatan, ubahCatatan, absen };
}
