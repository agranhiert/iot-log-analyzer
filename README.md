# IoT Log Analyzer

Fullstack pet-project for collecting and analyzing IoT device events.

## Stack
- Backend: FastAPI, PostgreSQL, SQLAlchemy, JWT
- Frontend: React
- Auth: JWT (Bearer token)
- DB: PostgreSQL
- DevOps: Docker, docker-compose

## Features
- User registration and login
- JWT authentication
- Devices management (CRUD)
- Events logging
- Events filtering (device_id, severity, event_type, date range)
- Dark / Light theme
- REST API
- Dockerized environment

## Run locally

```bash
docker compose up --build