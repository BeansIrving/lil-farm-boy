import nc from 'next-connect'
import { NextApiRequest, NextApiResponse } from 'next'
import { POSTToken } from '../../../controllers/twitter'
require('dotenv').config()

const handler = nc<NextApiRequest, NextApiResponse>()

handler.post(POSTToken)

export default handler
