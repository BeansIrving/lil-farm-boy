import prisma from '../../lib/prismadb'

export const clean = async () => {
  await prisma.$transaction(async tx => {
    await tx.session.deleteMany()
    await tx.user.deleteMany()
    await tx.contributions.deleteMany()
    await tx.rewards.deleteMany()
  })
}
