'use client'

import axios, { AxiosError } from 'axios'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useMutation, useQueryClient } from 'wagmi'
import Heart from '/public/assets/svg/heart.svg'
import Retweet from '/public/assets/svg/retweet.svg'
import Reply from '/public/assets/svg/reply.svg'
import Close from '/public/assets/svg/close.svg'
import ProfileSVG from 'public/assets/svg/profile.svg'
import { useUserStore } from 'store/useUserStore'
import Loader from './Loader'
import Link from 'next/link'
import { Modal } from 'ui/components'

interface User {
  name: string
  profile_image_url: string
  username: string
  id: string
  url: string
}

interface MissionProps {
  twitterId: string
  mission: {
    tweetId: string
    exp: number
    innoPoints: number
    text: string
    user: User
    points:
      | {
          id: string
          interactionType: string
          tweetId: string
          userId: string
        }[]
      | null
    reply_count: number
    retweet_count: number
    like_count: number
    created_at: string
    isExpired: boolean
    isClaimed: boolean
  }
  refetch: () => void
}

type interactionType = 'LIKE' | 'RETWEET' | 'REPLY'

interface IGetMissionBody {
  tweetId: string
  interactionType: interactionType
  reply?: string
}

const MissionCards = ({ mission, twitterId, refetch }: MissionProps) => {
  const [replyText, setReplyText] = useState<string>('')
  const [isReplying, setIsReplying] = useState<boolean>(false)
  const [isClaiming, setIsClaiming] = useState<boolean>(false)
  const [clickedMission, setClickedMission] = useState<MissionProps['mission']>(
    {} as MissionProps['mission'],
  )
  const [interactionType, setInteractionType] = useState<interactionType>(
    '' as interactionType,
  )
  const { user } = useUserStore(state => state)

  const queryClient = useQueryClient()

  async function interactToTwitter({
    interactionType,
    reply,
    tweetId,
  }: IGetMissionBody) {
    const response = await axios.post(
      `/api/community/${twitterId}/missions`,
      {
        tweetId,
        interactionType,
        reply,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      },
    )

    return response.data
  }

  async function claimRewards(tweetId: string) {
    const response = await axios.post(
      `/api/community/${twitterId}/rewards`,
      {
        tweetId,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      },
    )

    return response.data
  }

  const {
    mutate: interact,
    isLoading: isInteractLoading,
    isSuccess: isInteractSuccess,
    isError: isInteractError,
    error: interactError,
  } = useMutation({
    mutationFn: ({ interactionType, reply, tweetId }: IGetMissionBody) =>
      interactToTwitter({ interactionType, reply, tweetId }),
    onSuccess: () => {
      queryClient.invalidateQueries(['missions'])
      setIsReplying(false)
    },
  })

  const onClick = (tweetId: string, interactionType: interactionType) => {
    if (interactionType === 'REPLY') {
      setIsReplying(true)
    } else {
      setInteractionType(interactionType)
      interact({ interactionType, tweetId })
    }
  }

  const {
    mutate: claimUserRewards,
    isLoading: isClaimingRewardsLoading,
    isSuccess: isClaimingRewardsSuccess,
    isError: isClaimingRewardsError,
    error: claimRewardsError,
  } = useMutation({
    mutationFn: claimRewards,
    onSuccess: () => {
      queryClient.invalidateQueries(['missions'])
      setIsClaiming(false)
    },
  })

  const isLiked = mission.points?.find(
    point =>
      point?.interactionType === 'LIKE' && point?.tweetId === mission?.tweetId,
  )

  const isRetweeted = mission.points?.find(
    point =>
      point?.interactionType === 'RETWEET' &&
      point?.tweetId === mission?.tweetId,
  )

  const isReplied = mission.points?.find(
    point =>
      point?.interactionType === 'REPLY' && point?.tweetId === mission?.tweetId,
  )

  const isEligibleForRewards = mission.points?.length === 3

  useEffect(() => {
    if (isInteractSuccess) {
      setInteractionType('' as interactionType)
      refetch()
    }

    if (isClaimingRewardsSuccess) {
      setIsClaiming(false)
    }
    window.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClaiming(false)
        setIsReplying(false)
        console.log('Pressed Escape')
      }
    })

    return () => {
      window.removeEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsClaiming(false)
          setIsReplying(false)
          console.log('Pressed Escape')
        }
      })
    }
  }, [isInteractSuccess, isClaimingRewardsSuccess, refetch])

  return (
    <>
      <div
        className={`relative p-4 mb-4 bg-white shadow-xl h-min rounded-2xl font-redhat duration-200 break-inside-avoid ${
          isEligibleForRewards &&
          !mission.isClaimed &&
          'border-2 border-twitter-active hover:scale-[102%] cursor-pointer'
        }`}
        onClick={() => {
          if (isEligibleForRewards && !mission.isClaimed) {
            setIsClaiming(true)
            setClickedMission(mission)
          }
        }}
      >
        {/* NOTIFS */}
        {isEligibleForRewards && !mission.isClaimed && (
          <div className="absolute top-0 right-0 w-2 m-4 rounded-full cursor-pointer aspect-square bg-twitter-active animate-pulse" />
        )}

        <div className="flex">
          <div className="">
            <Image
              className="mr-4 rounded-full"
              src={mission?.user?.profile_image_url}
              alt="Twitter Profile"
              width={70}
              height={70}
            />
          </div>
          <div className="flex-1">
            <h1 className="font-bold">{mission.user.name}</h1>
            <div className="flex flex-wrap gap-2">
              <Link
                href={mission.user.url}
                className="text-twitter-disable"
                target={'_blank'}
                rel="no-referrer"
              >
                @{mission.user.username}
              </Link>
              <span className="text-twitter-disabled">
                {' '}
                &bull; {mission.created_at}
              </span>
            </div>
            <p className="py-4 break-normal whitespace-normal">
              {mission?.text}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className={`flex items-center gap-2 px-3 py-2 text-white duration-200 rounded-md hover:bg-twitter-hover active:bg-twitter-active hover:scale-105 ${
                  isLiked
                    ? 'bg-twitter-active pointer-events-none'
                    : mission.isExpired
                    ? 'bg-twitter-disabled pointer-events-none'
                    : 'bg-twitter-default'
                }`}
                onClick={() => onClick(mission.tweetId, 'LIKE')}
              >
                {isInteractLoading && interactionType === 'LIKE' ? (
                  <Loader type="Like" />
                ) : (
                  <>
                    <Heart />
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </>
                )}
              </button>

              <button
                className={`flex items-center gap-2 px-3 py-2 text-white duration-200 rounded-md  hover:bg-twitter-hover active:bg-twitter-active hover:scale-105 ${
                  isRetweeted
                    ? 'bg-twitter-active pointer-events-none'
                    : mission.isExpired
                    ? 'bg-twitter-disabled pointer-events-none'
                    : 'bg-twitter-default'
                }`}
                onClick={() => onClick(mission.tweetId, 'RETWEET')}
              >
                {isInteractLoading && interactionType === 'RETWEET' ? (
                  <Loader type="Retweet" />
                ) : (
                  <>
                    <Retweet />
                    <span>{isRetweeted ? 'Retweeted' : 'Retweet'}</span>
                  </>
                )}
              </button>

              <button
                className={`flex items-center gap-2 px-3 py-2 text-white duration-200 rounded-md  hover:bg-twitter-hover active:bg-twitter-active hover:scale-105 ${
                  isReplied
                    ? 'bg-twitter-active pointer-events-none'
                    : mission.isExpired
                    ? 'bg-twitter-disabled pointer-events-none'
                    : 'bg-twitter-default'
                }`}
                onClick={() => onClick(mission.tweetId, 'REPLY')}
              >
                <Reply />
                <span>{isReplied ? 'Replied' : 'Reply'}</span>
              </button>
            </div>

            {isInteractError && (
              <div className="flex items-center justify-center gap-2">
                <span className="text-red-500">
                  {String(interactError) ?? 'Something went wrong...'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {isReplying && (
        <Modal portalContainer="modal-root">
          <div className="font-redhat bg-white text-black rounded-2xl p-4 border-t-2 border-gray-200 max-w-[500px] w-full relative">
            <Close
              onClick={() => {
                setIsReplying(false)
              }}
              className="absolute top-0 right-0 w-5 m-4 cursor-pointer fill-twitter-disabled aspect-square"
            />

            <div className="flex gap-4">
              <div className="flex flex-col items-center justify-center">
                <Image
                  className="rounded-full"
                  src={mission?.user?.profile_image_url}
                  alt="Twitter Profile"
                  width={70}
                  height={70}
                />

                <div className="w-[1px] rounded-xl bg-twitter-disabled h-full mt-3" />
              </div>
              <div className="flex-1 mb-4">
                <h1 className="text-lg font-bold">{mission.user.username}</h1>
                <div className="flex flex-wrap gap-2">
                  <h2 className="text-twitter-disabled">
                    @{mission.user.username}
                  </h2>
                  <span className="text-twitter-disabled">
                    {' '}
                    &bull; {mission.created_at}
                  </span>
                </div>
                <p className="my-4 whitespace-normal">{mission.text}</p>
              </div>
            </div>

            <div className="flex gap-4 my-3">
              <div className="">
                {user.pfpImage ? (
                  <Image
                    src={
                      process.env.NEXT_PUBLIC_RESOURCE_ASSETS_URL +
                      user.pfpImage
                    }
                    alt="Profile Picture"
                    width={70}
                    height={70}
                    className="mr-3 rounded-full"
                  />
                ) : (
                  <ProfileSVG height={40} width={40} />
                )}
              </div>
              <div className="flex-1">
                <textarea
                  className="w-full h-32 p-2 bg-white border-2 border-gray-200 resize-none rounded-xl"
                  placeholder="Tweet your reply"
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                className="flex items-center gap-2 px-3 py-2 text-white duration-200 rounded-md bg-twitter-default hover:scale-105"
                onClick={() => {
                  {
                    replyText
                      ? interact({
                          interactionType: 'REPLY',
                          tweetId: mission.tweetId,
                          reply: replyText,
                        })
                      : alert('Please enter a reply text')
                  }
                }}
              >
                {isInteractLoading && interactionType === 'REPLY' ? (
                  <Loader type="Reply" />
                ) : (
                  <>
                    <Reply />
                    <span>Reply</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isClaiming && clickedMission && (
        <Modal portalContainer="modal-root">
          <div className="font-roundo relative p-8 bg-white text-black rounded-2xl px-4 grid place-items-center gap-4 max-w-[500px] w-full">
            <Close
              onClick={() => {
                setIsClaiming(false)
              }}
              className="absolute top-0 right-0 w-5 m-4 cursor-pointer fill-twitter-disabled aspect-square"
            />
            {user.pfpImage && (
              <Image
                src={
                  process.env.NEXT_PUBLIC_RESOURCE_ASSETS_URL + user.pfpImage
                }
                alt="Profile Picture"
                width={70}
                height={70}
                className="rounded-full"
              />
            )}
            <div className="grid place-items-center">
              <span className="text-2xl font-black">
                Yeehaw {user.nickname}!
              </span>
              <p className="text-[18px] leading-[24px] text-twitter-disabled">
                You&lsquo;ve earned 100 InnoPoints.
              </p>
            </div>

            <button
              className={`${
                isClaimingRewardsLoading && 'pointer-events-none'
              } bg-[#E28F21] text-white p-3 rounded-xl font-medium`}
              onClick={() => claimUserRewards(clickedMission.tweetId)}
            >
              {isClaimingRewardsLoading ? 'Claiming Points...' : 'Claim Points'}
            </button>

            {isClaimingRewardsError && (
              <div className="flex items-center justify-center gap-2">
                <span className="text-red-500">
                  {/* @ts-ignore */}
                  {String(claimRewardsError?.response?.data?.message) ??
                    'Something went wrong...'}
                </span>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  )
}

export default MissionCards
