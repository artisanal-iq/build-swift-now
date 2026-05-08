#!/usr/bin/env bash
# setup-database.sh
#
# Apply Supabase migrations and seed data.
#
# Usage:
#   # With Supabase CLI (recommended for local dev)
#   supabase migration up
#   supabase db reset
#
#   # Direct SQL (for CI or production)
#   DATABASE_URL="postgresql://..." ./scripts/setup-database.sh
#
#   # Dry run (show SQL without executing)
#   ./scripts/setup-database.sh --dry-run

set -euo pipefail

MIGRATIONS_DIR="$(dirname "$0")/../supabase/migrations"
SEED_FILE="$(dirname "$0")/../supabase/seed.sql"

info()  { echo -e "  \033[1;34m→\033[0m $*"; }
ok()    { echo -e "  \033[1;32m✓\033[0m $*"; }
err()   { echo -e "  \033[1;31m✗\033[0m $*" >&2; }

# ── Parse args ─────────────────────────────────────────────────────
DRY_RUN=false
if [ "${1:-}" = "--dry-run" ]; then
  DRY_RUN=true
  info "Dry-run mode — no SQL will be executed"
fi

# ── Check prerequisites ────────────────────────────────────────────
if [ -z "${DATABASE_URL:-}" ] && [ "$DRY_RUN" = false ]; then
  err "DATABASE_URL not set."
  echo ""
  echo "  Usage: DATABASE_URL=\"postgresql://...\" $0"
  echo ""
  echo "  Or use the Supabase CLI:"
  echo "    supabase migration up"
  echo ""
  exit 1
fi

# ── Run migrations ─────────────────────────────────────────────────
echo ""
echo "=== Applying database migrations ==="
echo ""

for migration in "$MIGRATIONS_DIR"/*.sql; do
  name="$(basename "$migration")"

  if [ "$DRY_RUN" = true ]; then
    info "[dry-run] Would apply: $name"
    if [ -t 0 ]; then
      echo ""
      echo "--- $name ---"
      cat "$migration"
      echo ""
      echo "--- end ---"
      echo ""
    fi
  else
    info "Applying: $name"
    if psql "$DATABASE_URL" -f "$migration" -q 2>&1; then
      ok "Applied: $name"
    else
      err "Failed: $name"
      exit 1
    fi
  fi
done

# ── Seed data ──────────────────────────────────────────────────────
if [ -f "$SEED_FILE" ]; then
  echo ""
  echo "=== Seeding demo data ==="
  echo ""

  if [ "$DRY_RUN" = true ]; then
    info "[dry-run] Would seed: seed.sql"
    if [ -t 0 ]; then
      echo ""
      cat "$SEED_FILE"
      echo ""
    fi
  else
    info "Seeding: seed.sql"
    if psql "$DATABASE_URL" -f "$SEED_FILE" -q 2>&1; then
      ok "Seed data inserted"
    else
      warn "Seed failed (data may already exist)"
    fi
  fi
fi

# ── Done ───────────────────────────────────────────────────────────
echo ""
if [ "$DRY_RUN" = true ]; then
  info "Dry-run complete. To apply: DATABASE_URL=\"...\" $0"
else
  ok "Database setup complete"
fi
