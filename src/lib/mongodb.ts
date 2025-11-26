/**
 * MongoDB connection utility for Next.js
 */
import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/anime-character-generator'

if (!MONGODB_URI) {
	throw new Error('Please define the MONGODB_URI environment variable inside .env.local')
}

interface MongooseCache {
	conn: typeof mongoose | null
	promise: Promise<typeof mongoose> | null
}

declare global {
	// eslint-disable-next-line no-var
	var mongooseCache: MongooseCache | undefined
}

let cached: MongooseCache = global.mongooseCache || { conn: null, promise: null }

if (!global.mongooseCache) {
	global.mongooseCache = cached
}

/**
 * Connect to MongoDB
 * Uses cached connection in development to prevent connection exhaustion
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
	if (cached.conn) {
		return cached.conn
	}

	if (!cached.promise) {
		const opts = {
			bufferCommands: false
		}

		cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
			console.log('✅ MongoDB connected successfully')
			return mongoose
		})
	}

	try {
		cached.conn = await cached.promise
	} catch (e) {
		cached.promise = null
		console.error('❌ MongoDB connection error:', e)
		throw e
	}

	return cached.conn
}

/**
 * Disconnect from MongoDB
 */
export async function disconnectFromDatabase(): Promise<void> {
	if (cached.conn) {
		await cached.conn.disconnect()
		cached.conn = null
		cached.promise = null
		console.log('✅ MongoDB disconnected')
	}
}

/**
 * Check if connected to MongoDB
 */
export function isConnected(): boolean {
	return cached.conn !== null && mongoose.connection.readyState === 1
}
