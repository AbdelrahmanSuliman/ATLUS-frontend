import { useEffect, useState } from 'react'
import useUser from '../stores/userStore'
import { getUserDetails } from '@/api/user'
import { UserType } from '../types/user.type'
import Navbar from '../components/navbar'

export default function Me() {
  const [user, setUser] = useState<UserType>()
  const { userDetails } = useUser()

  useEffect(() => {
    const fetchDetails = async () => {
      const details = await getUserDetails(userDetails.id)
      setUser(details)
    }
    fetchDetails()
  }, [])


  if (!user) return null

  return (
    <>
      <Navbar isHidden={false} />
      <div className="min-h-screen flex items-center justify-center bg-(--background-color) font-(family-name:--font)">
        <div className="flex flex-col w-full max-w-md bg-(--primary-color) border border-(--border-color) rounded-2xl shadow-lg px-8 py-10 space-y-6">
          <h1 className="text-2xl font-bold mb-4">My Profile</h1>

          <div>
            <label className="text-sm font-medium">Username</label>
            <p className="mt-1 p-3 border rounded bg-gray-100">{user.username}</p>
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <p className="mt-1 p-3 border rounded bg-gray-100">{user.email}</p>
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <p className="mt-1 p-3 border rounded bg-gray-100">********</p>
          </div>
        </div>
      </div>
    </>
  )
}
