import { getCookie } from 'cookies-next'
import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prismadb'

export async function checkTweetLinking(
  req: NextApiRequest,
  res: NextApiResponse,
  next: () => void,
) {
  try {
    const walletAddress = getCookie('walletAddress', { req, res })

    const user = await prisma.user.findUnique({
      where: {
        walletAddress: String(walletAddress),
      },
    })

    if (!user?.twitterHandle) {
      return res.status(401).json({
        message: 'Please link your twitter account to continue.',
      })
    }

    console.log('LINKED TWITTER')
    next()
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}
