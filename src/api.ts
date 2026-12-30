import { bacaToken } from './auth';

export type Karyawan = {
  id: number;
  name: string;
  email: string;
};

export async function ambilKaryawan(): Promise<Karyawan[]> {
  const token = await bacaToken();
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Status ${res.status}`);
  return res.json();
}
