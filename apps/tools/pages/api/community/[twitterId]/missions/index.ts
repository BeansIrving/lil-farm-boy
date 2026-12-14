import { NextApiRequest, NextApiResponse } from 'next'
import nc from 'next-connect'

import {
  GETMissions,
  POSTMissions,
} from '../../../../../controllers/community/missions'

const handler = nc<NextApiRequest, NextApiResponse>()

handler.get(GETMissions)
handler.post(POSTMissions)

export default handler
