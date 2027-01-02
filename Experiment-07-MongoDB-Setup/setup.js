// Experiment 07: MongoDB Database and Collection Setup
// Run with: mongosh --file setup.js
// Or with Atlas: mongosh "<YOUR_ATLAS_CONNECTION_STRING>" --file setup.js

const targetDbName = "studentDB";
const targetCollection = "students";

const studentDb = db.getSiblingDB(targetDbName);

const existingCollections = studentDb.getCollectionNames();
if (!existingCollections.includes(targetCollection)) {
  studentDb.createCollection(targetCollection);
  print(`Created collection '${targetCollection}' in database '${targetDbName}'.`);
} else {
  print(`Collection '${targetCollection}' already exists in database '${targetDbName}'.`);
}

print("\n--- Databases ---");
const dbList = studentDb.adminCommand({ listDatabases: 1 }).databases;
dbList.forEach((entry) => print(`- ${entry.name}`));

print(`\n--- Collections in '${targetDbName}' ---`);
studentDb.getCollectionNames().forEach((name) => print(`- ${name}`));

print(`\nDocument count in '${targetDbName}.${targetCollection}': ${studentDb.getCollection(targetCollection).countDocuments()}`);
