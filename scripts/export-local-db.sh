#!/bin/bash

# Export vocabulary từ PostgreSQL local → Supabase
# Usage: bash scripts/export-local-db.sh

echo "🇯🇵 Japanese Learning App - Database Migration"
echo "================================================"
echo ""

# Configuration
LOCAL_DB="tieng_nhat"
LOCAL_USER="postgres"
LOCAL_HOST="localhost"

# Check if psql exists
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL client not found. Install it first:"
    echo "  brew install postgresql"
    exit 1
fi

# Export local database
echo "📤 Exporting vocabulary từ local PostgreSQL..."
echo ""

psql -h $LOCAL_HOST -U $LOCAL_USER -d $LOCAL_DB -c \
    "COPY (SELECT japanese, vietnamese, english, level, source FROM vocabulary ORDER BY level, id)
     TO STDOUT WITH CSV HEADER" > /tmp/vocabulary_export.csv

if [ $? -eq 0 ]; then
    echo "✅ Export thành công!"
    echo "📊 File: /tmp/vocabulary_export.csv"
    echo ""
    echo "📈 Statistics:"
    wc -l /tmp/vocabulary_export.csv
    echo ""
else
    echo "❌ Export failed"
    exit 1
fi

# Show import instruction
echo "🔗 Next steps:"
echo ""
echo "1️⃣  Go to Supabase Dashboard"
echo "2️⃣  Table Editor → vocabulary table"
echo "3️⃣  Click 'Import data' → Choose CSV"
echo "4️⃣  Select: /tmp/vocabulary_export.csv"
echo "5️⃣  Click Import"
echo ""
echo "Or use SQL Editor and paste this:"
echo ""
echo "   COPY vocabulary (japanese, vietnamese, english, level, source)"
echo "   FROM '/tmp/vocabulary_export.csv' WITH (FORMAT csv, HEADER true);"
echo ""

# Copy to clipboard (macOS)
if [ "$(uname)" == "Darwin" ]; then
    cat /tmp/vocabulary_export.csv | head -20 | pbcopy
    echo "✅ First 20 rows copied to clipboard!"
fi
