import { Session, User } from '@prisma/client'
import { getCookie } from 'cookies-next'
import dayjs from 'dayjs'
import { NextApiRequest, NextApiResponse } from 'next'
import { checkTweetLinking } from 'pages/api/middlewares/checkTweetLinking'
import { isAuthenticated } from 'pages/api/middlewares/isAuthenticated'
import { appClient, twitterBearer } from 'pages/api/twitterClient'
import { TwitterApi } from 'twitter-api-v2'
import prisma from '../../../lib/prismadb'

interface IPOSTMissionBody {
  tweetId: string
  interactionType: string
  reply?: string
}

async function interactToTweet(
  interactionType: string,
  user:
    | (User & {
        session: Session | null
      })
    | null,
  tweetId: string,
  reply: string | undefined,
) {
  let response = {}

  try {
    const client = new TwitterApi(String(user?.session?.accessToken))

    const loggedUser = await client.v2.me()
    console.log({ client, loggedUser })

    switch (interactionType.toUpperCase()) {
      case 'LIKE': {
        const likeResponse = await client.v2.like(loggedUser.data.id, tweetId)
        if (likeResponse.errors?.map(error => error)) {
          throw new Error('Error on like')
        }
        response = {
          ...likeResponse.data,
        }
        break
      }
      case 'RETWEET': {
        const retweetResponse = await client.v2.retweet(
          loggedUser.data.id,
          tweetId,
        )
        if (retweetResponse.errors?.map(error => error)) {
          throw new Error('Error on retweet')
        }
        response = {
          ...retweetResponse.data,
        }
        break
      }
      case 'REPLY': {
        const replyResponse = await client.v2.reply(String(reply), tweetId)
        if (replyResponse.errors?.map(error => error)) {
          throw new Error('Error on retweet')
        }

        response = {
          ...replyResponse.data,
        }
        break
      }
      default:
        break
    }

    return response
  } catch (error: unknown) {
    console.log('UPDATING TOKEN')
    console.log(error)
    const {
      client: refreshedClient,
      accessToken,
      refreshToken: newRefreshToken,
    } = await appClient.refreshOAuth2Token(String(user?.session?.refreshToken))

    await prisma.session.update({
      where: {
        id: user?.session?.id,
      },
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
    })

    response = {
      message: 'Token expired, interact again to get your reward.',
    }
  }
}

export const GETMissions = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  /*   isAuthenticated(req, res, async () => {
   */ try {
    const { twitterId, pagination_token, since_id } = req.query
    const userWallet = getCookie('walletAddress', { req, res })

    const user = await prisma.user.findUnique({
      where: {
        walletAddress: String(userWallet),
      },
      include: {
        contributions: true,
        session: true,
        rewards: true,
      },
    })

    if (!user) {
      return res.status(401).json({
        message: 'Unauthorized',
      })
    }

    const twitterUser = await twitterBearer.v2.user(String(twitterId), {
      'user.fields': ['profile_image_url', 'name', 'username', 'url'],
    })

    const response = await twitterBearer.v2.userTimeline(String(twitterId), {
      'tweet.fields': [
        'public_metrics',
        'text',
        'created_at',
        'id',
        'author_id',
      ],
      exclude: ['replies', 'retweets'],
      since_id: since_id ? String(since_id) : undefined,
      max_results: 5,
      pagination_token: pagination_token ? String(pagination_token) : undefined,
    })

    console.log({ meta: response.meta })

    if (!twitterUser.data) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    if (response.errors.length > 0) {
      console.log({
        errors: response.errors.map(error => error.reason),
      })
      return res.status(500).json({
        message: 'Oops. something went wrong.',
      })
    }

    const missions = response.tweets.map(tweet => {
      return {
        tweetId: tweet.id,
        exp: 100,
        innoPoints: 100,
        text: tweet.text,
        user: {
          name: twitterUser.data.name,
          profile_image_url: twitterUser.data.profile_image_url,
          username: twitterUser.data.username,
          id: twitterUser.data.id,
          url: twitterUser.data.url,
        },
        points: user.contributions.filter(
          contribution => contribution.tweetId === tweet.id,
        ),
        reply_count: tweet.public_metrics?.reply_count ?? 0,
        retweet_count: tweet.public_metrics?.retweet_count ?? 0,
        like_count: tweet.public_metrics?.like_count ?? 0,
        created_at: dayjs(tweet.created_at).format('MMM DD'),
        isExpired: dayjs().isAfter(dayjs(tweet.created_at).add(3, 'day')),
        isClaimed: user.rewards.some(reward => reward.tweetId === tweet.id),
      }
    })

    res.status(200).json({
      //response: response.meta,
      pagination_token: response.meta,
      missions,
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops. something went wrong.',
    })
  }
}

export const POSTMissions = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  isAuthenticated(req, res, async () => {
    checkTweetLinking(req, res, async () => {
      try {
        const { twitterId } = req.query
        const { tweetId, interactionType, reply } = req.body as IPOSTMissionBody

        const walletAddress = getCookie('walletAddress', { req, res })

        const user = await prisma.user.findUnique({
          where: {
            walletAddress: String(walletAddress),
          },
          include: {
            session: true,
          },
        })

        if (twitterId === 'undefined') {
          return res.status(400).json({
            message: 'Missing twitterId',
          })
        }

        if (!user) {
          return res.status(401).json({
            message: 'Unauthorized',
          })
        }

        const response = await interactToTweet(
          String(interactionType.toUpperCase()),
          user,
          tweetId,
          reply ?? undefined,
        )

        const isInteracted = await prisma.contributions.findFirst({
          where: {
            tweetId: String(tweetId),
            interactionType: String(interactionType).toUpperCase(),
          },
        })

        if (isInteracted) {
          return res.status(400).json({
            message: 'Already interacted',
          })
        } else {
          await prisma.contributions.create({
            data: {
              tweetId: String(tweetId),
              interactionType: String(interactionType),
              user: {
                connect: {
                  walletAddress: String(walletAddress),
                },
              },
            },
          })
        }
        res.json({
          response,
        })
      } catch (error) {
        console.log({ error })
        return res.status(500).json({
          message: 'Oops. something went wrong.',
        })
      }
    })
  })
}
