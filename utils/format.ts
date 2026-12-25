/**
 * ============================================================================
 * YARDIMCI BICIMLENDIRME FONKSIYONLARI (utils/format.ts)
 * ----------------------------------------------------------------------------
 * Fiyat, tarih ve siparis durumu metinlerini tek merkezden tutarli uretir.
 * ============================================================================
 */
import type { OrderStatus } from '~/types'

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

export function formatDate(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(date)
}

export function formatOrderStatus(status: OrderStatus): {
  label: string
  variant: 'info' | 'warning' | 'success' | 'danger'
} {
  switch (status) {
    case 'hazirlaniyor':
      return { label: 'Hazırlanıyor', variant: 'warning' }
    case 'kargoda':
      return { label: 'Kargoda', variant: 'info' }
    case 'teslim-edildi':
      return { label: 'Teslim Edildi', variant: 'success' }
    case 'iptal-edildi':
      return { label: 'İptal Edildi', variant: 'danger' }
  }
}
