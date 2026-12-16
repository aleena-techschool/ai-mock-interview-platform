# Frontend

See the [project README](../README.md) for setup, demo logins and structure.

```
src/
  app/store.js           Redux store (auth slice)
  routes/                One router per portal + RoleProtectedRoute
  services/              authService, studentService, passwordUtils, axiosInstance
  features/              UI by domain (Admin, Trainer, Placement, interviews, ...)
  pages/                 Route-level pages
  mock/                  Mock data (to be replaced by the backend)
```
