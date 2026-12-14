import { NextApiRequest, NextApiResponse } from 'next'
import nc from 'next-connect'

import { login } from '../../../controllers/auth'

const handler = nc<NextApiRequest, NextApiResponse>()
handler.post(login)
export default handler
