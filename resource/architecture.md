# Vangrex Architecture Agent Database Design

## Overview

The Architecture Agent is responsible for transforming the project requirements and research into a complete technical blueprint.

It **does not generate code**.

Instead, it defines:

- System architecture
- Application modules
- Pages
- Components
- APIs
- Services
- Database design
- Business workflows
- External integrations
- Design decisions
- Dependencies

This blueprint is later consumed by the **Task Creator Agent**, which generates executable development tasks.

---

# Why store architecture in a database?

Instead of returning a massive nested JSON object, the Architecture Agent stores structured data in relational tables.

Advantages:

- Easier to query
- Easier to update
- Avoids extremely large JSON blobs
- Better scalability
- Different agents can read only what they need
- Better compatibility with SQL and Drizzle ORM

Example:

Instead of parsing

```json
{
  "modules": [...],
  "pages": [...],
  "components": [...]
}
```

the Task Creator can simply query

```sql
SELECT * FROM pages WHERE module_id = ?
```

which is significantly simpler and more scalable.

---

# Database Structure

The architecture consists of **13 tables**.

---

# 1. architectures

Root record for the generated architecture.

## Purpose

Stores general information about the project's architecture.

### Fields

| Field             | Description                    |
| ----------------- | ------------------------------ |
| id                | Primary key                    |
| projectId         | Associated project             |
| summary           | Overall architecture summary   |
| frontendSummary   | Frontend architecture overview |
| backendSummary    | Backend architecture overview  |
| databaseSummary   | Database architecture overview |
| deploymentSummary | Deployment strategy            |
| createdAt         | Timestamp                      |

---

# 2. modules

High-level application modules.

Examples

- Authentication
- Dashboard
- Landing Page
- Admin
- Payments

## Fields

| Field          | Description              |
| -------------- | ------------------------ |
| id             | Primary key              |
| architectureId | Parent architecture      |
| name           | Module name              |
| description    | Module purpose           |
| type           | Feature type             |
| priority       | High / Medium / Low      |
| dependsOn      | Optional dependency list |

---

# 3. pages

Represents application pages and routes.

Examples

```
/
/login
/dashboard
/admin
```

## Fields

| Field       | Description             |
| ----------- | ----------------------- |
| id          | Primary key             |
| moduleId    | Parent module           |
| route       | URL route               |
| name        | Page name               |
| description | Purpose                 |
| layout      | Layout used             |
| protected   | Authentication required |

---

# 4. components

Reusable UI components.

Examples

- Navbar
- Hero
- Footer
- Sidebar
- LeadForm

## Fields

| Field         | Description        |
| ------------- | ------------------ |
| id            | Primary key        |
| moduleId      | Parent module      |
| name          | Component name     |
| description   | Purpose            |
| componentType | UI / Layout / Form |
| reusable      | Boolean            |

---

# 5. services

Business logic.

Examples

- LeadService
- EmailService
- UserService
- PaymentService

## Fields

| Field       | Description     |
| ----------- | --------------- |
| id          | Primary key     |
| moduleId    | Parent module   |
| name        | Service name    |
| description | Responsibility  |
| inputs      | Expected input  |
| outputs     | Produced output |

---

# 6. api_endpoints

Backend API definitions.

Examples

```
GET /api/users

POST /api/login

PUT /api/profile
```

## Fields

| Field          | Description     |
| -------------- | --------------- |
| id             | Primary key     |
| moduleId       | Parent module   |
| method         | HTTP method     |
| path           | API path        |
| description    | Purpose         |
| authentication | Required auth   |
| requestSchema  | Request schema  |
| responseSchema | Response schema |

---

# 7. database_tables

Logical database tables.

This is NOT the final SQL migration.

It describes the application's data model.

Examples

- users
- properties
- leads
- payments

## Fields

| Field          | Description         |
| -------------- | ------------------- |
| id             | Primary key         |
| architectureId | Parent architecture |
| name           | Table name          |
| description    | Purpose             |

---

# 8. database_fields

Fields belonging to each logical table.

Example

users

- id
- email
- password
- createdAt

## Fields

| Field      | Description  |
| ---------- | ------------ |
| id         | Primary key  |
| tableId    | Parent table |
| name       | Field name   |
| type       | Data type    |
| nullable   | Boolean      |
| unique     | Boolean      |
| primaryKey | Boolean      |
| references | Foreign key  |

---

# 9. workflows

Business workflows.

Examples

- User Registration
- Submit Lead
- Purchase Subscription

A workflow describes the overall business process.

## Fields

| Field          | Description                |
| -------------- | -------------------------- |
| id             | Primary key                |
| architectureId | Parent architecture        |
| name           | Workflow name              |
| description    | Purpose                    |
| trigger        | Event that starts workflow |

---

# 10. workflow_steps

Individual workflow steps.

Example

Submit Lead

↓

Validate

↓

Save Database

↓

Send Email

↓

Notify Admin

## Fields

| Field       | Description         |
| ----------- | ------------------- |
| id          | Primary key         |
| workflowId  | Parent workflow     |
| stepOrder   | Execution order     |
| name        | Step name           |
| description | Step purpose        |
| service     | Service responsible |

---

# 11. integrations

External services.

Examples

- Stripe
- Clerk
- Google Maps
- OpenAI
- AWS S3

## Fields

| Field          | Description         |
| -------------- | ------------------- |
| id             | Primary key         |
| architectureId | Parent architecture |
| name           | Integration         |
| provider       | Vendor              |
| purpose        | Why it exists       |
| required       | Boolean             |

---

# 12. dependencies

Dependency graph.

This allows agents to determine execution order.

Examples

Authentication

↓

Dashboard

Database

↓

API

API

↓

Frontend

## Fields

| Field        | Description               |
| ------------ | ------------------------- |
| id           | Primary key               |
| sourceType   | Module / Service / API    |
| sourceId     | Source ID                 |
| targetType   | Target type               |
| targetId     | Target ID                 |
| relationship | depends_on / uses / calls |

---

# 13. design_decisions

Records important architectural decisions.

Examples

Use TRPC

Reason:

End-to-end type safety

Alternative:

REST API

---

Use PostgreSQL

Reason:

Relational data

Alternative:

MongoDB

## Fields

| Field          | Description             |
| -------------- | ----------------------- |
| id             | Primary key             |
| architectureId | Parent architecture     |
| title          | Decision                |
| reason         | Why it was chosen       |
| alternatives   | Alternatives considered |

---

# Relationships

```
Architecture
│
├── Modules
│     ├── Pages
│     ├── Components
│     ├── Services
│     └── APIs
│
├── Database Tables
│      └── Fields
│
├── Workflows
│      └── Workflow Steps
│
├── Integrations
├── Dependencies
└── Design Decisions
```

---

# Agent Pipeline

```
Requirements Agent
        │
        ▼
Research Agent
        │
        ▼
Architecture Agent
        │
        ▼
Task Creator Agent
        │
        ▼
Executor
```

---

# Responsibilities

## Architecture Agent

Responsible for:

- Designing the system
- Defining modules
- Defining pages
- Defining components
- Designing APIs
- Designing services
- Designing database entities
- Designing workflows
- Choosing integrations
- Recording architectural decisions
- Defining dependencies

It **does not** generate code.

---

## Task Creator Agent

Consumes the architecture database.

Examples

Generate frontend tasks

- Query pages
- Query components

Generate backend tasks

- Query services
- Query APIs

Generate database tasks

- Query tables
- Query fields

Generate workflow tasks

- Query workflows

Generate execution order

- Query dependencies

---

## Executor

Consumes generated tasks and creates:

- Files
- Folders
- Components
- APIs
- Database schema
- Migrations
- Tests

---

# Why this architecture?

This normalized design offers several benefits:

- Eliminates massive JSON outputs
- Makes architecture queryable
- Supports incremental updates
- Enables specialized agents to consume only the data they need
- Simplifies task generation
- Scales to very large projects
- Aligns well with relational databases and Drizzle ORM

The Architecture Agent becomes a true system designer, while downstream agents use its structured output to generate tasks and implement the application efficiently.
