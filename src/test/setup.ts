import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { useAuthStore } from '@/app/store/authStore'
import { resetDb } from '@/mocks/db'
import { handlers } from '@/mocks/handlers'

export const server = setupServer(...handlers)

// Ant Design-д хэрэгтэй, jsdom-д байхгүй browser API
window.matchMedia = (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
const getStyle = window.getComputedStyle.bind(window)
window.getComputedStyle = (el: Element) => getStyle(el)

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  cleanup()
  server.resetHandlers()
  useAuthStore.getState().expireSession()
  resetDb()
})
afterAll(() => server.close())
