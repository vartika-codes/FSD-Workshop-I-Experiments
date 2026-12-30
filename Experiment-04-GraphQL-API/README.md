# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using `graphql` and `express-graphql` with Express integration.

## Steps to Run
```bash
npm install
node server.js
```
Open `http://localhost:4000/graphql` in your browser and run:
```graphql
query {
  students { id name age branch }
}
```
or
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
Successfully created a GraphQL endpoint at `/graphql` with GraphiQL enabled, returning only the requested student fields.
