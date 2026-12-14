import nc from 'next-connect'
import { NextApiRequest, NextApiResponse } from 'next'
import { GETToken } from '../../../controllers/twitter'
require('dotenv').config()

const handler = nc<NextApiRequest, NextApiResponse>()

handler.get(GETToken)

export default handler
