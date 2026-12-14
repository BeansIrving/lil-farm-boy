import { NextApiRequest, NextApiResponse } from 'next'
import { generateToken } from 'pages/api/utils/generateToken'
import prisma from '../../lib/prismadb'

export const login = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { walletAddress } = req.body as { walletAddress: string }

    const user = await prisma.user.findUnique({
      where: {
        walletAddress,
      },
    })

    if (!user) {
      return res.status(404).json({
        message: 'User not found.',
      })
    }

    return res.status(200).json({
      ...user,
      token: generateToken(String(user.walletAddress)),
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops. something went wrong.',
    })
  }
}
