# PRDSpace API Contract (Frontend → Backend)

## Authentication
- POST /auth/signup → { username, email, password } → returns { user, token }
- POST /auth/login → { email, password } → returns { user, token }
- GET /auth/me → returns current user (from JWT)

## Ideas
- GET /ideas → returns all ideas (with owner populated)
- GET /ideas?filter=my_ideas → returns only logged-in user's ideas
- GET /ideas?filter=collaborating → returns ideas where user is editor
- GET /ideas/:id → returns single idea with owner
- POST /ideas → { title, description, tags } → creates idea, returns it
- PUT /ideas/:id → updates idea
- DELETE /ideas/:id → deletes idea

## PRDs
- GET /prds → returns all PRDs
- GET /prds?filter=my_prds → returns logged-in user's PRDs
- GET /prds/:id → returns PRD with sections, owner, editors
- POST /prds/generate → { ideaId } → AI generates PRD from idea, returns it
- PUT /prds/:id → updates PRD sections (owner only)
- GET /prds/:id/permissions → returns permission level for current user

## Branches (Collaboration)
- POST /prds/:id/branch → creates branch for editor
- PUT /branches/:id → saves changes to branch
- GET /prds/:id/diff → returns diff between original and branch
- POST /prds/:id/merge → merges branch into original (owner only)
- POST /prds/:id/discard → discards branch (owner only)

## Permissions
- POST /prds/:id/editors → { username } → grants edit access
- DELETE /prds/:id/editors/:username → revokes edit access

## Users / Profiles
- GET /users/:username → returns user profile + public stats
- GET /users/:username/notes → returns public scanty notes
- PUT /users/me → updates profile (bio, techStack)

## Scanty Notes (Public Feed)
- GET /scanty-notes → returns all public teasers
- GET /scanty-notes?tag=React → filter by tag