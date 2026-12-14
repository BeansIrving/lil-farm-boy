import { NextApiHandler, NextApiRequest, NextApiResponse } from 'next'
import jwt from 'jsonwebtoken'
import prisma from '../../../lib/prismadb'

export async function isAuthenticated(
  req: NextApiRequest,
  res: NextApiResponse,
  next: () => void,
) {
  let token

  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]

    try {
      if (token) {
        const decoded = jwt.verify(
          token,
          process.env.JWT_SECRET ?? 'LILFARMBOY-XYZ',
        ) as {
          walletAddress: string
        }

        const user = await prisma.user.findUnique({
          where: {
            walletAddress: decoded.walletAddress,
          },
        })

        if (!user) {
          return res.status(404).json({
            message: 'User not found.',
          })
        }
        next()
      }
    } catch (error) {
      console.log(error)
      return res.status(500).json({
        message: 'Please login again to continue.',
      })
    }
  } else {
    return res.status(500).json({
      message: 'Please login to continue.',
    })
  }
}
