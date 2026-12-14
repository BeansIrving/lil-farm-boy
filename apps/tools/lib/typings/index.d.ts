import { RaffleEntries, Raffler, Raffles, User, Wallet } from '@prisma/client'

type IUserRawType = Pick<User, 'bio' | 'nickname' | 'pfpImage'>
type IWalletRawType = Pick<Wallet, 'address' | 'chain'>
export interface IUserRequest {
  user: IUserRawType
  wallet: Wallet
}

export interface IUserResponse {
  user: User
  wallet: Wallet
}

export interface ITokenizedUser extends User {
  token: string
}

export interface IRaffleRequest extends Raffles {}

export interface IRafflerRequest extends Raffler {}
