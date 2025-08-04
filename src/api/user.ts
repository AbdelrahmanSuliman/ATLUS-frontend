import axios from '@/utils/axios'

export const getUserDetails = async (userId: number) => {
    const res = await axios.get(`/users/${userId}`)
    return res.data.data
}

export const updateUserDetails = async(userId: number, username:string, email:string, password:string) => {
    const res = await axios.put(`/users/${userId}`, {username, email, password})
    return res.data
}   