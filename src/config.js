const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
//   log: ['query'], // Optional: helps with debugging
});

module.exports = prisma;