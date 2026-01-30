import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

// Initialize Sequelize
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: (msg) => console.log(`[Sequelize] ${msg}`), // logs SQL queries
    }
);

// Function to test DB connection
export const testDBConnection = async () => {
    try {
        await sequelize.authenticate(); // attempts connection
        console.log('[DB] Connection has been established successfully.');
    } catch (error) {
        console.error('[DB] Unable to connect to the database:', error);
        throw error;
    }
};

export default sequelize;
