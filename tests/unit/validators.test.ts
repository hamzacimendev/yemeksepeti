import { describe, expect, it } from 'vitest'
import { rules, validateValue } from '~/utils/validators'

describe('doğrulama kuralları', () => {
  it('required boş ve boşluklu değerleri reddeder', () => {
    expect(rules.required()('')).toBe('Bu alan zorunludur.')
    expect(rules.required()('   ')).toBe('Bu alan zorunludur.')
    expect(rules.required()('a')).toBe(true)
  })

  it('email biçimini kontrol eder', () => {
    expect(rules.email()('ornek@eposta.com')).toBe(true)
    expect(rules.email()('ornek@eposta')).not.toBe(true)
    expect(rules.email()('ornek.eposta.com')).not.toBe(true)
  })

  it('Türkiye cep telefonu biçimlerini kabul eder', () => {
    for (const ok of ['05551112233', '0555 111 22 33', '+905551112233', '5551112233']) {
      expect(rules.phone()(ok)).toBe(true)
    }
    expect(rules.phone()('02125551122')).not.toBe(true)
    expect(rules.phone()('0555111223')).not.toBe(true)
  })

  it('şifre en az 6 karakter, harf ve rakam içermeli', () => {
    expect(rules.password()('Test1234')).toBe(true)
    expect(rules.password()('abcdef')).not.toBe(true)
    expect(rules.password()('123456')).not.toBe(true)
    expect(rules.password()('a1')).not.toBe(true)
  })

  it('kart numarasını Luhn algoritmasıyla doğrular', () => {
    expect(rules.cardNumber()('4242 4242 4242 4242')).toBe(true)
    expect(rules.cardNumber()('5555555555554444')).toBe(true)
    expect(rules.cardNumber()('4242 4242 4242 4241')).not.toBe(true)
    expect(rules.cardNumber()('4242')).not.toBe(true)
  })

  it('son kullanma tarihi AA/YY biçiminde ve gelecekte olmalı', () => {
    const now = new Date(2026, 11, 21)
    expect(rules.expiry(undefined, now)('12/30')).toBe(true)
    expect(rules.expiry(undefined, now)('12/26')).toBe(true)
    expect(rules.expiry(undefined, now)('11/26')).toBe('Kartın son kullanma tarihi geçmiş.')
    expect(rules.expiry(undefined, now)('13/30')).not.toBe(true)
  })

  it('validateValue ilk hatayı döner', () => {
    expect(validateValue('', [rules.required('Zorunlu'), rules.email()])).toBe('Zorunlu')
    expect(validateValue('x', [rules.required(), rules.email('E-posta hatalı')])).toBe('E-posta hatalı')
    expect(validateValue('a@b.co', [rules.required(), rules.email()])).toBeNull()
  })
})
