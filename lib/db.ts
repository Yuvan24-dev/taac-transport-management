// import mongoose from "mongoose";
// const MONGODB_URI = process.env.MONGODB_URI;
// if (!MONGODB_URI) throw new Error("Please define MONGODB_URI in .env.local");
// type Cached = {
//   conn: typeof mongoose | null;
//   promise: Promise<typeof mongoose> | null;
// };
// const globalWithMongoose = globalThis as typeof globalThis & {
//   mongooseCache?: Cached;
// };
// const cache =
//   globalWithMongoose.mongooseCache ??
//   (globalWithMongoose.mongooseCache = { conn: null, promise: null });
// export async function connectDB() {
//   if (cache.conn) return cache.conn;
//   if (!cache.promise)
//     cache.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
//   try {
//     cache.conn = await cache.promise;
//   } catch (error) {
//     cache.promise = null;
//     throw error;
//   }
//   return cache.conn;
// }


/**
 * Database connection placeholder.
 *
 * MongoDB is not configured for the current prototype.
 * This keeps existing imports of connectDB() working without
 * requiring a MongoDB URI or an active database connection.
 */

export async function connectDB(): Promise<void> {
  // Intentionally left empty while the prototype uses demo data.
  return;
}
