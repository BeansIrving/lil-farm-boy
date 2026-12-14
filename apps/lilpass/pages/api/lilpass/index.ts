import { NextApiRequest, NextApiResponse } from 'next'
import {
  getLilPassByAccount,
  postLilPass,
} from '../../../utils/lib/mongo/lilpass'
import Cors from 'cors'
import Error from 'next/error'
interface LILPASS {
  account: string
  twitterHandle: string
  discordUsername: string
  knowLFB: string
  community: string
  artOrTech: string
  nft: string
  cotlin: string
  status: string
}

const cors = Cors({
  origin: true,
  // methods: ['POST', 'GET', 'HEAD'],
  methods: ['GET', 'HEAD'],
})

function runMiddleware(
  req: NextApiRequest,
  res: NextApiResponse,
  fn: Function,
) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result)
      }

      return resolve(result)
    })
  })
}

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  await runMiddleware(req, res, cors)

  if (req.method === 'GET') {
    try {
      const account = String(req?.query?.account) ?? ''
      const { lilpass, error } = await getLilPassByAccount(account)

      if (error) {
        return res.status(500).json({ error })
      }

      return res.status(200).json({ lilpass })
    } catch (err) {
      return res.status(500).json({ error: 'Oops, something went wrong!' })
    }
  // } else if (req.method === 'POST') {
  //   const accessToken = req.headers.authorization

  //   if (accessToken !== `Bearer ${process.env.API_TOKEN}`)
  //     return res.status(401).end('Error 401. Unauthorized.')

  //   try {
  //     const data: LILPASS = req.body

  //     if (
  //       !data?.account ||
  //       !data?.twitterHandle ||
  //       !data?.discordUsername ||
  //       !data?.knowLFB ||
  //       !data?.community ||
  //       !data?.artOrTech ||
  //       !data?.nft ||
  //       !data?.cotlin ||
  //       !data?.status
  //     ) {
  //       return res.status(400).json({ error: 'All fields are required' })
  //     }

  //     // Check if user is already registered
  //     const { lilpass, error } = await getLilPassByAccount(data?.account)
  //     if (
  //       lilpass?.account === data?.account ||
  //       lilpass?.twitterHandle === data?.twitterHandle ||
  //       lilpass?.discordUsername === data?.discordUsername
  //     ) {
  //       return res.status(500).json({ error: 'User is already registered' })
  //     }

  //     // Register user
  //     const { lilpass: lilpassPost, error: errorPost } = await postLilPass(data)

  //     if (errorPost) {
  //       return res.status(500).json({ error: errorPost })
  //     }

  //     return res.status(200).json({ lilpassPost })
  //   } catch (err) {
  //     return res.status(500).json({ error: 'Oops, something went wrong!' })
  //   }
  }

  // res.setHeader('Allow', ['GET', 'POST'])
  res.setHeader('Allow', ['GET'])
  res.status(425).end(`Method ${req.method} is not allowed.`)
}

export default handler
