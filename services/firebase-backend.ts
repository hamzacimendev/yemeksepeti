import type { FirebaseApp } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type Auth,
  type User,
} from 'firebase/auth'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  updateDoc,
  where,
  type Firestore,
} from 'firebase/firestore'
import type { Address, AddressInput, AuthUser, Cart, FavoriteRestaurant, Order, Review, ReviewInput, UserProfile } from '~/types'
import type { Backend, RegisterInput } from './backend'

const toAuthUser = (u: User): AuthUser => ({
  uid: u.uid,
  email: u.email ?? '',
  displayName: u.displayName ?? '',
  emailVerified: u.emailVerified,
})

/** Firestore undefined alanları kabul etmez; JSON üzerinden temizlenir */
const clean = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

/**
 * Firestore veri modeli
 *   users/{uid}                       → UserProfile
 *   users/{uid}/addresses/{id}        → Address
 *   users/{uid}/favorites/{restId}    → FavoriteRestaurant
 *   carts/{uid}                       → Cart
 *   orders/{id}                       → Order (userId alanı ile)
 *   reviews/{id}                      → Review (userId alanı ile)
 */
export class FirebaseBackend implements Backend {
  readonly kind = 'firebase' as const
  private auth: Auth
  private db: Firestore

  constructor(app: FirebaseApp, auth?: Auth, db?: Firestore) {
    this.auth = auth ?? getAuth(app)
    this.db = db ?? getFirestore(app)
  }

  onAuthChange(callback: (user: AuthUser | null) => void) {
    return onAuthStateChanged(this.auth, (u) => callback(u ? toAuthUser(u) : null))
  }

  async login(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(this.auth, email, password)
    return toAuthUser(cred.user)
  }

  async register(input: RegisterInput) {
    const cred = await createUserWithEmailAndPassword(this.auth, input.email, input.password)
    await updateProfile(cred.user, { displayName: `${input.firstName} ${input.lastName}` })
    await this.saveProfile({
      uid: cred.user.uid,
      email: input.email,
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
      marketingConsent: input.marketingConsent,
      createdAt: new Date().toISOString(),
    })
    return { ...toAuthUser(cred.user), displayName: `${input.firstName} ${input.lastName}` }
  }

  logout() {
    return signOut(this.auth)
  }

  resetPassword(email: string) {
    return sendPasswordResetEmail(this.auth, email)
  }

  // --- profil
  async getProfile(uid: string) {
    const snap = await getDoc(doc(this.db, 'users', uid))
    return snap.exists() ? (snap.data() as UserProfile) : null
  }

  async saveProfile(profile: UserProfile) {
    await setDoc(doc(this.db, 'users', profile.uid), clean(profile), { merge: true })
    if (this.auth.currentUser && this.auth.currentUser.uid === profile.uid) {
      await updateProfile(this.auth.currentUser, { displayName: `${profile.firstName} ${profile.lastName}` })
    }
  }

  // --- adresler
  async listAddresses(uid: string) {
    const snap = await getDocs(collection(this.db, 'users', uid, 'addresses'))
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
      .sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || b.createdAt.localeCompare(a.createdAt))
  }

  async addAddress(uid: string, input: AddressInput) {
    const data = { ...input, createdAt: new Date().toISOString() }
    const ref = await addDoc(collection(this.db, 'users', uid, 'addresses'), clean(data))
    return { ...data, id: ref.id }
  }

  async updateAddress(uid: string, id: string, input: AddressInput) {
    await updateDoc(doc(this.db, 'users', uid, 'addresses', id), clean({ ...input }))
    const snap = await getDoc(doc(this.db, 'users', uid, 'addresses', id))
    return { ...(snap.data() as Omit<Address, 'id'>), id }
  }

  removeAddress(uid: string, id: string) {
    return deleteDoc(doc(this.db, 'users', uid, 'addresses', id))
  }

  // --- favoriler
  async listFavorites(uid: string) {
    const snap = await getDocs(collection(this.db, 'users', uid, 'favorites'))
    return snap.docs.map((d) => d.data() as FavoriteRestaurant).sort((a, b) => b.addedAt.localeCompare(a.addedAt))
  }

  addFavorite(uid: string, fav: FavoriteRestaurant) {
    return setDoc(doc(this.db, 'users', uid, 'favorites', fav.restaurantId), clean(fav))
  }

  removeFavorite(uid: string, restaurantId: string) {
    return deleteDoc(doc(this.db, 'users', uid, 'favorites', restaurantId))
  }

  // --- sepet
  async getCart(uid: string) {
    const snap = await getDoc(doc(this.db, 'carts', uid))
    return snap.exists() ? (snap.data() as Cart) : null
  }

  saveCart(uid: string, cart: Cart) {
    return setDoc(doc(this.db, 'carts', uid), clean(cart))
  }

  // --- siparişler
  async listOrders(uid: string) {
    // Bileşik indeks gerektirmemek için sıralama istemcide yapılır
    const snap = await getDocs(query(collection(this.db, 'orders'), where('userId', '==', uid)))
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async getOrder(uid: string, id: string) {
    const snap = await getDoc(doc(this.db, 'orders', id))
    if (!snap.exists()) return null
    const order = { ...(snap.data() as Omit<Order, 'id'>), id: snap.id }
    return order.userId === uid ? order : null
  }

  async createOrder(order: Omit<Order, 'id'>) {
    const ref = await addDoc(collection(this.db, 'orders'), clean(order))
    return { ...order, id: ref.id }
  }

  markOrderReviewed(_uid: string, id: string) {
    return updateDoc(doc(this.db, 'orders', id), { reviewed: true })
  }

  // --- yorumlar
  async listMyReviews(uid: string) {
    const snap = await getDocs(query(collection(this.db, 'reviews'), where('userId', '==', uid)))
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async createReview(user: AuthUser, input: ReviewInput) {
    const data: Omit<Review, 'id'> = {
      ...input,
      userId: user.uid,
      userName: user.displayName || user.email.split('@')[0] || 'Kullanıcı',
      createdAt: new Date().toISOString(),
    }
    const ref = await addDoc(collection(this.db, 'reviews'), clean(data))
    return { ...data, id: ref.id }
  }

  deleteReview(_uid: string, id: string) {
    return deleteDoc(doc(this.db, 'reviews', id))
  }
}
