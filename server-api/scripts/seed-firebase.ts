/**
 * Firebase örnek veri betiği — test kullanıcısı, adres ve örnek sipariş oluşturur.
 *
 * Çalıştırma:  npm run seed:firebase
 *
 * - Yapılandırmayı .env dosyasından okur (NUXT_PUBLIC_FIREBASE_*). Gizli yönetici anahtarı GEREKMEZ;
 *   web istemci SDK'sı kullanılır, bu yüzden Firestore güvenlik kuralları da aynen uygulanır.
 * - Kullanıcı zaten varsa giriş yapıp eksik verileri tamamlar (tekrar çalıştırılabilir).
 */
import { initializeApp } from 'firebase/app'
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { addDoc, collection, doc, getDocs, getFirestore, query, setDoc, where } from 'firebase/firestore'
import type { Address, Order, UserProfile } from '../../types'

const env = (key: string) => process.env[`NUXT_PUBLIC_FIREBASE_${key}`] ?? ''
if (!env('API_KEY') || !env('PROJECT_ID')) {
  console.error('✖ .env içinde NUXT_PUBLIC_FIREBASE_API_KEY ve NUXT_PUBLIC_FIREBASE_PROJECT_ID tanımlı olmalı.')
  process.exit(1)
}

const TEST_USER = { email: 'test@ys-klon.dev', password: 'Test1234', firstName: 'Test', lastName: 'Kullanıcı', phone: '05551112233' }

const app = initializeApp({
  apiKey: env('API_KEY'),
  authDomain: env('AUTH_DOMAIN'),
  projectId: env('PROJECT_ID'),
  storageBucket: env('STORAGE_BUCKET'),
  messagingSenderId: env('MESSAGING_SENDER_ID'),
  appId: env('APP_ID'),
})
const auth = getAuth(app)
const db = getFirestore(app)

async function signIn() {
  try {
    const cred = await createUserWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password)
    await updateProfile(cred.user, { displayName: `${TEST_USER.firstName} ${TEST_USER.lastName}` })
    console.log('✔ Test kullanıcısı oluşturuldu')
    return cred.user
  } catch (e) {
    if (typeof e === 'object' && e && 'code' in e && e.code === 'auth/email-already-in-use') {
      console.log('i Test kullanıcısı zaten var, giriş yapılıyor')
      return (await signInWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password)).user
    }
    throw e
  }
}

const user = await signIn()
const uid = user.uid
const now = Date.now()

const profile: UserProfile = {
  uid,
  email: TEST_USER.email,
  firstName: TEST_USER.firstName,
  lastName: TEST_USER.lastName,
  phone: TEST_USER.phone,
  marketingConsent: false,
  createdAt: new Date(now - 86400000 * 30).toISOString(),
}
await setDoc(doc(db, 'users', uid), profile, { merge: true })
console.log('✔ users/{uid} profil belgesi yazıldı')

const address: Omit<Address, 'id'> = {
  label: 'Ev',
  title: 'Ev',
  city: 'İstanbul',
  district: 'Beşiktaş',
  neighborhood: 'Sinanpaşa Mah.',
  street: 'Örnek Sokak',
  buildingNo: '12',
  floor: '3',
  apartmentNo: '7',
  phone: TEST_USER.phone,
  isDefault: true,
  createdAt: profile.createdAt,
}
await setDoc(doc(db, 'users', uid, 'addresses', 'ornek-ev'), address)
console.log('✔ users/{uid}/addresses örnek adresi yazıldı')

const existing = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
if (existing.empty) {
  const order: Omit<Order, 'id'> = {
    code: 'demo-2651-ys01',
    userId: uid,
    restaurantId: 'r-14',
    restaurantSlug: 'mersin-tantuncusu-ali',
    restaurantName: 'Mersin Tantuncusu Ali',
    restaurantLogo: '/img/logos/mersin-tantuncusu-ali.svg',
    items: [
      { key: 'p-135::::', productId: 'p-135', restaurantId: 'r-14', name: 'Ekmek Arası Tavuk Tantuni', image: '/img/products/p-135.svg', unitPrice: 194, quantity: 2, selectedOptions: [] },
      { key: 'p-138::::', productId: 'p-138', restaurantId: 'r-14', name: 'Ayran (30 cl)', image: '/img/products/p-138.svg', unitPrice: 35, quantity: 1, selectedOptions: [] },
    ],
    address: { ...address, id: 'ornek-ev' },
    mode: 'delivery',
    deliveryOption: 'standard',
    contactless: false,
    payment: { method: 'online_card', cardBrand: 'mastercard', cardLast4: '0270', cardHolder: 'TEST KULLANICI' },
    subtotal: 423,
    deliveryFee: 0,
    discount: 0,
    total: 423,
    status: 'delivered',
    createdAt: new Date(now - 86400000 * 3).toISOString(),
    deliveredAt: new Date(now - 86400000 * 3 + 1800000).toISOString(),
    reviewed: false,
  }
  await addDoc(collection(db, 'orders'), order)
  console.log('✔ orders örnek siparişi yazıldı')
} else {
  console.log(`i Kullanıcının zaten ${existing.size} siparişi var, örnek sipariş atlandı`)
}

console.log(`\nGiriş bilgileri: ${TEST_USER.email} / ${TEST_USER.password}`)
process.exit(0)
