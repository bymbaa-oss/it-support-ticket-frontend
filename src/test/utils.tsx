import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'
import { useAuthStore } from '@/app/store/authStore'
import { seedUsers } from '@/mocks/data'

export const loginAs = (id: 'u1' | 'u2' | 'u3' | 'u4') => {
  const user = seedUsers.find((u) => u.id === id)!
  useAuthStore.getState().setSession({ token: `mock-token-${id}`, user })
}

export const renderApp = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
