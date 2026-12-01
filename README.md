n

# Financial-Risk-Management-System

A mini version of an enterprise credit risk management platform.

Features:

- Customer and company risk profiles.
- Credit exposure calculations.
- Risk scoring and classification.
- Transaction monitoring.
- Interactive Angular dashboard.
- PDF and Excel report generation.

Technology:
Java, Spring Boot, Angular, PostgreSQL, Docker, JUnit.

## Project structure

- `backend/api` - Spring Boot REST API
- `frontend/dashboard` - Angular risk dashboard
- `docker` - container configuration
- `docs` - architecture and delivery documentation

## Run locally

### Prerequisites

- Java 24 or later
- Node.js and npm
- Docker Desktop (to run PostgreSQL and the API with Docker Compose)

### Start the backend

From the repository root, start PostgreSQL and the Spring Boot API:

```bash
docker compose -f docker/docker-compose.yml up --build
```

The API will be available at `http://localhost:8082`.

### Start the Angular dashboard

Open a second terminal. From the repository root, change to the Angular project directory (not its `src` directory), install dependencies, and start the development server:

```bash
cd frontend/dashboard
npm install
npx ng serve
```

Open `http://localhost:4200` in your browser. The server rebuilds the dashboard when you change source files.
