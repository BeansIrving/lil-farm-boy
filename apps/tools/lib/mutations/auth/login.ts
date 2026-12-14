import axios from 'axios'
import { ITokenizedUser } from 'lib/typings'

export const login = async ({ walletAddress }: { walletAddress: string }) => {
  return axios
    .post<ITokenizedUser>('/api/auth', { walletAddress })
    .then(res => res.data)
}
