import { IRaffleRequest } from 'lib/typings'
import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../lib/prismadb'

export const POSTRaffle = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const {
      projectName,
      projectDescription,
      projectImage,
      socials,
      startTime,
      endTime,
      ticketCost,
      ticketCount,
      rafflerId,
    } = req.body as IRaffleRequest

    const raffle = await prisma.raffles.findUnique({
      where: {
        projectName,
      },
    })

    if (raffle) {
      return res.status(409).json({
        message: 'Raffle already exists',
      })
    }

    await prisma.raffles.create({
      data: {
        projectName,
        projectDescription,
        projectImage,
        socials: JSON.stringify(socials),
        startTime,
        endTime,
        ticketCost,
        ticketCount,
        rafflerId,
      },
    })

    return res.status(200).json({
      message: 'Raffle created successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const GETRaffle = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { projectName } = req.query

    if (projectName) {
      const raffle = await prisma.raffles.findUnique({
        where: {
          projectName: String(projectName),
        },
      })

      if (!raffle) {
        return res.status(400).json({
          message: 'Raffle does not exist.',
        })
      }

      return res.status(200).json(raffle)
    }

    const raffles = await prisma.raffles.findMany()

    return res.status(200).json({
      raffles,
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const PATCHRaffle = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { projectName } = req.query

    if (!projectName) {
      return res.status(400).json({
        message: 'Project name is required.',
      })
    }

    const {
      projectName: newProjectName,
      projectDescription,
      projectImage,
      socials,
      startTime,
      endTime,
      ticketCost,
      ticketCount,
    } = req.body as IRaffleRequest

    const raffle = await prisma.raffles.findUnique({
      where: {
        projectName: String(projectName),
      },
    })

    if (!raffle) {
      return res.status(400).json({
        message: 'Raffle does not exist.',
      })
    }

    await prisma.raffles.update({
      where: {
        projectName: String(projectName),
      },
      data: {
        projectName: newProjectName,
        projectDescription,
        projectImage,
        socials: JSON.stringify(socials),
        startTime,
        endTime,
        ticketCost,
        ticketCount,
      },
    })

    return res.status(200).json({
      message: 'Raffle updated successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const DELETERaffle = async (
  req: NextApiRequest,
  res: NextApiResponse,
) => {
  try {
    const { projectName } = req.query

    if (!projectName) {
      return res.status(400).json({
        message: 'Project name is required.',
      })
    }

    const raffle = await prisma.raffles.findUnique({
      where: {
        projectName: String(projectName),
      },
    })

    if (!raffle) {
      return res.status(400).json({
        message: 'Raffle does not exist.',
      })
    }

    await prisma.raffles.delete({
      where: {
        projectName: String(projectName),
      },
    })

    return res.status(200).json({
      message: 'Raffle deleted successfully.',
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}
