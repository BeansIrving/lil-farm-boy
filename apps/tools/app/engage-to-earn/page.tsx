'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Modal } from 'ui/components'
import Diamond from 'public/assets/svg/diamond.svg'
import Heart from 'public/assets/svg/heart.svg'
import Retweet from 'public/assets/svg/retweet.svg'
import Reply from 'public/assets/svg/reply.svg'
import Close from 'public/assets/svg/close.svg'
import axios, { AxiosError } from 'axios'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Container } from 'components'
import MissionCards from 'components/MissionCards'

interface IGetMissionRequest {
  twitterId?: string
  pagination_token?: string
  since_id?: string
}

interface User {
  name: string
  profile_image_url: string
  username: string
  id: string
  url: string
}
interface IGetMissionResponse {
  pagination_token: {
    newest_id: string
    oldest_id: string
    result_count: number
    next_token?: string | undefined
  } & {
    previous_token?: string | undefined
  }
  missions: {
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
  }[]
}

const EngageToEarn = () => {
  const [twitterId, setTwitterId] = useState<string | undefined>(
    '1615730426592780288',
  )
  const [sinceId, setSinceId] = useState<string | undefined>(undefined)

  const getMissions = async ({
    twitterId,
    pagination_token = '',
    since_id = '',
  }: IGetMissionRequest) => {
    const response = await axios.get<IGetMissionResponse>(
      `api/community/${twitterId}/missions${
        pagination_token ? `?pagination_token=${pagination_token} ` : ''
      }${since_id ? `?since_id=${since_id} ` : ''}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      },
    )

    return response.data
  }

  useEffect(() => {
    window.addEventListener('scroll', trackScrolling)

    return () => {
      window.removeEventListener('scroll', trackScrolling)
    }
  })

  const {
    data: missions,
    fetchNextPage,
    hasNextPage,
    refetch,
    isLoading,
    error,
  } = useInfiniteQuery<IGetMissionResponse, Error, IGetMissionResponse>(
    ['missions', { twitterId }],
    async ({ pageParam }) => {
      const response = await getMissions({
        twitterId,
        pagination_token: pageParam,
        since_id: sinceId,
      })
      return {
        pagination_token: response.pagination_token,
        missions: response.missions,
      }
    },
    {
      getNextPageParam: (lastPage, allPages) => {
        return lastPage.pagination_token?.next_token || undefined
      },
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      onSuccess(data) {
        console.log({ data })
      },
    },
  )

  function trackScrolling() {
    if (
      window.innerHeight + Math.ceil(window.pageYOffset) >=
      document.body.offsetHeight
    ) {
      if (hasNextPage) {
        fetchNextPage()
      }
    }
  }

  if (isLoading) return <div>Loading Missions...</div>
  if (error instanceof AxiosError) return <div>{error.message}</div>

  return (
    <div className="py-4 font-roundo">
      <h1 className="mb-5 font-semibold text-[36px] leading-[43px]">
        Engage-to-Earn
      </h1>
      <div className="relative columns-1 xl:columns-2 2xl:columns-3">
        {missions?.pages.map(mission =>
          mission.missions.map(mission => (
            <MissionCards
              mission={mission}
              twitterId={twitterId as string}
              refetch={refetch}
            />
          )),
        )}
      </div>
    </div>
  )
}

export default EngageToEarn
