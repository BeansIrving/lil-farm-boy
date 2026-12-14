'use client'

import React, { useCallback, useState } from 'react'
import { Container } from 'components'
import { Textarea, Input, Button } from 'ui/components'
import TwitterSVG from 'public/assets/svg/twitter.svg'
import DiscordSVG from 'public/assets/svg/discord.svg'
import { useDropzone } from 'react-dropzone'
import { useAccount, useNetwork } from 'wagmi'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'
import { useUserStore } from 'store/useUserStore'
import { useRouter } from 'next/navigation'
import { User } from '@prisma/client'
import { fetchUser } from 'lib/queries/fetchUser'
import { createUser } from 'lib/mutations/createUser'
import { updateUser } from 'lib/mutations/updateUser'
import Image from 'next/image'
import CloseRed from 'public/assets/svg/close-red.svg'

const Profile = () => {
  const { address, isConnected } = useAccount()
  const router = useRouter()
  const queryClient = useQueryClient()

  /**
   * ZUSTAND
   */
  const { setUser, deleteUser: clearUser } = useUserStore(state => state)

  const [formInputs, setFormInputs] = useState({
    nickname: '',
    bio: '',
    pfpImage: '',
    walletAddress: String(address),
  })
  const [pfpImage, setPfpImage] = useState('')

  const { data: currentUser, refetch: refetchProfile } = useQuery({
    queryFn: () => fetchUser(String(address)),
    queryKey: ['profile'],
    onSuccess(data) {
      setUser(data)
    },
    enabled: isConnected ? true : false,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  })

  const { mutate: handleCreate } = useMutation({
    mutationFn: createUser,
    async onSuccess() {
      await refetchProfile()
      queryClient.invalidateQueries(['profile'])
    },
  })

  const { mutate: handleUpdate } = useMutation({
    mutationFn: updateUser,
    async onSuccess() {
      await refetchProfile()
      queryClient.invalidateQueries(['profile'])
    },
  })

  const onDrop = useCallback(
    (acceptedFiles: any) => {
      if (acceptedFiles?.length) {
        setFormInputs({
          ...formInputs,
          pfpImage: acceptedFiles[0],
        })
        setPfpImage(URL.createObjectURL(acceptedFiles[0]))
      }
    },
    [formInputs],
  )

  const { getRootProps, getInputProps, isDragActive, isFocused, isDragReject } =
    useDropzone({
      noClick: true,
      maxSize: 1024 * 1024 * 1,
      onDrop,
      onDropRejected(fileRejections) {
        alert(fileRejections[0].errors[0].message)
      },
      accept: {
        'image/*': ['.jpg', '.jpeg', '.png', '.svg'],
      },
    })

  function removeFile() {
    setFormInputs({
      ...formInputs,
      pfpImage: '',
    })
    setPfpImage('')
  }
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormInputs(prev => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      }
    })
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!currentUser) {
      handleCreate({
        nickname: formInputs.nickname,
        bio: formInputs.bio,
        pfpImage: formInputs.pfpImage,
        walletAddress: String(address),
      })
    } else {
      handleUpdate({
        nickname: formInputs.nickname,
        bio: formInputs.bio,
        pfpImage: formInputs.pfpImage,
        walletAddress: String(address),
      })
    }
  }

  return (
    <Container title="Profile">
      <form onSubmit={handleSubmit}>
        <div
          {...getRootProps({ className: 'dropzone' })}
          className="grid grid-cols-1 gap-4 lg:grid-cols-[35%,40%] xl:lg-grid-cols-[35%,40%] font-roundo"
        >
          <div className="flex items-center justify-center w-full ">
            {/* IMAGE */}
            <div className="max-w-[400px] border-2 border-gray-200 border-dashed aspect-square w-full relative flex items-center justify-center rounded-2xl">
              {pfpImage ? (
                <>
                  <Image
                    src={pfpImage}
                    alt="Profile Picture"
                    className="rounded-lg"
                    fill={true}
                    onLoad={() => URL.revokeObjectURL(formInputs.pfpImage)}
                  />
                  <button
                    onClick={removeFile}
                    className="absolute cursor-pointer -top-2 -right-2"
                    type="button"
                  >
                    <CloseRed />
                  </button>
                </>
              ) : (
                <div className={`${isFocused && 'cursor-pointer'}`}>
                  <input {...getInputProps} className="hidden" />
                  {isDragActive ? (
                    <p className="p-4 text-center text-black">
                      Drop your nft here.
                    </p>
                  ) : currentUser?.pfpImage ? (
                    <Image
                      src={
                        process.env.NEXT_PUBLIC_RESOURCE_ASSETS_URL! +
                        currentUser?.pfpImage!
                      }
                      alt="Profile Picture"
                      className="rounded-lg"
                      fill={true}
                    />
                  ) : (
                    <p className="p-4 text-center text-black">
                      Drop your nft here.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="">
            <Input
              id={'nickname'}
              placeholder={'Nickname'}
              value={formInputs.nickname}
              onChange={handleChange}
              autoFocus
            />

            <Textarea
              id="bio"
              placeholder="Bio"
              value={formInputs.bio}
              onChange={handleChange}
              height="150px"
              maxLength={100}
            />

            <Button variant="forest" type="submit" className="rounded-2xl">
              {currentUser ? 'Save Changes' : 'Create Profile'}
            </Button>

            <div className="flex flex-col items-center justify-center gap-4 my-4 text-white md:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                className="bg-[#00AAEC] w-full py-3 flex items-center justify-center rounded-2xl hover:brightness-125 disabled:bg-[#00a9ec62] disabled:cursor-default disabled:hover:brightness-100 gap-4"
                disabled={currentUser?.twitterHandle ? true : false}
                onClick={async () => {
                  const response = await axios.post('/api/twitter')
                  if (response.data) {
                    window.location.href = response.data?.redirectUri as any
                  }
                }}
              >
                <TwitterSVG width={20} height={20} />
                <span>
                  {currentUser?.twitterHandle
                    ? currentUser.twitterHandle
                    : 'Link Twitter'}
                </span>
              </button>

              <button
                type="button"
                className="bg-[#5865F2] w-full py-3 flex items-center justify-center rounded-2xl hover:brightness-125 disabled:bg-[#5865F262] disabled:cursor-default disabled:hover:brightness-100 gap-4"
                disabled={currentUser?.discordAccount ? true : false}
                onClick={() => {
                  window.location.href =
                    'https://discord.com/api/oauth2/authorize?client_id=1081180726675918899&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fapi%2Fdiscord%2Fcallback&response_type=code&scope=identify'
                }}
              >
                <DiscordSVG width={20} height={20} />
                <span>
                  {currentUser?.discordAccount
                    ? currentUser.discordAccount
                    : 'Link Discord'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </Container>
  )
}

export default Profile
