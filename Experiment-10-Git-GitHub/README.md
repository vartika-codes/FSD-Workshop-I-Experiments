# Experiment 10: Version Control and GitHub Submission

## Aim
Push the MongoDB and Express project to GitHub with a proper `README.md`, `.gitignore`, and clean folder structure.

## Repository
- **GitHub URL:** https://github.com/vartika-codes/FSD-Workshop-I-Experiments
- **REST API Project:** [`../Experiment-09-REST-API`](../Experiment-09-REST-API)

## Clean Folder Structure
```text
FSD-Workshop-I-Experiments/
├── .gitignore
├── README.md
├── output/
├── Experiment-01-Event-Loop/
├── Experiment-02-File-Handling/
├── Experiment-03-HTTP-Server/
├── Experiment-04-GraphQL-API/
├── Experiment-05-CRUD-Routes/
├── Experiment-06-Express-HTML-Pages/
├── Experiment-07-MongoDB-Setup/
├── Experiment-08-Mongosh-CRUD/
├── Experiment-09-REST-API/
│   ├── config/db.js
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   └── README.md
└── Experiment-10-Git-GitHub/
    ├── .gitignore
    └── README.md
```

## `.gitignore` Rules
| Pattern | Reason |
|---|---|
| `node_modules/` | Installed packages can be restored using `npm install` |
| `.env`, `.env.local`, `.env.*.local` | Prevents committing secrets such as MongoDB credentials |
| `dist/` | Excludes generated build artifacts |
| `.DS_Store` | Excludes OS metadata files |
| `*.log` | Excludes runtime and debug log files |

> Note: `.env.example` is intentionally tracked so others know which environment variables are required.

## Git and GitHub Commands Used
```bash
# Check status of working tree
git status

# Stage experiment files
git add Experiment-09-REST-API/

# Commit with a descriptive message
git commit -m "Experiment 09: REST API using Express and MongoDB"

# Push to the remote GitHub repository (main branch)
git push origin main
```

For initializing a brand-new repository from scratch:
```bash
git init
git add .
git commit -m "Initial commit: Express and MongoDB REST API"
git branch -M main
git remote add origin https://github.com/vartika-codes/FSD-Workshop-I-Experiments.git
git push -u origin main
```

## Submission Checklist
- [x] Clean folder structure separating `config/`, `models/`, and `routes/`
- [x] Proper `README.md` with aim, setup steps, API endpoints, and sample requests
- [x] `.gitignore` excluding `node_modules/`, `.env`, and log/build files
- [x] `.env.example` included without exposing database credentials
- [x] Each experiment committed and pushed individually to GitHub

## Result
Successfully organized and pushed the Express and MongoDB project to GitHub with a proper `README.md`, `.gitignore`, and clean repository structure.
