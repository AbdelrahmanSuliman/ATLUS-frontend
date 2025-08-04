import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type UserDetails = {
  id: number
  role: 'USER' | 'ADMIN'
}

type UserStore = {
  userDetails: UserDetails
  setUserDetails: (id: number, role: 'USER' | 'ADMIN') => void
}

const useStore = create<UserStore>()(
  persist(
    (set) => ({
      userDetails: { id: 1, role: 'USER' },
      setUserDetails: (id, role) => {
        set(() => ({
          userDetails: { id, role }
        }))
      }
    }),
    {
      name: 'user-store',
    }
  )
)

export default useStore
