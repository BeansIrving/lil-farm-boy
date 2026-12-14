import { MongoClient } from 'mongodb'
import clientPromise from '.'
interface LilPass {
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

interface GetLilPassByAccountResult {
  lilpass?: LilPass
  error?: string
}

interface PostLilPassResult {
  lilpass?: any
  error?: string
}

let client: MongoClient
let db: any
let lilpass: any

async function init() {
  if (db) return
  try {
    client = await clientPromise
    db = await client.db(process.env.MONGODB_DB_NAME)
    lilpass = await db.collection(process.env.MONGODB_COLLECTION_NAME ?? '')
  } catch (err: any) {
    throw new Error(err)
  }
}

;(async () => {
  await init()
})()

/* * * * * * *
 *  LIL PASS  *
 * * * * * * */

export async function getLilPassByAccount(
  account: string,
): Promise<GetLilPassByAccountResult> {
  try {
    if (!lilpass) await init()
    const result = await lilpass
      .find(
        { account: account },
        { account: 1, twitterHandle: 1, discordUsername: 1, _id: 0 },
      )
      .toArray()

    return { lilpass: result[0] }
  } catch (err) {
    return { error: 'Failed to fetch lil pass!' }
  }
}

export async function postLilPass(data: LilPass): Promise<PostLilPassResult> {
  try {
    if (!lilpass) await init()

    const result = await lilpass.insertOne({
      account: data.account,
      twitterHandle: data.twitterHandle,
      discordUsername: data.discordUsername,
      knowLFB: data.knowLFB,
      community: data.community,
      artOrTech: data.artOrTech,
      nft: data.nft,
      cotlin: data.cotlin,
      status: data.status,
    })

    return { lilpass: result }
  } catch (err) {
    return { error: 'Failed to register lil pass!' }
  }
}
