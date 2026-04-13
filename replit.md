# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Current App

- **SentinelGuard India — Bharat Security Ops** (`artifacts/cyber-complaint-assistant`) is a React/Vite web app at `/`.
- It provides a dark, mobile-first intake flow for Indian cyber-fraud victims, generates a formal complaint draft, shows extracted incident details, evidence checklist, filing steps, urgent actions, and government helpline resources.
- The app includes a browser-only location help modal that can copy the user's current map link and open nearby cyber crime police station, police station, and bank branch searches.
- Complaint drafting is stateless: user incident text is sent to `POST /api/complaints/draft`; no complaint records are stored.
- AI drafting uses Replit-provisioned OpenAI-compatible integration environment variables through the shared API server.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
