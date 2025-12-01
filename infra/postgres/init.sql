-- ==============================================
-- Maple - PostgreSQL Initial Setup
-- ==============================================

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Grant privileges (if needed for specific users)
-- GRANT ALL PRIVILEGES ON DATABASE maple TO maple;

-- Create read-only user for analytics (optional)
-- CREATE USER maple_readonly WITH PASSWORD 'readonly_password';
-- GRANT CONNECT ON DATABASE maple TO maple_readonly;
-- GRANT USAGE ON SCHEMA public TO maple_readonly;
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO maple_readonly;
-- ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO maple_readonly;

-- Log successful initialization
DO $$
BEGIN
    RAISE NOTICE 'Maple database initialized successfully!';
END $$;
