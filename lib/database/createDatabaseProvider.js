const MongoDBProvider = require('./MongoDBProvider');
const SupabaseProvider = require('./SupabaseProvider');

function createDatabaseProvider() {
  const dbType = process.env.DB_TYPE;

  if (dbType === 'mongodb') {
    return new MongoDBProvider();
  }

  if (dbType === 'supabase') {
    return new SupabaseProvider();
  }

  throw new Error(`Unsupported DB_TYPE: ${dbType}`);
}

module.exports = createDatabaseProvider;