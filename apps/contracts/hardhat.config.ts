import { HardhatUserConfig } from 'hardhat/config'
import '@nomicfoundation/hardhat-toolbox'
import '@openzeppelin/hardhat-upgrades'
import '@nomiclabs/hardhat-etherscan'
require('dotenv').config()

const config: HardhatUserConfig & any = {
  defaultNetwork: 'hardhat',
  solidity: {
    version: '0.8.17',
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {
      forking: {
        url: 'https://rpc.ankr.com/eth',
        blockNumber: 16878887,
      },
      accounts: [
        {
          privateKey: process.env.PRIVATE_KEY_TESTNET,
          balance: '100000000000000000000',
        },
      ],
    },
    goerli: {
      url: 'https://eth-goerli.g.alchemy.com/v2/k6bJ6wwSVRWywh5P30Bx7yJS9eXnuMS5',
      accounts: [process.env.PRIVATE_KEY_TESTNET ?? ''],
    },
    sepolia: {
      url: 'https://eth-sepolia.g.alchemy.com/v2/s-hdjLqITCIC-0yx948QMzzi7v-43Sss',
      accounts: [process.env.PRIVATE_KEY_TESTNET ?? ''],
    },
    mumbai: {
      url: 'https://polygon-mumbai.infura.io/v3/7367c86527024f0daa1d03b7b64faa7d',
      accounts: [process.env.PRIVATE_KEY_TESTNET ?? ''],
    },
    bscTestnet: {
      url: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
      accounts: [process.env.PRIVATE_KEY_TESTNET ?? ''],
    },
    mainnet: {
      url: 'https://eth-mainnet.g.alchemy.com/v2/HBtmZjQRKwgAP_neUv3yO5aIJvYN4OTC',
      accounts: [process.env.PRIVATE_KEY_MAINNET ?? ''],
    },
  },

  etherscan: {
    apiKey: {
      polygonMumbai: process.env.API_KEY_POLYGON ?? '',
      goerli: process.env.API_KEY_MAINNET ?? '',
      sepolia: process.env.API_KEY_MAINNET ?? '',
      bscTestnet: process.env.API_KEY_BSC ?? '',
      mainnet: process.env.API_KEY_MAINNET ?? '',
    },
  },
}

export default config
