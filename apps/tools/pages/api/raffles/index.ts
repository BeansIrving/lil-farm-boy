import nc from 'next-connect'
import type { NextApiRequest, NextApiResponse } from 'next'
import {
  DELETERaffle,
  GETRaffle,
  PATCHRaffle,
  POSTRaffle,
} from 'controllers/raffles'

const handler = nc<NextApiRequest, NextApiResponse>()

handler.post(POSTRaffle)
handler.get(GETRaffle)
handler.patch(PATCHRaffle)
handler.delete(DELETERaffle)
export default handler
