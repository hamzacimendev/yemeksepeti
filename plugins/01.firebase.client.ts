import type { Backend } from '~/services/backend'
import { LocalBackend } from '~/services/local-backend'

/**
 * İstemci eklentisi (*.client.ts): Firebase yalnızca tarayıcıda başlatılır.
 * Yapılandırma .env → runtimeConfig.public üzerinden okunur; koda gizli anahtar yazılmaz.
 * Yapılandırma yoksa uygulama aynı arayüzü uygulayan yerel demo moduna düşer.
 *
 * Performans: Firebase SDK'sı (~500 kB) dinamik import ile ayrı bir parçaya (chunk) bölünür;
 * yalnızca yapılandırma varsa indirilir.
 */
export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig().public
  let backend: Backend

  if (config.firebaseApiKey && config.firebaseProjectId) {
    const [{ getApps, initializeApp }, authSdk, firestoreSdk, { FirebaseBackend }] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
      import('~/services/firebase-backend'),
    ])
    const app =
      getApps()[0] ??
      initializeApp({
        apiKey: config.firebaseApiKey,
        authDomain: config.firebaseAuthDomain,
        projectId: config.firebaseProjectId,
        storageBucket: config.firebaseStorageBucket,
        messagingSenderId: config.firebaseMessagingSenderId,
        appId: config.firebaseAppId,
      })
    const auth = authSdk.getAuth(app)
    const db = firestoreSdk.getFirestore(app)
    if (config.firebaseUseEmulator) {
      authSdk.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      firestoreSdk.connectFirestoreEmulator(db, '127.0.0.1', 8080)
    }
    await authSdk.setPersistence(auth, authSdk.browserLocalPersistence)
    backend = new FirebaseBackend(app, auth, db)
  } else {
    console.info('[yemeksepeti-klon] Firebase yapılandırması bulunamadı, demo (localStorage) modunda çalışılıyor.')
    backend = new LocalBackend()
  }

  return { provide: { backend } }
})
