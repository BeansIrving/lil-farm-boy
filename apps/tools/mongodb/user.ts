import {
  MongoClient,
  Db,
  Collection,
  ObjectId,
  MongoClientOptions,
  InsertOneResult,
} from 'mongodb'

let client: MongoClient
let db: Db

// Connect to the MongoDB instance
export const connect = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017'
  const options: MongoClientOptions = {}
  client = await MongoClient.connect(uri, options)
  db = client.db(process.env.MONGODB_DB_NAME || 'Cotlin')
}

// Disconnect from the MongoDB instance
export const disconnect = async (): Promise<void> => {
  await client.close()
}

// Get a reference to the users collection
export const getUsersCollection = (): Collection => {
  return db.collection('Users')
}

// Get a user by wallet address
export const getUserByWalletAddress = async (
  walletAddress: string,
): Promise<any> => {
  const collection = getUsersCollection()
  const user = await collection.findOne({ walletAddress })
  return user
}

// Add a new user
export const addUser = async (user: any): Promise<any> => {
  const collection = getUsersCollection()
  const result: InsertOneResult<any> = await collection.insertOne(user)
  return result
}

// Update an existing user
export const updateUser = async (user: any): Promise<any> => {
  const collection = getUsersCollection()
  const { _id, ...updatedUser } = user
  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(_id) },
    { $set: updatedUser },
    { returnDocument: 'after' },
  )
  return result.value
}

// Delete a user by wallet address
export const deleteUser = async (walletAddress: string): Promise<boolean> => {
  const collection = getUsersCollection()
  const result = await collection.deleteOne({ walletAddress })
  return result.deletedCount === 1
}
