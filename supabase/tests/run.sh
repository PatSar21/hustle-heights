#!/bin/sh
# Tests the migration on a throwaway local Postgres 16 database.
# Usage: PGHOST=... PGPORT=... PGUSER=postgres supabase/tests/run.sh
set -e
cd "$(dirname "$0")"
DB=hh_test_$$
createdb "$DB"
trap 'dropdb "$DB"' EXIT
psql -q -v ON_ERROR_STOP=1 -d "$DB" -f auth_stub.sql
for m in ../migrations/*.sql; do psql -q -v ON_ERROR_STOP=1 -d "$DB" -f "$m"; done
psql -q -v ON_ERROR_STOP=1 -d "$DB" -f server.test.sql 2>&1 | grep -E "FAILED|ERROR|PASSED|ok:" 
