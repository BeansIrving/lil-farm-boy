import nc from 'next-connect'
import { NextApiRequest, NextApiResponse } from 'next'

import { POSTRewards } from '../../../../../controllers/community/rewards'

const handler = nc<NextApiRequest, NextApiResponse>()

handler.post(POSTRewards)

export default handler
