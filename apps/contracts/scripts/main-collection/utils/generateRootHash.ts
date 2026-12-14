import { keccak256 } from 'ethers/lib/utils'
import MerkleTree from 'merkletreejs'
// import { whitelist } from './lfbData'

//const leafNode = whitelist.map(addr => keccak256(addr))

export function generateMerkleTree(leafNode: any) {
  const merkleTree = new MerkleTree(leafNode, keccak256, { sortPairs: true })
  return merkleTree
}

export async function generateRootHash(leafNode: any) {
  const rootHash = generateMerkleTree(leafNode).getRoot()
  console.info('Merkle root: 0x' + rootHash.toString('hex'))
  return '0x' + rootHash.toString('hex')
}

export function generateHexProof(list: any, leafNode: any, address: string) {
  let index = list.indexOf(address)
  return generateMerkleTree(leafNode).getHexProof(leafNode[index])
}
