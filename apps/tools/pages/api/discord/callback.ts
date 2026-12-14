import nc from 'next-connect'
import { NextApiRequest, NextApiResponse } from 'next'

import { GETToken } from '../../../controllers/discord'

const handler = nc<NextApiRequest, NextApiResponse>()

handler.get(GETToken)

export default handler
