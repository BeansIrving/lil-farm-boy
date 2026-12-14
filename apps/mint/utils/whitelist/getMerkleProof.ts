import { MerkleTree } from 'merkletreejs'
import { addresses, Phases } from 'utils/whitelist/lilFarmBoy'

const keccak256 = require('keccak256')

const getMerkleProof = (address: string, phase: Phases) => {
  if (phase === Phases.PUBLIC) {
    return []
  }

  let finalAddresses: string[] = []
  switch (phase) {
    case Phases.TEAM:
      finalAddresses = addresses[Phases.TEAM]
      break
    case Phases.OG_FARMER:
      finalAddresses = addresses[Phases.OG_FARMER]
      break
    case Phases.OG_LIL_PASS:
      finalAddresses = addresses[Phases.OG_LIL_PASS]
      break
    case Phases.WHITELIST:
    default:
      finalAddresses = addresses[Phases.WHITELIST]
      break
  }

  const leafNode = finalAddresses.map((addr: string) => keccak256(addr))
  const merkleTree = new MerkleTree(leafNode, keccak256, { sortPairs: true })

  const indexCaps = finalAddresses.indexOf(address)
  const indexSmall = finalAddresses.indexOf(address.toLowerCase())

  let merkleProof = []

  if (indexCaps >= 0) {
    merkleProof = merkleTree.getHexProof(leafNode[indexCaps])
  } else if (indexSmall >= 0) {
    merkleProof = merkleTree.getHexProof(leafNode[indexSmall])
  } else {
    throw new Error("You're not in the list")
  }

  return merkleProof
}

export default getMerkleProof
