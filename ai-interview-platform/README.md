# AI Mock Interview Platform (Offenso Tech School)

Role-based training & placement portal with AI mock interviews.

| Portal | URL | Purpose |
|---|---|---|
| Student | `/login` | AI mock interviews, history & results, question bank, resume/ATS analyzer, roadmap, settings |
| Admin | `/admin` | Students (incl. **Add Student**), mentors, placements, reports, analytics, notifications |
| Trainer | `/trainer` | Active/completed batches, student interview performance, placed students |
| Placement | `/placement` | Batch interview analytics, placement management |

## Status
- **Frontend:** complete UI (React 19 + Vite + Tailwind 4 + Redux Toolkit + React Router 7 + Recharts).
- **Backend:** not started. All data comes from `frontend/src/mock/`, and auth is mocked in
  `frontend/src/services/authService.js` / `studentService.js`. These two files are the only
  places that need to switch to real API calls (`frontend/src/services/axiosInstance.js`).

## Run the frontend
```bash
cd frontend
cp .env.example .env    # optional
npm install
npm run dev             # http://localhost:5173
npm run lint
npm run build
```

## Demo logins (mock data)
| Portal | Credentials |
|---|---|
| Student | `STU001` / `aleena@example.com` / `123456` |
| Admin | `aleena@example.com` / `123456` |
| Trainer | `midhun@offenso.com` / `1234567` |
| Placement | `shyam@offenso.com` / `password123` |

Students created on **Admin → Add Student** can sign in immediately on `/login`
(stored in this browser's localStorage, password salted + SHA-256 hashed, until the backend exists).

## Security notes
Route guards check the logged-in user's **role** per portal, but frontend checks are UX only:
the backend must authenticate and authorize every API request.
