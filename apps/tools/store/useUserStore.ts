import { create } from 'zustand'
import { mountStoreDevtool } from 'simple-zustand-devtools'
import { UserState, RawUserType } from './typings'

export const useUserStore = create<UserState>(set => ({
  user: {
    id: '',
    walletAddress: '',
    nickname: '',
    bio: '',
    exp: 0,
    innoPoints: 0,
    twitterHandle: '',
    discordAccount: '',
    pfpImage: '',
    session: '',
  },
  setUser(user: RawUserType) {
    set({
      user,
    })
  },
  deleteUser() {
    set({
      user: {
        id: '',
        walletAddress: '',
        nickname: '',
        bio: '',
        exp: 0,
        innoPoints: 0,
        twitterHandle: '',
        discordAccount: '',
        pfpImage: '',
      },
    })
  },
}))

if (process.env.NODE_ENV === 'development') {
  mountStoreDevtool('User', useUserStore)
}
