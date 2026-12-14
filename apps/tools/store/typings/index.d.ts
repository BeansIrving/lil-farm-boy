import { User, Wallet } from '@prisma/client'
import { IUserResponse } from 'lib/typings'

export type RawUserType = Omit<User, 'createdAt' | 'updatedAt'>

export interface UserState {
  user: RawUserType
  setUser: (user: User) => void
  deleteUser: () => void
}
