# OpenGPS — Agent Instructions

## 1. Organization Standards

Before making changes, read and follow:

- https://github.com/Open-Layer/.github/blob/main/AGENTS.md
- https://github.com/Open-Layer/.github/blob/main/CONTRIBUTING.md

These documents define organization-wide development,
security, contribution, and release standards.

Report any inability to access these documents.

Project-specific requirements extend organization
standards. Conflicts require maintainer approval.

## 2. Project Overview

OpenGPS is a free, open-source GPS tracking and fleet
management platform available on Web, iOS, and Android.

The platform supports:

- Real-time vehicle tracking.
- Location and route history.
- Geofencing and alerts.
- Reports and notifications.
- Anti-theft protection.
- Driver management.
- Vehicle diagnostics.
- Fleet management.
- Vehicle maintenance.
- Fuel monitoring.
- Route management.
- External integrations.

OpenGPS is designed for self-hosted deployment,
with Docker as its primary distribution method.

License: Apache-2.0.

## 3. Authority and Scope

- The maintainer decides product scope, architecture,
  technologies, major dependencies, and licensing.
- Do not introduce unapproved functionality.
- Preserve existing architectural decisions.
- Do not replace existing technologies without approval.
- Record significant decisions in docs/adr/.
- Supersede previous ADRs instead of rewriting them.
- Do not change repository ownership, package registry
  namespaces, or distribution channels without approval.

## 4. Technology Stack

The existing stack must be preserved unless an
architectural change is approved.

### Core

- TypeScript.
- Node.js.
- pnpm workspaces.

### Backend

- Fastify.
- PostgreSQL.
- TimescaleDB.
- Better Auth.
- Zod.
- WebSockets.
- Traccar for GPS device communication.

### Web

- React.
- Vite.
- Tailwind CSS.
- TanStack Query.
- MapLibre GL.
- i18next.

### Mobile

- React Native.
- Expo.
- Expo Router.
- MapLibre React Native.
- Expo Secure Store.

### Infrastructure

- Docker.
- Docker Compose.
- GitHub Actions.
- GitHub Container Registry.
- S3-compatible storage for external backups.

Use the versions declared in package.json,
pnpm-lock.yaml, deployment files, and approved ADRs.

Do not upgrade dependencies or introduce new
technologies without maintainer approval.

## 5. Repository Structure

- apps/server/       Backend, API, ingestion and jobs.
- apps/web/          Web application.
- apps/mobile/       iOS and Android applications.
- apps/site/         Public website and documentation.
- packages/shared/   Shared types, schemas and branding.
- db/migrations/     Core and module database migrations.
- deploy/            Installation and deployment methods.
- docs/adr/          Architecture Decision Records.
- docs/API.md        API contract.
- docs/en/           English documentation.
- docs/es/           Spanish documentation.
- .github/workflows/ CI, releases and deployment checks.

Keep business logic in its appropriate layer.

Reuse shared types, schemas, validation rules,
translations, and branding through packages/shared/
where applicable.

Avoid duplicating business logic between applications.

## 6. Architecture

Traccar receives and decodes GPS device messages.

The OpenGPS backend processes positions, manages
business logic, stores historical data, and provides
the API and real-time communication channels.

PostgreSQL and TimescaleDB provide persistent storage.

The web and mobile applications consume the
OpenGPS API rather than accessing databases directly.

Preserve the separation between:

- GPS device communication.
- Data ingestion.
- Core business logic.
- Optional modules.
- Authentication and authorization.
- API contracts.
- Presentation layers.
- Background jobs.
- Deployment infrastructure.

The public website must remain independent of
the operational platform.

## 7. Development Workflow

Follow the organization-wide contribution guidelines.

Additional OpenGPS requirements:

- Every significant change must have an issue.
- Trivial changes may proceed directly to a PR
  using the trivial label.
- One pull request per coherent objective.
- Prefer diffs of 400 lines or fewer.
- Justify larger changes when necessary.
- Update CHANGELOG.md for every relevant change.
- Update English and Spanish documentation together
  when affected.
- Preserve backward compatibility unless an
  incompatible change is approved.

## 8. Development Commands

Install dependencies:

    pnpm install --frozen-lockfile

Start development:

    pnpm dev

Start backend:

    pnpm --filter @opengps/server dev

Start web application:

    pnpm --filter @opengps/web dev

Start public website:

    pnpm --filter @opengps/site dev

Start mobile development:

    pnpm --filter @opengps/mobile start

Run iOS application:

    pnpm --filter @opengps/mobile ios

Run Android application:

    pnpm --filter @opengps/mobile android

Quality checks:

    pnpm lint
    pnpm typecheck
    pnpm test
    pnpm build
    pnpm audit

Use the root package.json scripts whenever possible.

Follow README.md for development environment setup,
database initialization, and mobile prerequisites.

## 9. Database and Data Integrity

- Preserve tenant and account isolation.
- Enforce authorization on the server.
- Prevent unauthorized access to vehicles,
  devices, positions, and reports.
- Maintain database consistency.
- Use version-controlled database migrations.
- Never modify previously released migrations
  without explicit approval.
- Consider transaction consistency, concurrency,
  duplicate messages, and idempotency.
- Preserve historical GPS data.
- Consider out-of-order and delayed device messages.
- Document migration risks and rollback procedures.
- Validate backup and restoration when changing
  persistent data structures.

Never use production GPS data or real customer
information in development or automated tests.

## 10. GPS and Device Communication

- Preserve compatibility with supported GPS devices.
- Use Traccar for existing device protocol handling.
- Do not introduce duplicate protocol implementations
  without an approved architectural decision.
- Validate incoming positions and device identifiers.
- Handle disconnected devices, delayed messages,
  and duplicate positions.
- Preserve timestamp and timezone consistency.
- Use the existing simulator to verify supported
  device communication and tracking scenarios.

Test device commands with simulated devices.

Never send commands to real vehicles without
explicit maintainer authorization.

## 11. Security and Privacy

GPS locations and vehicle activity are sensitive data.

- Protect vehicle location and historical information.
- Enforce ownership and authorization on every
  sensitive resource.
- Prevent cross-account and cross-tenant access.
- Protect authentication tokens and sessions.
- Store mobile credentials using the approved
  secure storage mechanisms.
- Protect GPS device identifiers and credentials.
- Validate external input.
- Never expose secrets in logs, responses, or fixtures.
- Never connect to production without authorization.

Remote vehicle immobilization and other sensitive
device commands must preserve existing authorization
and confirmation safeguards.

Do not weaken these safeguards to simplify development.

## 12. Web and Mobile Consistency

- Preserve the shared visual identity.
- Reuse existing design tokens and components.
- Maintain consistency between Web, iOS, and Android.
- Keep translations synchronized.
- Support English and Spanish.
- Preserve responsive layouts.
- Maintain compatibility with supported platform versions.
- Avoid unnecessary platform-specific duplication.

Do not commit generated native iOS or Android
projects unless explicitly approved.

Do not change mobile application identifiers,
signing configurations, or store publication settings
without authorization.

## 13. Testing and Verification

Tests must reflect acceptance criteria and risk,
not merely reproduce implementation details.

Critical areas include:

- GPS ingestion.
- Position validation.
- Trip calculations.
- Geofencing.
- Alerts and notifications.
- Authentication.
- Authorization and tenant isolation.
- Device commands.
- Background jobs.
- Database migrations.
- Backup and restoration.
- Platform updates and rollback.
- API compatibility.

The CI pipeline must verify:

- Lint.
- Strict type checking.
- Unit tests.
- Integration tests.
- Application builds.
- Docker image builds.
- Dependency audit.
- Shell scripts.
- Installation files.
- Secret scanning.

Use PostgreSQL with TimescaleDB for integration
tests, following the repository's README and CI.

Never modify, disable, or bypass tests merely
to obtain passing results.

Report actual verification results and limitations.

Successful CI is required before merging.

## 14. Deployment

Supported installation methods:

- Docker Compose.
- Caddy.
- Cloudflare Tunnel.
- Dokploy.
- Coolify.

Follow the installation guide (docs/es/install/ and
docs/en/install/) and approved ADRs.

Preserve the existing service architecture:

- opengps: web application and API.
- postgres: persistent databases.
- traccar: GPS device gateway.
- helper: platform updates where supported.

Keep the web application and API under the
same origin.

The platform listens internally on port 3000.

GPS gateway ports must remain accessible through
the documented deployment configuration.

Do not expose the database publicly.

Additional requirements:

- Use named volumes for persistent storage.
- Keep environment examples complete and documented.
- Never commit actual environment secrets.
- Preserve container health checks.
- Run application containers without root
  where supported.
- Restrict Docker access to components that require it.
- Validate all supported deployment configurations.
- Use versioned images, never the latest tag.
- Preserve AMD64 and ARM64 compatibility.

Dokploy and Coolify updates are managed through
their respective deployment platforms.

## 15. Updates, Backups and Recovery

Preserve the existing update mechanism and
deployment-specific behavior.

Any relevant infrastructure change must consider:

- Clean installation.
- Version upgrades.
- Database migrations.
- Backup creation.
- Backup restoration.
- Failed update recovery.
- Rollback.
- Data persistence.

Changes affecting deployment, update, or restoration
must pass the applicable end-to-end checks.

Never execute destructive database or storage
operations without explicit authorization.

## 16. Versioning and Releases

Follow Semantic Versioning and Keep a Changelog.

The root package.json defines the platform version.

Release changes must synchronize:

- Root package.json.
- Docker image versions in deployment files.
- CHANGELOG.md.
- Applicable documentation.

Container images are published through the existing
GitHub Actions release workflow for AMD64 and ARM64.

Preserve the current package registry namespace
and publication channels.

Do not manually publish releases, packages, or
mobile applications without maintainer approval.

Remember that merging an approved release change
may automatically trigger image publication.

Published versions must remain immutable.

## 17. Documentation

Maintain:

- README.md: project overview and development.
- docs/API.md: API contracts.
- docs/adr/: architectural decisions.
- docs/en/: English documentation.
- docs/es/: Spanish documentation.
- docs/es/install/ and docs/en/install/: installation
  and operations. deploy/README.md only points to them,
  and keeps the heading the console links to.
- CHANGELOG.md: version history.

Update documentation in the same pull request
when behavior or configuration changes.

Do not create redundant or unnecessary documentation.

## 18. Definition of Done

Before reporting a change as complete, verify:

- Acceptance criteria are satisfied.
- Applicable tests pass.
- CI checks pass.
- No unauthorized dependencies were introduced.
- Security and data isolation are preserved.
- Relevant documentation is updated.
- CHANGELOG.md is updated where applicable.
- Migration and rollback risks are addressed.
- No secrets or unnecessary files are included.
- Human review remains required before merging.

Do not merge pull requests or publish releases
without maintainer authorization.
