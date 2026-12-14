import { User } from '@prisma/client'
import axios from 'axios'

export const fetchUser = async (walletAddress: String) => {
  const token = localStorage.getItem('token')

  return axios
    .get<User>(`/api/users?walletAddress=${walletAddress}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => res.data)
}
