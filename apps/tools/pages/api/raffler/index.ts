import nc from 'next-connect'
import type { NextApiRequest, NextApiResponse } from 'next'

import {
  POSTRaffler,
  GETRaffler,
  DELETERaffler,
  PATCHRaffler,
} from '../../../controllers/raffler'
const handler = nc<NextApiRequest, NextApiResponse>()

handler.post(POSTRaffler)
handler.get(GETRaffler)
handler.patch(PATCHRaffler)
handler.delete(DELETERaffler)

export default handler
