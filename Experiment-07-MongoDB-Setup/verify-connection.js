import "dotenv/config";
import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

async function setupDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB successfully.");

    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection '${COLLECTION_NAME}' in database '${DB_NAME}'.`);
    } else {
      console.log(`Collection '${COLLECTION_NAME}' already exists in database '${DB_NAME}'.`);
    }

    const adminDb = client.db().admin();
    const { databases } = await adminDb.listDatabases();
    console.log("\nDatabases:", databases.map((d) => d.name));

    const collections = await db.listCollections().toArray();
    console.log(`Collections in '${DB_NAME}':`, collections.map((c) => c.name));
  } catch (error) {
    console.error("MongoDB setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

setupDatabase();
