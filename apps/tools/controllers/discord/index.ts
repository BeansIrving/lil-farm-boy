import axios from 'axios'
import { getCookie } from 'cookies-next'
import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../lib/prismadb'

export const GETToken = async (req: NextApiRequest, res: NextApiResponse) => {
  const discordApiBaseUrl = 'https://discord.com/api'

  const clientId = process.env.DISCORD_CLIENT_ID ?? ''
  const clientSecret = process.env.DISCORD_CLIENT_SECRET ?? ''
  const redirectUri = process.env.DISCORD_CALLBACK_URL ?? ''

  const walletAddress = getCookie('walletAddress', { req, res })

  try {
    const { code } = req.query

    if (!code) {
      return res.status(400).json({ error: 'Missing code parameter' })
    }

    const params = new URLSearchParams()
    params.append('client_id', clientId)
    params.append('client_secret', clientSecret)
    params.append('grant_type', 'authorization_code')
    params.append('code', code.toString())
    params.append('redirect_uri', redirectUri)

    const tokenResponse = await axios.post(
      `${discordApiBaseUrl}/oauth2/token`,
      params,
    )

    const userResponse = await axios.get(`${discordApiBaseUrl}/users/@me`, {
      headers: {
        Authorization: `Bearer ${tokenResponse.data.access_token}`,
      },
    })

    const existingUser = await prisma.user.findUnique({
      where: {
        walletAddress: String(walletAddress),
      },
    })

    if (existingUser?.discordAccount === userResponse.data.username) {
      return res.status(200).json({
        message: 'This discord account is already linked.',
      })
    }

    await prisma.user.update({
      where: {
        walletAddress: String(walletAddress),
      },
      data: {
        discordAccount: userResponse.data.username,
      },
    })

    res.redirect('/profile')
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Oops. something went wrong.',
    })
  }
}
