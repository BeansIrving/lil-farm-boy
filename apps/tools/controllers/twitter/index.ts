import { getCookie, setCookie } from 'cookies-next'
import { NextApiRequest, NextApiResponse } from 'next'
import { appClient } from 'pages/api/twitterClient'
import prisma from '../../lib/prismadb'

interface cookieSession {
  codeVerifier: string
  state: string
}

export const GETToken = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { state, code } = req.query

    console.log({ query: req.query })
    //* Here lies codeverifier and state,
    const session = getCookie('session', {
      req,
      res,
    })

    const cookie: cookieSession = JSON.parse(session as string)
    const walletAdress = getCookie('walletAddress', { req, res })
    const CALLBACK_URL = process.env.TWITTER_CALLBACK_URL ?? ''

    if (!cookie.codeVerifier || !cookie.state || !state || !code) {
      return res.status(400).send('You denied the app or your session expired.')
    }

    if (state !== cookie.state) {
      return res.status(400).send('Stored tokens did not match!')
    }

    const {
      client: loggedClient,
      accessToken,
      refreshToken,
      expiresIn,
      scope,
    } = await appClient.loginWithOAuth2({
      code: String(code),
      codeVerifier: cookie.codeVerifier,
      redirectUri: CALLBACK_URL,
    })

    if (loggedClient) {
      const me = loggedClient.v2.me()

      const exisitingUser = await prisma.user.findUnique({
        where: {
          walletAddress: String(walletAdress),
        },
      })

      if (exisitingUser?.twitterHandle === (await me).data.username) {
        return res.status(409).json({
          message: 'This twitter account is already linked to an account.',
        })
      }

      await prisma.user.update({
        where: {
          walletAddress: String(walletAdress),
        },
        data: {
          twitterHandle: (await me).data.username,
          session: {
            create: {
              accessToken,
              refreshToken,
              expiresIn,
              scope: String(scope),
            },
          },
        },
      })

      return res.status(200).redirect('/profile')
    }
  } catch (error) {
    console.log({ error })
    return res.status(500).json({
      message: 'Oops, something went wrong.',
    })
  }
}

export const POSTToken = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const CALLBACK_URL = process.env.TWITTER_CALLBACK_URL ?? ''

    const { url, codeVerifier, state } = appClient.generateOAuth2AuthLink(
      CALLBACK_URL,
      {
        scope: [
          'tweet.read',
          'tweet.write',
          'users.read',
          'like.write',
          'like.read',
          'follows.read',
          'follows.write',
          'offline.access',
        ],
      },
    )

    const generatedUrl = url

    setCookie(
      'session',
      { codeVerifier, state },
      {
        maxAge: 60 * 60 * 24,
        req,
        res,
      },
    )

    return res.status(201).json({
      redirectUri: generatedUrl,
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops, something went wrong',
    })
  }
}
