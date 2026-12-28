# Experiment 4: GraphQL API (Node.js + Express)

## Aim
To build and test a basic GraphQL API using Node.js, Express.js, `graphql`, and `graphql-http` with a custom schema, sample data, `Query` operations, and `Mutation` operations.

## Theory
**GraphQL** is a query language for APIs and a runtime for fulfilling those queries with existing data. Unlike REST (multiple endpoints with fixed payloads), GraphQL exposes a **single endpoint** (`/graphql`) where clients request exactly the fields they need:
- **Schema (SDL)**: Defines object types (`Student`), input types (`StudentInput`), read operations (`Query`), and write operations (`Mutation`).
- **Resolvers**: Functions that fetch or modify data for each schema field.
- **`graphql-http`**: Modern, officially maintained Express middleware replacing the deprecated `express-graphql` package.

## Procedure
1. Open a terminal inside `Experiment-04-GraphQL/`.
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
3. Test using the built-in offline browser tester at `http://localhost:4000/` or send `POST` requests to `http://localhost:4000/graphql`.

## Code
- [schema.js](./schema.js) — GraphQL SDL schema, in-memory sample dataset (4 students), and Query/Mutation resolvers.
- [server.js](./server.js) — Express server mounting `graphql-http` at `/graphql` and serving a built-in HTML tester at `/`.

### Sample Queries
```graphql
query {
  students {
    id
    name
    age
    course
  }
}
```
```graphql
query {
  student(id: "1") {
    id
    name
    age
    course
  }
}
```
```graphql
query {
  studentsByCourse(course: "B.Tech CSE") {
    id
    name
    age
  }
}
```

### Sample Mutations
```graphql
mutation {
  addStudent(input: { name: "Karan Joshi", age: 21, course: "B.Tech CSE" }) {
    id
    name
    age
    course
  }
}
```
```graphql
mutation {
  updateStudentAge(id: "1", age: 23) {
    id
    name
    age
    course
  }
}
```
```graphql
mutation {
  deleteStudent(id: "4")
}
```

### Test with `curl`
- **Bash / macOS / Linux:**
  ```bash
  curl -X POST http://localhost:4000/graphql \
    -H "Content-Type: application/json" \
    -d '{"query":"{ students { id name age course } }"}'
  ```
- **Windows PowerShell (`curl.exe`):**
  ```powershell
  curl.exe -X POST http://localhost:4000/graphql -H "Content-Type: application/json" -d "{\"query\":\"{ students { id name age course } }\"}"
  ```

## Output (Verified on Node.js v24.13.1)
```text
GET /                            -> 200 text/html; charset=utf-8 (GraphQL API Tester page)
Query students                   -> 200 | count: 4
Mutation addStudent              -> 200 | { id: '5', name: 'Karan Joshi', age: 21, course: 'B.Tech CSE' }
Mutation updateStudentAge        -> 200 | { id: '1', age: 23 }
Mutation deleteStudent           -> 200 | true
Query studentsByCourse(CSE)      -> 200 | count: 3
```

## Result
The GraphQL API ran successfully on Express using `graphql-http`, and all `Query` and `Mutation` operations behaved as expected against the in-memory sample dataset (which resets on server restart).

## Testing & Postman
- Run automated tests: `npm test` (covers queries, mutations, GraphQL variables, and validation errors).
- Import [postman-collection.json](./postman-collection.json) into Postman or Thunder Client for pre-built requests (including parameterized variables and negative error cases).
- The offline browser tester at `http://localhost:4000/` also supports an optional **Variables (JSON)** input field.
