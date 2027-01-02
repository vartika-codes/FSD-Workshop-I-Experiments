# Experiment 07: MongoDB Database and Collection Setup

## Aim
Install MongoDB locally or use MongoDB Atlas and create a database named `studentDB` with a collection named `students`.

## Prerequisites
Choose either option:
1. **Local MongoDB:** Install MongoDB Community Server and `mongosh`, then start the `mongod` service (default URI: `mongodb://127.0.0.1:27017`).
2. **MongoDB Atlas:** Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), add a database user, allow your IP address, and copy the connection string.

## Interactive `mongosh` Commands
```javascript
use studentDB
db.createCollection("students")
show dbs
show collections
```

## Steps to Run the Scripts

### Option 1: Using `mongosh`
```bash
mongosh --file setup.js
```
For MongoDB Atlas:
```bash
mongosh "<YOUR_ATLAS_CONNECTION_STRING>" --file setup.js
```

### Option 2: Using Node.js
```bash
npm install
cp .env.example .env   # Optional: update MONGO_URI if using Atlas
npm start
```

## Result
Successfully connected to MongoDB and created the `studentDB` database with the `students` collection.
