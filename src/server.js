import 'dotenv/config';
import app from './app.js';
import sequelize, { testDBConnection } from './config/db.js';

const PORT = process.env.PORT || 5000;

(async () => {
    try {
        console.log('[Server] Starting application...');
        await testDBConnection();
        await sequelize.sync({ alter: true });
        console.log('[DB] All models were synchronized successfully.');
        app.listen(PORT, () => {
            console.log(`[Server] Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('[Server] Failed to start application:', error);
        process.exit(1);
    }
})();
