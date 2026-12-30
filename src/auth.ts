import * as Keychain from 'react-native-keychain';

export async function simpanToken(username: string, token: string) {
  await Keychain.setGenericPassword(username, token);
}

export async function bacaToken(): Promise<string | null> {
  try {
    const hasil = await Keychain.getGenericPassword();
    return hasil ? hasil.password : null;
  } catch {
    return null;
  }
}

export async function hapusToken() {
  await Keychain.resetGenericPassword();
}
