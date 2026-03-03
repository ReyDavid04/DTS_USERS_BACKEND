import { config as loadEnv } from 'dotenv';
import { connect, model } from 'mongoose';
import path from 'path';
import { mongooseConfig } from '../src/configuration/mongooseConfiguration';
import { BusinessUnit, BusinessUnitSchema } from '../src/apps/users/Infrastructure/lib/storage/mongoose/schemas/bussines-unit/bu.schema';
import { Tool, ToolSchema } from '../src/apps/users/Infrastructure/lib/storage/mongoose/schemas/tools/tools.schema';

// Backfill script: popula urlBase en business_units y recompone link en tools
async function run() {
    const envPath = process.env.ENV_PATH || path.join(__dirname, '..', 'env', 'development.env');
    loadEnv({ path: envPath });

    const { DB_URI } = mongooseConfig();
    if (!DB_URI) throw new Error('DB_URI not resolved from environment');

    await connect(DB_URI);

    const BusinessUnitModel = model(BusinessUnit.name, BusinessUnitSchema);
    const ToolModel = model(Tool.name, ToolSchema);

    const businessUnits = await BusinessUnitModel.find();
    const buUrlMap = new Map<string, string>();
    let buUpdates = 0;

    for (const bu of businessUnits) {
        const target = (bu.name || '').toLowerCase();
        if (!target) continue;

        buUrlMap.set(bu._id.toString(), target);

        if (bu.urlBase !== target) {
            bu.urlBase = target;
            await bu.save();
            buUpdates += 1;
        }
    }

    const tools = await ToolModel.find();
    let toolUpdates = 0;

    for (const tool of tools) {
        const buId = tool.businessUnitId?.toString();
        const base = buId ? buUrlMap.get(buId) : undefined;
        if (!base || !tool.link) continue;

        const normalizedLink = tool.link.replace(/^\/+/, '');
        const composedLink = `${base}/${normalizedLink}`;

        if (!tool.link.startsWith(base)) {
            tool.link = composedLink;
            await tool.save();
            toolUpdates += 1;
        }
    }

    console.log(`Business units updated: ${buUpdates}`);
    console.log(`Tools updated: ${toolUpdates}`);
    process.exit(0);
}

run().catch((err) => {
    console.error('Backfill failed:', err);
    process.exit(1);
});
