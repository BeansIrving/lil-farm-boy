import multer from 'multer'
import { NextApiRequest, NextApiResponse } from 'next'
import { isAuthenticated } from 'pages/api/middlewares/isAuthenticated'
import prisma from '../../lib/prismadb'
import { DeleteObjectCommand } from '@aws-sdk/client-s3'

interface IUserRequest {
  pfpImage: string
  nickname: string
  bio: string
  walletAddress?: string
}

interface IRequestWithFile extends NextApiRequest {
  file: {
    fieldname: string
    originalname: string
    encoding: string
    mimetype: string
    destination: string
    filename: string
    path: string
    size: number
  }
}

//@desc: GET User
//@route: GET /api/users
//@access: Private
export const GETUser = async (req: NextApiRequest, res: NextApiResponse) => {
  isAuthenticated(req, res, async () => {
    try {
      const { walletAddress } = req.query as { walletAddress: string }

      const user = await prisma.user.findUnique({
        where: {
          walletAddress,
        },
        /* include: {
          session: true,
        }, */
      })

      if (!user) {
        return res.status(404).json({
          message: 'User not found.',
        })
      }

      return res.status(200).json(user)
    } catch (error) {
      console.log({ error })
      return res.status(500).json({
        message: 'Oops, something went wrong.',
      })
    }
  })
}

//@desc: POST User
//@route: POST /api/users
//@access: Public
export const POSTUser = async (req: IRequestWithFile, res: NextApiResponse) => {
  try {
    const { bio, nickname, pfpImage, walletAddress } = req.body as IUserRequest

    console.log(req.file)
    const existingUser = await prisma.user.findUnique({
      where: {
        walletAddress,
      },
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'Please login using the wallet associated with this account.',
      })
    }

    await prisma.user.create({
      data: {
        bio,
        nickname,
        pfpImage: typeof req.file === 'undefined' ? '' : req.file.originalname,
        walletAddress: walletAddress!,
      },
    })

    return res.status(201).json({
      message: 'Account Created.',
    })
  } catch (error) {
    console.log({ error })
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

//@desc: PATCH User
//@route: PATCH /api/users
//@access: Private
export const PATCHUser = async (
  req: IRequestWithFile,
  res: NextApiResponse,
) => {
  try {
    const { bio, nickname, pfpImage, walletAddress } = req.body as IUserRequest

    const existingUser = await prisma.user.findUnique({
      where: {
        walletAddress,
      },
    })

    if (!existingUser) {
      return res.status(409).json({
        message: 'User not found.',
      })
    }

    await prisma.user.update({
      where: {
        walletAddress,
      },
      data: {
        bio,
        pfpImage:
          typeof req.file === 'undefined'
            ? existingUser.pfpImage
            : req.file.originalname,
        nickname,
      },
    })

    res.status(200).json({
      message: 'Account updated.',
    })
  } catch (error) {
    console.log({ error })
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

//@desc: DELETE User
//@route: DELETE /api/users
//@access: Private
export const DELETEUser = async (req: NextApiRequest, res: NextApiResponse) => {
  isAuthenticated(req, res, async () => {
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

      await prisma.user.delete({
        where: {
          walletAddress,
        },
      })
      return res.status(200).json({
        message: 'Account deleted.',
      })
    } catch (error) {
      console.log({ error })
      return res.status(500).json({
        message: 'Oops, something went wrong',
      })
    }
  })
}
