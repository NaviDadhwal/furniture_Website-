---
name: postman-collection-sync
description: >-
  Use this skill when the user asks to create, update, refresh, or sync the
  Postman collection for the Spiritual Home Solutions (furniture client) backend
  API. Triggers on phrases like "sync postman", "update the collection",
  "add endpoints to postman", "recreate the postman collection", or
  "push routes to postman". Reads all route and schema files from the backend,
  then creates or replaces the full categorized collection in the
  spiritualHomesSolution Postman workspace using the Postman MCP server.
---

# Postman Collection Sync — Spiritual Home Solutions

This skill automates the creation / full-refresh of the Postman collection for
the **Spiritual Home Solutions** Express/TypeScript backend.

---

## Context

| Item | Value |
|---|---|
| **Backend root** | `/home/hackunseen/Desktop/furniture client/backend` |
| **Base URL variable** | `http://localhost:5001` (stored as `{{baseUrl}}`) |
| **Postman workspace** | `spiritualHomesSolution` — ID `373d93c9-566e-4e95-8f90-68f92b09b204` |
| **Postman user ID** | `57600076` |
| **Default admin email** | `admin@spiritualhomesolutions.com` |
| **Default admin password** | `AdminSecurePassword123!` |

> The workspace ID and user ID above are stable. Do **not** ask the user for
> them; use them directly.

---

## Step 1 — Scan Source Files

Read the following files to capture the latest routes and request schemas.
If new module folders appear under `src/modules/`, read their route and schema
files too.

```
src/app.ts                          ← base path prefixes & health routes
src/modules/auth/auth.routes.ts
src/modules/auth/auth.schema.ts
src/modules/leads/lead.routes.ts
src/modules/leads/lead.schema.ts
src/modules/projects/project.routes.ts
src/modules/projects/project.schema.ts
src/modules/users/user.routes.ts
```

Also check `.env` for `PORT` to confirm the correct `baseUrl` value.

---

## Step 2 — Resolve Existing Collection (Update vs Create)

Call `getCollections` with `workspace = 373d93c9-566e-4e95-8f90-68f92b09b204`
to check if **"Spiritual Home Solutions API"** already exists.

- **If it exists** → use `putCollection` to fully replace it (pass the `uid`
  field from the listed collection as `collectionId`).
- **If it does not exist** → use `createCollection` with the same workspace ID.

---

## Step 3 — Build the Collection Payload

Follow this exact folder structure (emoji prefixes keep Postman sorted):

```
📦 Spiritual Home Solutions API
├── 🩺 Health
│   ├── Health Check          GET  /health
│   ├── Readiness Check       GET  /ready
│   ├── API Root Info         GET  /
│   └── API v1 Info           GET  /api/v1
├── 🔐 Auth   (rate-limited: 10 req/min)
│   ├── Login                 POST   /api/v1/auth/login
│   ├── Refresh Token         POST   /api/v1/auth/refresh
│   └── Logout                POST   /api/v1/auth/logout       🔒 Bearer
├── 👤 Users
│   └── Get My Profile        GET    /api/v1/users/me           🔒 Bearer
├── 📋 Leads — Public (Conversion Forms)
│   ├── Calculate Estimate    POST   /api/v1/leads/calculate
│   ├── Book Consultation     POST   /api/v1/leads/consultation
│   └── Book Studio Visit     POST   /api/v1/leads/studio-visit
├── 🛠️ Leads — Admin (Pipeline Management)
│   ├── Get All Leads         GET    /api/v1/leads              🔒 Bearer + admin
│   ├── Update Lead           PATCH  /api/v1/leads/{{leadId}}   🔒 Bearer + admin
│   ├── Delete Lead           DELETE /api/v1/leads/{{leadId}}   🔒 Bearer + admin
│   └── Export Leads CSV      GET    /api/v1/leads/export       🔒 Bearer + admin
├── 🏠 Projects — Public (Case Studies)
│   ├── Get All Projects      GET    /api/v1/projects
│   └── Get Project By ID     GET    /api/v1/projects/{{projectId}}
└── ⚙️ Projects — Admin (Case Studies Management)
    ├── Create Project        POST   /api/v1/projects            🔒 Bearer + admin
    ├── Update Project        PATCH  /api/v1/projects/{{projectId}} 🔒 Bearer + admin
    └── Delete Project        DELETE /api/v1/projects/{{projectId}} 🔒 Bearer + admin
```

### Collection Variables (always include these four)

| Key | Default Value | Description |
|---|---|---|
| `baseUrl` | `http://localhost:5001` | Change to prod URL when deploying |
| `accessToken` | `` (empty) | Auto-set by Login test script |
| `projectId` | `` (empty) | Auto-set after Get All Projects or Create Project |
| `leadId` | `` (empty) | Auto-set after Get All Leads |

### URL Format Rule

**Always use the string form for URLs** — e.g. `"{{baseUrl}}/api/v1/auth/login"`.
Do NOT use the object form with `host`/`path` arrays inside folder `item` lists,
as this causes Postman MCP schema validation errors.

### Request Headers

- Every POST/PATCH request must include `{ "key": "Content-Type", "value": "application/json" }`.
- Every protected endpoint must include `{ "key": "Authorization", "value": "Bearer {{accessToken}}" }`.

For detailed sample request bodies and test scripts see the reference files:
- [`references/request-bodies.md`](./references/request-bodies.md)
- [`references/test-scripts.md`](./references/test-scripts.md)

---

## Step 4 — Execute the MCP Call

Use the `postman-mcp-server` MCP tool (`createCollection` or `putCollection`).
Pass the entire collection payload as described above.

---

## Step 5 — Verify & Report

1. Confirm the returned `collection.uid` or `collection.id` is non-empty.
2. Tell the user the collection is live with the workspace link:
   `https://app.postman.com/workspace/spiritualHomesSolution~373d93c9-566e-4e95-8f90-68f92b09b204`
3. Remind the user to:
   - Hit **Login** first so `{{accessToken}}` is auto-populated.
   - Run **Get All Leads** / **Get All Projects** once to populate `{{leadId}}`
     and `{{projectId}}` before using update/delete endpoints.

---

## Adding New Endpoints in the Future

1. Read the new `*.routes.ts` and `*.schema.ts` files from the new module.
2. Determine the correct category folder (or add a new emoji-prefixed folder).
3. Follow Step 3 conventions for headers, auth, variables, and test scripts.
4. Re-run this skill → it will detect the existing collection and use `putCollection`
   to replace it with the updated payload.
