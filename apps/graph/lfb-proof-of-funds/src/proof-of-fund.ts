import {
  fundsDeposited as fundsDepositedEvent,
  fundsRequested as fundsRequestedEvent,
  fundsWithdrawn as fundsWithdrawnEvent,
  fundRequestSigned as fundRequestSignedEvent,
  fundRequestCancelled as fundRequestCancelledEvent,
  signerRequested as signerRequestedEvent,
  signerAdded as signerAddedEvent,
  signerRequestSigned as signerRequestSignedEvent,
  signerRequestCancelled as signerRequestCancelledEvent,
} from '../generated/ProofOfFund/ProofOfFund'
import {
  fundsDeposited,
  fundsRequested,
  fundsWithdrawn,
  fundRequestSigned,
  fundRequestCancelled,
  signerRequested,
  signerAdded,
  signerRequestSigned,
  signerRequestCancelled,
} from '../generated/schema'

// export function handleOwnershipTransferred(
//   event: OwnershipTransferredEvent
// ): void {
//   let entity = new OwnershipTransferred(
//     event.transaction.hash.concatI32(event.logIndex.toI32())
//   )
//   entity.previousOwner = event.params.previousOwner
//   entity.newOwner = event.params.newOwner

//   entity.blockNumber = event.block.number
//   entity.blockTimestamp = event.block.timestamp
//   entity.transactionHash = event.transaction.hash

//   entity.save()
// }

export function handleFundsDeposited(event: fundsDepositedEvent): void {
  let entity = new fundsDeposited(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.depositor = event.params.depositor
  entity.token = event.params.token
  entity.amount = event.params.amount
  entity.reason = event.params.reason

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFundsRequested(event: fundsRequestedEvent): void {
  let entity = new fundsRequested(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.requestor = event.params.requestor
  entity.name = event.params.name
  entity.receiver = event.params.receiver
  entity.reason = event.params.reason
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFundsWithdrawn(event: fundsWithdrawnEvent): void {
  let entity = new fundsWithdrawn(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.receiver = event.params.receiver
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFundRequestSigned(event: fundRequestSignedEvent): void {
  let entity = new fundRequestSigned(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.signer = event.params.signer
  entity.isApproved = event.params.isApproved

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFundRequestCancelled(event: fundRequestCancelledEvent): void {
  let entity = new fundRequestCancelled(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.transactionID = event.params.transactionID

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSignerRequested(event: signerRequestedEvent): void {
  let entity = new signerRequested(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.transactionID = event.params.transactionID
  entity.signer = event.params.signer
  entity.name = event.params.name
  entity.kyc = event.params.kyc

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSignerAdded(event: signerAddedEvent): void {
  let entity = new signerAdded(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.signer = event.params.signer
  entity.name = event.params.name
  entity.kyc = event.params.kyc

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSignerRequestSigned(event: signerRequestSignedEvent): void {
  let entity = new signerRequestSigned(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.signer = event.params.signer
  entity.isApproved = event.params.isApproved

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSignerRequestCancelled(event: signerRequestCancelledEvent): void {
  let entity = new signerRequestCancelled(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.transactionID = event.params.transactionID

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}