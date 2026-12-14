import { NextApiRequest, NextApiResponse } from 'next'
import { IRafflerRequest } from 'lib/typings'
import prisma from '../../lib/prismadb'

export const POSTRaffler = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { discordAccount, twitterHandle, walletAddress } =
      req.body as IRafflerRequest

    const raffler = await prisma.raffler.findUnique({
      where: {
        walletAddress,
      },
    })

    if (raffler) {
      return res.status(400).json({
        message: 'Raffler already exists.',
      })
    }

    await prisma.raffler.create({
      data: {
        discordAccount,
        twitterHandle,
        walletAddress,
      },
    })

    return res.status(200).json({
      message: 'Raffler created successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const GETRaffler = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { walletAddress } = req.query

    if (walletAddress) {
      const raffler = await prisma.raffler.findFirst({
        where: {
          walletAddress: walletAddress as string,
        },
      })

      if (!raffler) {
        return res.status(400).json({
          message: 'Raffler does not exist.',
        })
      }

      return res.status(200).json(raffler)
    }

    const rafflers = await prisma.raffler.findMany()

    return res.status(200).json(rafflers)
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const PATCHRaffler = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { walletAddress } = req.query
    const { discordAccount, twitterHandle } = req.body as IRafflerRequest

    const raffler = await prisma.raffler.findUnique({
      where: {
        walletAddress: walletAddress as string,
      },
    })

    if (!raffler) {
      return res.status(400).json({
        message: 'Raffler does not exist.',
      })
    }

    await prisma.raffler.update({
      where: {
        walletAddress: walletAddress as string,
      },
      data: {
        discordAccount,
        twitterHandle,
      },
    })

    return res.status(200).json({
      message: 'Raffler updated successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const DELETERaffler = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { walletAddress } = req.query

    const raffler = await prisma.raffler.findUnique({
      where: {
        walletAddress: walletAddress as string,
      },
    })

    if (!raffler) {
      return res.status(400).json({
        message: 'Raffler does not exist.',
      })
    }

    await prisma.raffler.delete({
      where: {
        walletAddress: walletAddress as string,
      },
    })

    return res.status(200).json({
      message: 'Raffler deleted successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}
