# GetFit

GetFit is an AI-assisted fitness and nutrition web application. This starter connects a React frontend, an Express API with MongoDB through Mongoose, and a Python FastAPI service.

The four planned roles are Customer, Professional, Business Owner and Administrator. Future work covers authentication and monthly assessments, nutrition recommendations and home workouts, gym and professional discovery, booking and availability, WebRTC consultations and session history, messaging and community posts, membership and free trials, shop and order management, eSewa Sandbox payments, provider verification and complaints. The backend model inventory records the 23 ERD entities while the schemas await confirmation.

## Install on Windows

Use Node.js 24 or later, Python 3.13, Git and a running MongoDB instance. Run these commands in PowerShell from `C:\example\fypp\code`.

```powershell
npm ci --cache .cache/npm
py -3.13 -m venv ai-service/.venv
.\ai-service\.venv\Scripts\python.exe -m pip install --no-cache-dir -r ai-service/requirements.txt
```

The defaults work with MongoDB listening at `127.0.0.1:27017`. The development database is `getfit_dev` and MongoDB creates it on the first write. To override local settings, copy the relevant `.env.example` to `.env` in the same service folder:

- `frontend/.env.example` sets the development and preview API proxy target.
- `backend/.env.example` sets the Express listen address, MongoDB connection and FastAPI URL.
- `ai-service/.env.example` sets the FastAPI listen address.

## Start and verify

Open three PowerShell terminals at `C:\example\fypp\code` and run one command in each.

| Service | Command | Local URL |
| --- | --- | --- |
| FastAPI | `.\ai-service\.venv\Scripts\python.exe ai-service/main.py` | http://127.0.0.1:8000/health |
| Express | `npm run dev:backend` | http://127.0.0.1:3001/api/health |
| React | `npm run dev:frontend` | http://127.0.0.1:5173 |

The landing page shows API, MongoDB and FastAPI status. It calls relative `/api` routes, which Vite forwards to Express during development. Express probes MongoDB on `/api/ready` and calls FastAPI on `/api/ai/health`. Each dependency check returns HTTP 503 when its service is unavailable. Run `npm run check` to check the backend JavaScript and build the React frontend.

## Source folders

| Folder | Responsibility |
| --- | --- |
| `frontend/` | React pages, shared components and layouts, app context, assets, API calls and utilities. |
| `backend/` | Express startup, configuration, routes, controllers and services, with folders for future models, middleware and utilities. |
| `ai-service/` | FastAPI startup and Python dependencies, with folders for datasets, notebooks, model artifacts, preprocessing, training and recommendations. |

Empty source folders use `.gitkeep` so Git can retain them. This folder uses the Git repository at `C:\example\fypp`.
