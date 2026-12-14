import { User } from '@prisma/client'
import axios from 'axios'

export const updateUser = async ({
  bio,
  nickname,
  pfpImage,
  walletAddress,
}: Partial<User>) => {
  return axios
    .patch(
      '/api/users',
      {
        bio,
        nickname,
        pfpImage,
        walletAddress,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data',
        },
      },
    )
    .then(res => res.data)
}
