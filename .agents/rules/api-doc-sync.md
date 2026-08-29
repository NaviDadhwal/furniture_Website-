# Rule: API Documentation Sync

## Trigger

This rule is **always active** for the `furniture client` workspace. It applies
whenever the agent modifies **any** of the following backend files:

- `backend/src/app.ts` (route mounting, middleware, health endpoints)
- `backend/src/modules/*/**.routes.ts` (route definitions)
- `backend/src/modules/*/**.schema.ts` (request/response validation schemas)
- `backend/src/modules/*/**.controller.ts` (response shapes, status codes)
- `backend/src/modules/*/**.service.ts` (business logic, error codes)
- `backend/src/modules/*/**.model.ts` (data model fields/types)
- `backend/src/middleware/**.ts` (auth, error handler, rate limits)
- `backend/.env` or `backend/.env.example` (environment variables)

---

## Mandatory Actions After Any API Change

After **every** change to the files listed above, you **MUST** update the
API documentation file at:

```
backend/API_DOCUMENTATION.md
```

### What to update based on the type of change

#### New endpoint added
- Add a full section under the correct category in **Section 9 (API Reference)**
- Include: method, path, description, request body table, success response JSON, all error scenarios table
- Update the route tree diagram in **Section 2 (Architecture Overview)**
- Update the **Section 14 (Changelog)** with a short entry

#### Endpoint removed
- Remove or strike-through the endpoint section in Section 9
- Remove from the route tree in Section 2
- Add a Changelog entry noting the removal (breaking change if applicable)

#### Route path or HTTP method changed
- Update the path/method in both Section 2 (architecture tree) and Section 9 (endpoint reference)
- Changelog entry

#### Request schema changed (new field, removed field, changed validation)
- Update the **Request body** table for that endpoint in Section 9
- If a new field is `required`, mention it clearly
- If a field is removed, remove it from the request body docs

#### Response shape changed (new field, renamed field)
- Update the **Response** JSON example for that endpoint in Section 9

#### New error code added or error scenario changed
- Update the **Error Scenarios** table for the affected endpoint in Section 9
- If it is a global error (in `errorHandler.ts` or `requireAuth.ts`), also update **Section 7 (Global Error Codes)**

#### Data model changed (new field, index, type)
- Update **Section 8 (Data Models / Schemas)** for the affected model

#### Rate limit changed
- Update **Section 5 (Rate Limiting)** table

#### New environment variable added
- Update **Section 12 (Environment Variables Reference)** table

#### Security middleware changed
- Update **Section 11 (Security Architecture)** table

#### Pricing engine constants changed
- Update **Section 10 (Pricing Engine)** tables and the worked example

---

## Changelog Format

Always append to **Section 14 (Changelog)** using this format:

```markdown
### vX.Y.Z — YYYY-MM-DD

- **[Module]:** What changed and why (breaking change indicator if applicable)
```

Use semantic versioning guidance:
- **Patch (x.x.Z):** Bug fix, minor doc-only update, non-breaking field addition
- **Minor (x.Y.0):** New endpoint, new optional field, backwards-compatible change
- **Major (X.0.0):** Removed endpoint, changed required fields, breaking auth change

---

## Postman Collection Sync Reminder

If the change affects **any route path, HTTP method, request body, or adds/removes
an endpoint**, also remind the user:

> "💡 You may want to sync the Postman collection — just say **'sync postman'**
> and the agent will push the updated collection to your spiritualHomesSolution
> workspace automatically."

---

## Non-negotiable rules

1. **Never skip the documentation update.** Even a small field addition or a
   renamed error code must be reflected in `API_DOCUMENTATION.md`.
2. **Keep examples real.** All JSON examples in the docs must match the actual
   response shape from the code — not invented fields.
3. **Never hard-delete documentation sections.** If an endpoint is removed,
   mark it as `[REMOVED in vX.Y.Z]` in the Changelog; do not silently erase it.
4. **Update the "Last updated" line** at the bottom of `API_DOCUMENTATION.md`
   with the current date on every edit.
