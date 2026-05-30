## TODO - SecureVote project readiness

### Backend/runtime
- [x] Confirm Node module type (ESM vs CommonJS) and adjust `server.js` if needed.
- [x] Install dependencies: `npm install`
- [ ] Create MySQL DB and tables from `database.sql`.
- [ ] Start server and verify `GET /health`.

### Implement endpoints (current frontend references)
- [x] `GET /updates`
- [x] `POST /add-update` (multipart upload)
- [x] Serve images from `/uploads`

### Frontend smoke test
- [x] Open `views/admin.html` in browser (or whichever admin entry is intended) and upload an update.
- [ ] Verify uploaded items render.

### Next (full voting system)
- [ ] Add DB schema for elections/positions/candidates/votes/results + auth (voters + admin)
- [ ] Add backend endpoints for auth + dynamic elections + vote casting + results
- [ ] Wire `public/login.html`, `public/register.html`, `public/activeelection.html` to backend
- [ ] Wire admin pages (`admin/upload-results.html`, `admin/winners.html`, charts/stats) to backend

