# Backend

The backend is a Spring Boot REST API backed by PostgreSQL. It provides risk-profile endpoints and interactive API documentation through Swagger UI.

## Requirements

- Java 24 or later
- Docker Desktop with Docker Compose

## Start the API and database

From the repository root, start PostgreSQL and the API:

```bash
docker compose -f docker/docker-compose.yml up --build
```

The API is available at `http://localhost:8082`.

- Swagger UI: `http://localhost:8082/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8082/v3/api-docs`
- Risk profiles: `http://localhost:8082/api/risk-profiles`

To stop the services, press `Ctrl+C`. To start them again in the background, use:

```bash
docker compose -f docker/docker-compose.yml up --build -d
```

## Run the API locally

Start the PostgreSQL service from the repository root:

```bash
docker compose -f docker/docker-compose.yml up -d postgres
```

Then run the API from `backend/api` using the Maven wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, use `./mvnw spring-boot:run` instead. The API uses the database connection defaults in `api/src/main/resources/application.properties`; set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` to override them.

The API starts even when PostgreSQL is unavailable. Risk-profile requests then return HTTP 503 with a database connection message, which the dashboard displays. When connecting to a database, set `JPA_DDL_AUTO=update` if its schema needs to be created or updated.

## API endpoints

| Method   | Path                   | Purpose               |
| -------- | ---------------------- | --------------------- |
| `GET`  | `/api/risk-profiles` | List risk profiles    |
| `POST` | `/api/risk-profiles` | Create a risk profile |
