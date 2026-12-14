import nc from 'next-connect'
import { NextApiRequest, NextApiResponse } from 'next'
import { checkTweetLinking } from '../middlewares/checkTweetLinking'
import prisma from '../../../lib/prismadb'

const handler = nc<NextApiRequest, NextApiResponse>()

handler.get(async (req, res) => {
  await prisma.contributions.deleteMany()
  await prisma.rewards.deleteMany()
  await prisma.session.deleteMany()
  await prisma.rewards.deleteMany()

  res.send({ message: 'All data deleted.' })
})

export default handler
