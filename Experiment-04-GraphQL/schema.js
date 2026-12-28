/**
 * Experiment 4: GraphQL Schema, Sample Data, and Resolvers
 *
 * Defines:
 * - Student type and StudentInput input type
 * - Query operations: students, student, studentsByCourse
 * - Mutation operations: addStudent, updateStudentAge, deleteStudent
 */

const { buildSchema } = require("graphql");

// 1. Define the GraphQL Schema using SDL (Schema Definition Language)
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  input StudentInput {
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
    studentsByCourse(course: String!): [Student!]!
  }

  type Mutation {
    addStudent(input: StudentInput!): Student!
    updateStudentAge(id: ID!, age: Int!): Student
    deleteStudent(id: ID!): Boolean!
  }
`);

// 2. Sample in-memory dataset (resets when the server restarts)
const initialStudents = [
  { id: "1", name: "Aarav Sharma", age: 20, course: "B.Tech CSE" },
  { id: "2", name: "Priya Verma", age: 21, course: "B.Tech IT" },
  { id: "3", name: "Rohan Mehta", age: 22, course: "B.Tech CSE" },
  { id: "4", name: "Sneha Nair", age: 19, course: "BCA" },
];

let nextId = 5;
let studentsData = initialStudents.map((s) => ({ ...s }));

// Reset helper so automated tests can run with isolated predictable state
function resetStudentsData() {
  nextId = 5;
  studentsData = initialStudents.map((s) => ({ ...s }));
}

// 3. Resolver functions matching each Query and Mutation field
const rootValue = {
  // Queries
  hello: () => "Hello from the Node.js + Express GraphQL API!",

  students: () => studentsData,

  student: ({ id }) => {
    return studentsData.find((student) => student.id === String(id)) || null;
  },

  studentsByCourse: ({ course }) => {
    const normalized = course.trim().toLowerCase();
    return studentsData.filter(
      (student) => student.course.toLowerCase() === normalized
    );
  },

  // Mutations
  addStudent: ({ input }) => {
    const name = input.name.trim();
    const course = input.course.trim();

    if (!name || !course) {
      throw new Error("Name and course must not be empty.");
    }
    if (input.age < 1 || input.age > 120) {
      throw new Error("Age must be between 1 and 120.");
    }

    const newStudent = {
      id: String(nextId++),
      name,
      age: input.age,
      course,
    };

    studentsData.push(newStudent);
    return newStudent;
  },

  updateStudentAge: ({ id, age }) => {
    if (age < 1 || age > 120) {
      throw new Error("Age must be between 1 and 120.");
    }

    const student = studentsData.find((s) => s.id === String(id));
    if (!student) {
      throw new Error(`Student with id "${id}" not found.`);
    }

    student.age = age;
    return student;
  },

  deleteStudent: ({ id }) => {
    const index = studentsData.findIndex((s) => s.id === String(id));
    if (index === -1) {
      return false;
    }

    studentsData.splice(index, 1);
    return true;
  },
};

module.exports = { schema, rootValue, resetStudentsData };
