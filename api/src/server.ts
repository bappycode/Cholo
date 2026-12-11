import app from './app.ts';
import { connectToMongoDB } from './config/db.ts';
import { createDashboardIndexes } from './modules/dashboard/dashboard.indexes.ts';

app.listen(5000, async () => {
    await connectToMongoDB();
    await createDashboardIndexes().catch((error) => console.error('Could not create dashboard indexes', error));
});
