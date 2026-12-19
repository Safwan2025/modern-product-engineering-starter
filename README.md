# Modern Product Engineering Starter

> Part of Safwan Kher Allah's engineering portfolio → **[Portfolio Hub & interactive CV](https://safwan2025.github.io/full-stack-product-engineering-portfolio/ai/cv/)**

A deliberately compact React + NestJS + PostgreSQL foundation that an engineer can understand in about five minutes.

It includes one small vertical slice — a release-readiness review — to show request validation, a protected endpoint, domain logic, error handling and frontend states without hiding the structure behind a large feature set.

## What it is

```mermaid
flowchart LR
  A["React client"] --> B["NestJS API"]
  B --> C["Validation + auth guard"]
  C --> D["Review service"]
  B --> E["PostgreSQL boundary"]
```

## Repository map

```text
apps/
  api/    NestJS API, review domain and tests
  web/    React interface with loading/error/success states
docker-compose.yml
.github/workflows/ci.yml
```

## Five-minute walkthrough

1. `apps/api/src/main.ts` configures validation, request IDs and structured logging.
2. `app.module.ts` exposes health plus one protected review endpoint.
3. `review.service.ts` contains deterministic release-readiness rules.
4. `apps/web/src/App.tsx` handles the complete request lifecycle.
5. CI type-checks, tests and builds both workspaces.

## API design

`GET /health` is public. `POST /v1/reviews` requires the demonstration header `Authorization: Bearer demo-local-token` and a validated payload:

```json
{
  "name": "Checkout release",
  "checks": {
    "testsPassing": true,
    "rollbackDocumented": true,
    "ownerAssigned": true
  }
}
```

The response is a deterministic readiness decision with missing checks. The demo token is intentionally local-only; real deployments should use an external identity provider and verified JWTs.

## Running locally

```bash
cp .env.example .env
docker compose up --build
```

Or run the workspaces directly:

```bash
npm install
npm run dev -w api
npm run dev -w web
```

## Testing and quality

```bash
npm run typecheck
npm test
npm run build
```

The starter uses strict TypeScript, DTO validation, a global exception filter, request-scoped IDs, structured logs, health checks, Docker and GitHub Actions.

## Environment configuration

Only names and safe local defaults live in `.env.example`. `.env`, secrets, dependency folders and build output are ignored.

## AI usage

AI may accelerate exploration, boilerplate and test review, but the authorization and readiness rules remain explicit, deterministic and covered by tests.

## Future improvements

- Replace the local demo guard with OIDC/JWT verification.
- Persist review history through the documented PostgreSQL boundary.
- Add contract tests and OpenTelemetry export.
- Add deployment-specific rate limiting and security headers.

## License

[MIT](LICENSE)
