
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

// 1. Data (kept in memory, so it resets on restart)
let employees = [
    { id: '1', name: 'Aisha Khan', department: 'HR', salary: 45000 },
    { id: '2', name: 'Rahul Verma', department: 'IT', salary: 60000 }
];

// 2. GraphQL Schema
const typeDefs = `#graphql
    type Employee {
        id: ID!
        name: String!
        department: String!
        salary: Int!
    }

    type Query {
        employees: [Employee!]!
        employee(id: ID!): Employee
    }

    type Mutation {
        addEmployee(name: String!, department: String!, salary: Int!): Employee!
        updateEmployee(id: ID!, name: String, department: String, salary: Int): Employee!
        deleteEmployee(id: ID!): Boolean!
    }
`;

// 3. Find employee index
function findIndex(id) {
    return employees.findIndex(emp => emp.id === id);
}

// 4. Resolvers
const resolvers = {
    Query: {
        employees: () => employees,
        employee: (_, { id }) => employees.find(emp => emp.id === id)
    },

    Mutation: {
        addEmployee: (_, { name, department, salary }) => {
            const newEmployee = {
                id: String(Date.now()),
                name,
                department,
                salary
            };
            employees.push(newEmployee);
            return newEmployee;
        },

        updateEmployee: (_, { id, name, department, salary }) => {
            const index = findIndex(id);

            if (index === -1) {
                throw new GraphQLError('Employee not found');
            }

            employees[index] = {
                ...employees[index],
                ...(name !== undefined && { name }),
                ...(department !== undefined && { department }),
                ...(salary !== undefined && { salary })
            };

            return employees[index];
        },

        deleteEmployee: (_, { id }) => {
            const index = findIndex(id);

            if (index === -1) {
                throw new GraphQLError('Employee not found');
            }

            employees.splice(index, 1);
            return true;
        }
    }
};

// 5. Start Apollo Server
const server = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
});

console.log(`Server ready at ${url}`);
