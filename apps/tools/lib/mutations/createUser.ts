import { User } from '@prisma/client'
import axios from 'axios'

export const createUser = async ({
  walletAddress,
  bio,
  nickname,
  pfpImage,
}: Partial<User>) => {
  return axios
    .post<User>(
      '/api/users',
      {
        walletAddress,
        bio,
        nickname,
        pfpImage,
      },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )
    .then(res => res.data)
}
