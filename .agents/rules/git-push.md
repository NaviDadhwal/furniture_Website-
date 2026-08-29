# Rule: Push All Changes to GitHub

## Trigger

This rule is **always active** for the `furniture client` workspace. It applies whenever:
1. Any code changes, bug fixes, UI adjustments, refactors, or documentation updates have been completed and verified.
2. The agent completes a requested task that resulted in file modifications.
3. The user explicitly requests to commit, push, or save work to GitHub (e.g., "push changes", "save to git", "commit", etc.).

---

## Mandatory Execution Protocol

At the end of every task or whenever modifications are made, the agent **MUST** automatically perform the following steps:

### 1. Safety & Diff Verification
- Check repository status:
  ```bash
  git status -s
  ```
- Inspect modified files to ensure:
  - No secret keys, passwords, or environment secrets (`.env`, `.env.local`, `*.pem`, `*.key`) are being committed.
  - No personal temporary media (`Screencast*`, `*.mp4`, screenshots) outside designated public asset directories are staged.
  - The code compiles and builds without syntax or runtime breakage.

### 2. Stage Changes
- Stage the verified files:
  ```bash
  git add <files>
  ```
  *(or `git add -A` while ensuring `.gitignore` rules are respected)*

### 3. Commit with Conventional Message
- Generate a clear, descriptive commit message using conventional commit prefixes:
  - `feat(...)`: New features, components, or API endpoints.
  - `fix(...)`: Bug fixes or logic corrections.
  - `style(...)`: Visual adjustments, spacing, responsiveness, typography.
  - `refactor(...)`: Code cleanup and structural improvements without behavioral changes.
  - `docs(...)`: Documentation or rule updates.
  - `chore(...)`: Build configurations, dependencies, or maintenance.
- Commit the changes:
  ```bash
  git commit -m "<type>(<scope>): <concise description>"
  ```

### 4. Push to Remote Branch
- Identify the active branch and push changes:
  ```bash
  git push origin <current_branch>
  ```
  *(e.g., `git push origin main`)*

### 5. Report to User
- Provide a brief confirmation in the final response showing:
  - Commit message and hash.
  - Target branch and repository.
  - Summary of pushed files.

---

## Non-Negotiable Rules
1. **Never leave uncommitted work behind** after completing a task unless explicitly asked by the user to leave changes unstaged.
2. **Never push secret files or credentials.** Always double-check `.gitignore`.
3. **Never force push (`git push --force`)** unless explicitly instructed by the user.
