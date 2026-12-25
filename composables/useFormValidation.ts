/**
 * COMPOSABLE #3: useFormValidation (composables/useFormValidation.ts)
 * Giris, kayit, adres, odeme ve iletisim formlari icin merkezi istemci
 * tarafli dogrulama yardimcisi (PDF gereksinimi: en az 4 dogrulamali form).
 */
import type { ValidationErrors } from '~/types'

export type ValidatorFn<T extends string> = (
  value: string,
  allValues: Record<T, string>
) => string | null

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}

export function isValidCardNumber(card: string): boolean {
  const digits = card.replace(/\D/g, '')
  return digits.length === 16
}

export function isValidExpiry(value: string): boolean {
  const match = value.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/)
  return Boolean(match)
}

export function useFormValidation<T extends string>(
  values: Record<T, string>,
  rules: Partial<Record<T, ValidatorFn<T>[]>>
) {
  const errors = reactive<ValidationErrors<T>>({}) as ValidationErrors<T>

  function validateField(field: T): boolean {
    const fieldRules = rules[field] || []
    for (const rule of fieldRules) {
      const result = rule(values[field] || '', values)
      if (result) {
        errors[field] = result
        return false
      }
    }
    delete errors[field]
    return true
  }

  function validateAll(): boolean {
    let valid = true
    for (const field of Object.keys(rules) as T[]) {
      if (!validateField(field)) {
        valid = false
      }
    }
    return valid
  }

  function clearErrors(): void {
    for (const key of Object.keys(errors) as T[]) {
      delete errors[key]
    }
  }

  return {
    errors,
    validateField,
    validateAll,
    clearErrors
  }
}
