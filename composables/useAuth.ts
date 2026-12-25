/**
 * COMPOSABLE #6: useAuth (composables/useAuth.ts)
 * Kimlik dogrulama ve hesap aksiyonlarini hata yonetimi ve toast bildirimleri
 * ile sarmalar.
 */
import type { Address } from '~/types'

export function useAuth() {
  const authStore = useAuthStore()
  const toast = useToast()

  function mapAuthError(err: unknown): string {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password')) {
      return 'E-posta veya şifre hatalı.'
    }
    if (msg.includes('auth/email-already-in-use')) {
      return 'Bu e-posta adresi zaten kayıtlı.'
    }
    if (msg.includes('auth/weak-password')) {
      return 'Şifre en az 6 karakter olmalıdır.'
    }
    return 'İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.'
  }

  async function loginWithEmail(email: string, password: string): Promise<boolean> {
    try {
      const profile = await authStore.login(email, password)
      toast.success('Hoş geldiniz', `${profile.fullName} olarak giriş yapıldı.`)
      return true
    } catch (err) {
      toast.error('Giriş başarısız', mapAuthError(err))
      return false
    }
  }

  async function registerWithEmail(
    fullName: string,
    email: string,
    password: string,
    phone = ''
  ): Promise<boolean> {
    try {
      const profile = await authStore.register(fullName, email, password, phone)
      toast.success('Hesabınız oluşturuldu', `Hoş geldiniz, ${profile.fullName}.`)
      return true
    } catch (err) {
      toast.error('Kayıt başarısız', mapAuthError(err))
      return false
    }
  }

  async function logoutUser(): Promise<void> {
    await authStore.logout()
    toast.info('Çıkış yapıldı', 'Oturumunuz güvenli şekilde sonlandırıldı.')
  }

  async function requestPasswordReset(email: string): Promise<boolean> {
    try {
      await authStore.sendPasswordReset(email)
      toast.success('Bağlantı gönderildi', 'Şifre sıfırlama bağlantısı e-posta adresinize iletildi.')
      return true
    } catch (err) {
      toast.error('İşlem başarısız', mapAuthError(err))
      return false
    }
  }

  async function saveUserAddress(
    payload: Omit<Address, 'id' | 'userId'>,
    existingId?: string
  ): Promise<Address | null> {
    try {
      const saved = await authStore.saveAddress(payload, existingId)
      toast.success(existingId ? 'Adres güncellendi' : 'Adres eklendi', saved.title)
      return saved
    } catch (err) {
      toast.error('Adres kaydedilemedi', mapAuthError(err))
      return null
    }
  }

  async function removeUserAddress(id: string): Promise<void> {
    await authStore.deleteAddress(id)
    toast.info('Adres silindi')
  }

  return {
    authStore,
    loginWithEmail,
    registerWithEmail,
    logoutUser,
    requestPasswordReset,
    saveUserAddress,
    removeUserAddress
  }
}
