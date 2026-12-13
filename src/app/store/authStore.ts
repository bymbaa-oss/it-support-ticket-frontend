import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { LoginResult, User } from '@/types'

interface AuthState {
  token: string | null
  user: User | null
  setSession: (session: LoginResult) => void
  /** Хэрэглэгч өөрөө гарсан эсэх. Тийм бол дараагийн хүнийг өмнөх хуудас руу буцаахгүй */
  signedOut: boolean
  logout: () => void
  /** Session дууссан (401): нэвтэрсний дараа байсан хуудас руу нь буцаана */
  expireSession: () => void
}

/** Demo session: tab хаагдахад устахын тулд sessionStorage ашиглав */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      signedOut: false,
      setSession: ({ token, user }) => set({ token, user, signedOut: false }),
      logout: () => set({ token: null, user: null, signedOut: true }),
      expireSession: () => set({ token: null, user: null, signedOut: false }),
    }),
    { name: 'it-support-session', storage: createJSONStorage(() => sessionStorage) },
  ),
)
