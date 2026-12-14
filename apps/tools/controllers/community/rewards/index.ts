import { getCookie } from 'cookies-next'
import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prismadb'

export const POSTRewards = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { twitterId } = req.query
    const { tweetId } = req.body

    const walletAddress = getCookie('walletAddress', { req, res })
    const user = await prisma.user.findUnique({
      where: {
        walletAddress: String(walletAddress),
      },
      include: {
        contributions: true,
      },
    })

    if (twitterId === 'undefined' || !twitterId) {
      return res.status(400).json({
        message: 'Bad Request',
      })
    }

    if (!walletAddress || !user) {
      return res.status(401).json({
        message: 'Unauthorized',
      })
    }

    if (user.contributions.filter(c => c.tweetId === tweetId).length === 3) {
      const isRewardsClaimed = await prisma.rewards.findUnique({
        where: {
          tweetId: String(tweetId),
        },
      })

      if (isRewardsClaimed) {
        return res.status(409).json({
          message: 'Rewards already claimed',
        })
      }

      await prisma.user.update({
        where: {
          walletAddress: String(walletAddress),
        },
        data: {
          exp: {
            increment: 100,
          },
          innoPoints: {
            increment: 100,
          },
          rewards: {
            create: {
              tweetId: String(tweetId),
              twitterId: String(twitterId),
              expReward: 100,
              innoPointsReward: 0,
            },
          },
        },
      })

      res.status(200).json({
        message: 'Claiming Rewards. Please wait...',
      })
    } else {
      return res.status(409).json({
        message: "You haven't completed the task yet. Please try again.",
      })
    }
  } catch (error) {
    console.log({ error })
    return res.status(500).json({
      message: 'Oops. something went wrong.',
    })
  }
}
