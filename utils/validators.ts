import type { ValidationRule } from '~/types'

/** Saf doğrulama kuralları — useFormValidation ve birim testleri tarafından kullanılır */
export const rules = {
  required:
    (message = 'Bu alan zorunludur.'): ValidationRule =>
    (v) =>
      v.trim().length > 0 || message,
  email:
    (message = 'Geçerli bir e-posta adresi girin.'): ValidationRule =>
    (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || message,
  minLength:
    (n: number, message?: string): ValidationRule =>
    (v) =>
      v.length >= n || message || `En az ${n} karakter olmalıdır.`,
  maxLength:
    (n: number, message?: string): ValidationRule =>
    (v) =>
      v.length <= n || message || `En fazla ${n} karakter olabilir.`,
  /** Türkiye cep telefonu: 05xx xxx xx xx (boşluk / parantez serbest) */
  phone:
    (message = 'Geçerli bir cep telefonu girin (05xx xxx xx xx).'): ValidationRule =>
    (v) =>
      /^(\+?90|0)?5\d{9}$/.test(v.replace(/[\s()-]/g, '')) || message,
  /** En az bir harf ve bir rakam */
  password:
    (message = 'Şifre en az 6 karakter olmalı, harf ve rakam içermelidir.'): ValidationRule =>
    (v) =>
      (v.length >= 6 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(v) && /\d/.test(v)) || message,
  name:
    (message = 'Yalnızca harf kullanın.'): ValidationRule =>
    (v) =>
      /^[A-Za-zÇĞİÖŞÜçğıöşü\s'-]{2,40}$/.test(v.trim()) || message,
  /** Luhn algoritması ile kart numarası kontrolü */
  cardNumber:
    (message = 'Geçerli bir kart numarası girin.'): ValidationRule =>
    (v) => {
      const digits = v.replace(/\s/g, '')
      if (!/^\d{16}$/.test(digits)) return message
      let sum = 0
      for (let i = 0; i < digits.length; i += 1) {
        let d = Number(digits[digits.length - 1 - i])
        if (i % 2 === 1) {
          d *= 2
          if (d > 9) d -= 9
        }
        sum += d
      }
      return sum % 10 === 0 || message
    },
  /** AA/YY, geçmiş tarih olamaz */
  expiry:
    (message = 'Geçerli bir son kullanma tarihi girin (AA/YY).', now = new Date()): ValidationRule =>
    (v) => {
      const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim())
      if (!m) return message
      const month = Number(m[1])
      const year = 2000 + Number(m[2])
      const end = new Date(year, month, 1)
      return end > now || 'Kartın son kullanma tarihi geçmiş.'
    },
  cvv:
    (message = 'CVV 3 haneli olmalıdır.'): ValidationRule =>
    (v) =>
      /^\d{3}$/.test(v) || message,
  sameAs:
    (other: () => string, message = 'Değerler eşleşmiyor.'): ValidationRule =>
    (v) =>
      v === other() || message,
}

/** Bir değeri kural listesine göre doğrular; ilk hatayı ya da null döner */
export function validateValue(value: string, list: ValidationRule[]): string | null {
  for (const rule of list) {
    const result = rule(value)
    if (result !== true) return result
  }
  return null
}
