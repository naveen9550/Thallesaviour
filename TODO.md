# TODO - SQLite backend integration (Node/Express + SQLite)

## Step plan
1. Create backend folder `server/`.
2. Add `server/index.js` (Express app, JSON parsing, CORS, routes mount, static health route).
3. Add `server/db.js` (SQLite connection + schema creation/migrations).
4. Add API routes (can be in `server/index.js` or `server/routes.js`) for:
   - `POST /api/users/from-otp` or `POST /api/users` (create/get user)
   - `GET /api/current-user/:phone` (optional)
   - Donor/Pt/Volunteer/NGO CRUD needed by frontend Storage methods:
     - `GET /api/donors/by-user/:userId`
     - `POST /api/donors`
     - `PUT /api/donors/:donorId`
     - similar endpoints for patients, volunteers, ngos.
5. Add frontend API-backed storage layer by updating `js/storage.js` to call backend instead of LocalStorage (but keep `thallesaviour_current_user` in LocalStorage).
6. Ensure modules still work (they call `Storage.addDonor`, `Storage.updateDonor`, etc.).
7. Add minimal error handling + user-friendly message on API failures.
8. Test flow end-to-end:
   - Start server with `node server/index.js`.
   - Browser: OTP login, submit donor/patient/volunteer/ngo forms.
   - Verify SQLite file `server/thallesaviour.db` has rows.

## Progress tracking
- [x] Step 1: Create server folder structure
- [x] Step 2: Implement Express server

- [ ] Step 3: Implement SQLite schema
- [ ] Step 4: Implement API routes
- [ ] Step 5: Update js/storage.js to use API
- [ ] Step 6: Smoke test UI flow
- [ ] Step 7: Verify DB persistence


