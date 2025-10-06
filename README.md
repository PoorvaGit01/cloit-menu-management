# Menu Management Fullstack Project

This repository contains a fullstack menu management system with a **NestJS + Prisma** backend and a **Next.js + Redux Toolkit** frontend.

## Tech Stack
- **Backend:** NestJS, Prisma ORM, PostgreSQL
- **Frontend:** Next.js (React), Redux Toolkit, Tailwind CSS

## Features
- Hierarchical menu management (CRUD)
- Responsive sidebar and menu tree
- Expand/collapse menu structure
- API-driven state management with Redux
- Mobile-friendly UI

## Project Structure
```
backend/   # NestJS API server, Prisma models, migrations
frontend/  # Next.js app, Redux state, UI components
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL (or compatible database)

### Setup
1. **Install dependencies:**
	```bash
	cd backend && npm install
	cd ../frontend && npm install
	```
2. **Configure environment variables:**
	- Backend: Set database connection in `backend/.env`
	- Frontend: Set API URL in `frontend/.env`
3. **Run database migrations:**
	```bash
	cd backend
	npx prisma migrate dev
	```
4. **Start servers:**
	- Backend: `npm run start:dev` (NestJS)
	- Frontend: `npm run dev` (Next.js)

## Usage
- Access the frontend at `http://localhost:3000`
- Backend API runs at `http://localhost:3001`
- Manage menus, view tree structure, and test CRUD operations

## License
MIT
