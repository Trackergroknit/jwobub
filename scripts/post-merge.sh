#!/bin/bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
set -e
pnpm install --frozen-lockfile
pnpm --filter db push
