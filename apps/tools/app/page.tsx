'use client'

import { POFCard } from 'components/Cards'
import EthereumSVG from 'public/assets/svg/ethereum.svg'
import USDCSVG from 'public/assets/svg/usdc.svg'
import USDollarSVG from 'public/assets/svg/usdollar.svg'
import Link from 'next/link'
import shortenAddress from 'ui/utils/helpers/shortenAddress'
import { useFetchWithdrawnFundsQuery } from "ui/gql/generated/graphql-operations"

enum Wallets {
  COMMUNITY = 'Community',
  TEAM = 'Team',
  PRODUCT = 'Product',
  HOWDY = 'The Howdy Studios',
}

enum Currency {
  ETH = 'Ethereum',
  USDC = 'USDC',
}

// Sample data
const transactions = [
  {
    hash: '0x68c924ff8ced9e2857e4837ab1703d58b4ab61e3b6e7167a3ac127de686c5104',
    timestamp: new Date('March 6, 2023'),
    wallet: Wallets.COMMUNITY,
    currency: Currency.ETH,
    amount: 4,
    message: 'Host multiple giveaways across all socials and discord',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x5fca552837e479e3da4449a454c2333add03a7772441a3d5f36da2a114eaf254',
    timestamp: new Date('March 16, 2023'),
    wallet: Wallets.PRODUCT,
    currency: Currency.USDC,
    amount: 8000,
    message: 'Start development of the mobile game',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x68c924ff8ced9e2857e4837ab1703d58b4ab61e3b6e7167a3ac127de686c5104',
    timestamp: new Date('April 2, 2023'),
    wallet: Wallets.TEAM,
    currency: Currency.USDC,
    amount: 6000,
    message:
      'Team salaries for 4 developers, 7 artists, 1 product manager, 1 social media manager and 3 collab managers',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x5fca552837e479e3da4449a454c2333add03a7772441a3d5f36da2a114eaf254',
    timestamp: new Date('April 27, 2023'),
    wallet: Wallets.COMMUNITY,
    currency: Currency.ETH,
    amount: 6,
    message: 'Host an artist contest',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x68c924ff8ced9e2857e4837ab1703d58b4ab61e3b6e7167a3ac127de686c5104',
    timestamp: new Date('May 3, 2023'),
    wallet: Wallets.TEAM,
    currency: Currency.USDC,
    amount: 10000,
    message:
      'Team salaries for 4 developers, 10 artists, 1 product manager, 1 social media manager and 3 collab managers',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x68c924ff8ced9e2857e4837ab1703d58b4ab61e3b6e7167a3ac127de686c5104',
    timestamp: new Date('May 24, 2023'),
    wallet: Wallets.HOWDY,
    currency: Currency.ETH,
    amount: 4,
    message: 'Onboard new people and pay for business expenses',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
  {
    hash: '0x5fca552837e479e3da4449a454c2333add03a7772441a3d5f36da2a114eaf254',
    timestamp: new Date('June 4, 2023'),
    wallet: Wallets.PRODUCT,
    currency: Currency.USDC,
    amount: 12000,
    message: 'Start development of the Innovart Metaverse',
    signatory: [
      '0x53f5967Ad0E7419cEaB379176480656823144AaF',
      '0x0a4aC5853Dc9EFF78F10C3C88f40DC9b9386F97c',
      '0x7b096044E19c137857c84c68A28b224e0F7CE19E',
    ],
  },
]

const ProofOfFunds = () => {
  const { data: pofData, loading } = useFetchWithdrawnFundsQuery()

  console.log('pofData', pofData)

  return (
    <div className="flex flex-col h-full gap-6 pr-8">
      <h1 className="text-4xl font-black">Proof-of-Funds</h1>
      <div className="flex flex-col w-full gap-4 lg:flex-row">
        {/* Remaining Funds */}
        <div className="flex flex-col w-full gap-4 shadow-md rounded-2xl p-7 bg-gradient-to-b from-lil-green to-lil-forest ">
          <span className="text-2xl font-bold text-white">Remaining Funds</span>
          <div className="flex gap-4 mx-auto">
            <POFCard symbol={<USDCSVG />} title={'USDC'} value={200000} />
            <POFCard symbol={<EthereumSVG />} title={'ETH'} value={88.23} />
            <POFCard
              symbol={<USDollarSVG />}
              title={'Total $'}
              value={350000}
            />
          </div>
        </div>

        {/* Withdrawn Funds */}
        <div className="flex flex-col w-full gap-4 bg-white shadow-md rounded-2xl p-7 bg-gradient-to-b from-lil-green to-lil-forest">
          <span className="text-2xl font-bold text-white">Withdrawn Funds</span>
          <div className="flex gap-4 mx-auto">
            <POFCard symbol={<USDCSVG />} title={'USDC'} value={36000} />
            <POFCard symbol={<EthereumSVG />} title={'ETH'} value={10} />
            <POFCard symbol={<USDollarSVG />} title={'Total $'} value={53000} />
          </div>
        </div>
      </div>

      <div className="w-full p-6 bg-white shadow-md rounded-2xl">
        <div className="mx-auto">
          <span className="text-2xl font-bold ">Withdrawal Transactions</span>
          <br />
          <span className="italic text-md">
            All data are on-chain via the Proof-of-Funds smart contract
          </span>
          <div className="min-w-full my-4 overflow-x-auto border shadow-sm rounded-xl dark:border-gray-700">
            <table className="min-w-full bg-white rounded whitespace-nowrap">
              <thead className="border-b bg-gray-50">
                <tr className="">
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Tx Hash
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Date
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Wallet
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Currency
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Amount
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Message
                  </th>
                  <th className="px-3 py-3 text-xs font-normal text-left text-gray-500 uppercase align-middle">
                    Signatory
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm bg-white divide-y divide-gray-200">
                {transactions.map(
                  (
                    {
                      hash,
                      timestamp,
                      wallet,
                      currency,
                      amount,
                      message,
                      signatory,
                    },
                    key,
                  ) => {
                    let walletColor = ''

                    switch (wallet) {
                      case Wallets.PRODUCT:
                        walletColor = 'bg-lil-yellow'
                        break
                      case Wallets.TEAM:
                        walletColor = 'bg-lil-red'
                        break
                      case Wallets.HOWDY:
                        walletColor = 'bg-lil-pink'
                        break
                      case Wallets.COMMUNITY:
                      default:
                        walletColor = 'bg-lil-blue'
                        break
                    }

                    return (
                      <tr key={key}>
                        <td className="px-3 py-4 overflow-hidden text-gray-600">
                          <Link
                            href={`https://etherscan.io/tx/${hash}`}
                            className="text-blue-300"
                          >
                            {shortenAddress(hash)}
                          </Link>
                        </td>
                        <td className="px-3 py-4 text-gray-500 ">
                          {timestamp.toDateString()}
                        </td>
                        <td className="px-3 py-4 text-gray-500 ">
                          <span
                            className={`px-4 py-1 text-sm rounded-full text-white ${walletColor}`}
                          >
                            {wallet}
                          </span>
                        </td>
                        <td className="px-3 py-4">
                          {currency === Currency.ETH ? (
                            <EthereumSVG width={25} height={25} />
                          ) : (
                            <USDCSVG width={25} height={25} />
                          )}
                        </td>
                        <td className="px-3 py-4">{amount.toLocaleString()}</td>
                        <td className="px-3 py-4 text-gray-500 ">{message}</td>
                        <td className="px-3 py-2 text-gray-500 ">
                          {signatory.map((sig, sigKey) => {
                            return (
                              <div key={sigKey} className="flex flex-col gap-4">
                                <Link
                                  href={`https://etherscan.io/address/${sig}`}
                                  className="text-blue-300"
                                >
                                  {shortenAddress(sig)}
                                </Link>
                              </div>
                            )
                          })}
                        </td>
                      </tr>
                    )
                  },
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProofOfFunds
