import { TwitterApi } from 'twitter-api-v2'

//* oauth1.0
const client = new TwitterApi({
  appKey: process.env.TWITTER_CONSUMER_API_KEY ?? '',
  appSecret: process.env.TWITTER_CONSUMER_SECRET_KEY ?? '',
  accessToken: process.env.TWITTER_ACCESS_TOKEN ?? '',
  accessSecret: process.env.TWITTER_ACCESS_TOKEN_SECRET ?? '',
})

//* oauth2.0
const app = new TwitterApi({
  clientId: process.env.TWITTER_CLIENT_ID ?? '',
  clientSecret: process.env.TWITTER_CLIENT_SECRET ?? '',
})

//* app-only auth
const bearer = new TwitterApi(process.env.TWITTER_BEARER_TOKEN ?? '')

export const twitterClient = client.readWrite
export const appClient = app.readWrite
export const twitterBearer = bearer.readWrite
