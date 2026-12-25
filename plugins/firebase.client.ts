/**
 * ============================================================================
 * FIREBASE ISTEMCI EKLENTISI (plugins/firebase.client.ts)
 * ----------------------------------------------------------------------------
 * SUNUM NOTU:
 * - `.client.ts` uzantisi sayesinde yalnizca tarayicida calisir (SSR sirasinda
 *   pencere/indexedDB hatalarini ve hidrasyon uyumsuzlugunu onler).
 * - Gercek Firebase anahtarlari `.env` icinde tanimliysa Firebase Auth ve
 *   Cloud Firestore (users, carts, favorites, addresses, orders, reviews
 *   koleksiyonlari) aktif olur.
 * - Anahtarlar bos birakilirsa (ornek: hocanin temiz npm install testinde),
 *   uygulama cokmeden guvenli sekilde yerel demo/localStorage modunda calisir.
 * ============================================================================
 */
import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseService {
  isConfigured: boolean
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const apiKey = String(config.public.firebaseApiKey || '')
  const projectId = String(config.public.firebaseProjectId || '')
  const authDomain = String(config.public.firebaseAuthDomain || '')
  const appId = String(config.public.firebaseAppId || '')

  const isConfigured = Boolean(apiKey && projectId && authDomain && appId)

  let service: FirebaseService = {
    isConfigured: false,
    app: null,
    auth: null,
    db: null
  }

  if (isConfigured) {
    try {
      const app = initializeApp({
        apiKey,
        authDomain,
        projectId,
        storageBucket: String(config.public.firebaseStorageBucket || ''),
        messagingSenderId: String(config.public.firebaseMessagingSenderId || ''),
        appId
      })
      service = {
        isConfigured: true,
        app,
        auth: getAuth(app),
        db: getFirestore(app)
      }
    } catch (error) {
      console.warn('[Firebase] Baslatilamadi, demo moda geciliyor:', error)
    }
  }

  return {
    provide: {
      firebase: service
    }
  }
})
