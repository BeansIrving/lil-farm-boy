'use client'
import Heart from '/public/assets/svg/heart.svg'
import Retweet from '/public/assets/svg/retweet.svg'
import Reply from '/public/assets/svg/reply.svg'
import Loader from './Loader'

enum ButtonState {
  Default,
  Hover,
  Active,
  Disabled,
}

interface User {
  name: string
  profile_image_url: string
  username: string
  id: string
}

interface TwitterButtonsProps {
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
    createdAt: string
  }
  onClick: (tweetId: string, interactionType: string) => void
  isLoading: boolean
}

const buttons = [
  {
    icon: <Heart />,
    interactionType: 'Like',
    /*     onClick: (tweetId: string, interactionType: string = 'LIKE') => {},
     */
  },
  {
    icon: <Retweet />,
    interactionType: 'Retweet',
    /*     onClick: (tweetId: string, interactionType: string = 'RETWEET') => {},
     */
  },
  {
    icon: <Reply />,
    interactionType: 'Reply',
    /*     onClick: (tweetId: string, interactionType: string = 'REPLY') => {},
     */
  },
]

const TwitterButtons = ({
  mission,
  onClick,
  isLoading,
}: TwitterButtonsProps) => {
  return (
    <div className="flex flex-wrap gap-4 ">
      {buttons.map(button => {
        return (
          <button
            className="flex items-center gap-2 px-3 py-2 text-white duration-200 rounded-md bg-twitter-default hover:scale-105"
            key={button.interactionType}
            onClick={() => {
              console.log({ mission })
              onClick(mission.tweetId, button.interactionType)
            }}
          ></button>
        )
      })}
    </div>
  )
}

export default TwitterButtons
