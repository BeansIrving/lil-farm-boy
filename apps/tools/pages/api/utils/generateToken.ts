import jwt from 'jsonwebtoken'

export const generateToken = (walletAddress: string) => {
  const secret = process.env.JWT_SECRET || 'LILFARMBOY-XYZ'

  console.log({ walletAddress })

  return jwt.sign({ walletAddress }, secret, {
    expiresIn: '1d',
  })
}
