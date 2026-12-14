import type { NextApiRequest, NextApiResponse } from 'next'
import nc from 'next-connect'
import multer from 'multer'
import { S3Client } from '@aws-sdk/client-s3'
import multers3 from 'multer-s3'

import path from 'path'
import {
  GETUser,
  POSTUser,
  PATCHUser,
  DELETEUser,
} from '../../../controllers/users'

interface IRequestWithFile extends NextApiRequest {
  file: {
    fieldname: string
    originalname: string
    encoding: string
    mimetype: string
    destination: string
    filename: string
    path: string
    size: number
  }
}

const handler = nc<NextApiRequest, NextApiResponse>()
const s3 = new S3Client({
  credentials: {
    accessKeyId: process.env.RESOURCE_DIR_ACCESS_KEY ?? '',
    secretAccessKey: process.env.RESOURCE_DIR_SECRET_KEY ?? '',
  },
  region: 'ap-southeast-1',
})

const upload = multer({
  storage: multers3({
    s3: s3,
    bucket: 'lilfarmboy-xyz',
    acl: 'public-read',
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname })
    },
    key: function (req, file, cb) {
      cb(null, file.originalname)
    },
  }),
})

handler.use(upload.single('pfpImage'))

handler.post(POSTUser)
handler.get(GETUser)
handler.patch(PATCHUser)
handler.delete(DELETEUser)

export default handler

export const config = {
  api: {
    bodyParser: false, // Disallow body parsing, consume as stream
  },
}
