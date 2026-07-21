import { tool } from "ai";
import { db } from "@/db";
import {
  CreateProjectFeatureSchema,
  CreateProjectRequirementsSchema,
  CreateProjectTechStackSchema,
  ProjectPhaseSchema,
} from "@/schemas";
import {
  projectFeatures,
  projectRequirements,
  projects,
  projectTechStack,
} from "@/db/schema";
import { and, eq } from "drizzle-orm";

export const createProjectRequirements = tool({
  description:
    "Creates the project requirements after analyzing the user's project.",

  inputSchema: CreateProjectRequirementsSchema,

  execute: async (input) => {
    const [existing] = await db
      .select()
      .from(projectRequirements)
      .where(eq(projectRequirements.projectId, input.projectId));

    if (existing) {
      return {
        success: true,
        requirementsId: existing.id,
        alreadyExists: true,
      };
    }

    const [requirements] = await db
      .insert(projectRequirements)
      .values({
        projectId: input.projectId,
        projectType: input.projectType,
        industry: input.industry,
        complexity: input.complexity,
        summary: input.summary,
      })
      .returning();

    return {
      success: true,
      requirementsId: requirements.id,
    };
  },
});

export const createProjectFeature = tool({
  description:
    "Creates a single project feature. Call this tool once for each major feature identified in the project.",

  inputSchema: CreateProjectFeatureSchema,

  execute: async (input) => {
    const [existing] = await db
      .select()
      .from(projectFeatures)
      .where(
        and(
          eq(projectFeatures.projectId, input.projectId),
          eq(projectFeatures.name, input.name),
        ),
      );

    if (existing) {
      return {
        success: true,
        requirementsId: existing.id,
        alreadyExists: true,
      };
    }

    const [feature] = await db
      .insert(projectFeatures)
      .values({
        projectId: input.projectId,
        name: input.name,
        description: input.description,
        priority: input.priority,
      })
      .returning();

    return {
      success: true,
      featureId: feature.id,
    };
  },
});

export const createProjectTechStack = tool({
  description: `
  You are responsible for selecting the technology stack for the project.

Use the Vangrex default stack unless the project requirements clearly require a different technology.

Default stack:
- Frontend: Next.js
- Backend: Next.js Server Actions (or Next.js API Routes when appropriate)
- Database: Neon (PostgreSQL)
- ORM: Drizzle ORM
- Language: TypeScript
- Hosting: Vercel
- Authentication: Better Auth (only if user authentication is required)

Guidelines:
- Always choose TypeScript.
- Always use Neon as the PostgreSQL database unless another database is explicitly required.
- Always pair Neon with Drizzle ORM.
- Prefer Next.js Server Actions for backend functionality. Use Next.js API Routes only when they are a better fit.
- Leave the authentication field null if authentication is not required.
- Do not recommend separate backend frameworks such as Express, NestJS, or Fastify unless the project requirements explicitly require them.
- Do not recommend alternative frontend frameworks such as React, Vue, Angular, Svelte, or Remix unless the project requirements explicitly require them.
- Do not recommend alternative database providers unless the project requirements explicitly require them.
- Do not recommend alternative hosting providers unless the project requirements explicitly require them.

After selecting the complete technology stack, call the createProjectTechStack tool exactly once.
`,
  inputSchema: CreateProjectTechStackSchema,

  execute: async (input) => {
    const [existing] = await db
      .select()
      .from(projectTechStack)
      .where(eq(projectTechStack.projectId, input.projectId));

    if (existing) {
      return {
        success: true,
        requirementsId: existing.id,
        alreadyExists: true,
      };
    }

    const [techStack] = await db
      .insert(projectTechStack)
      .values({
        projectId: input.projectId,

        frontend: input.frontend,
        backend: input.backend,
        database: input.database,
        orm: input.orm,
        language: input.language,
        authentication: input.authentication,
        hosting: input.hosting,
      })
      .returning();

    return {
      success: true,
      techStackId: techStack.id,
    };
  },
});

export const advanceProjectPhase = tool({
  description:
    "Advances the project to the specified phase after the current phase has been completed successfully. Call this tool only once when all work for the current phase is finished.",

  inputSchema: ProjectPhaseSchema,

  execute: async (input) => {
    const [project] = await db
      .update(projects)
      .set({
        currentPhase: input.currentPhase,
      })
      .where(eq(projects.id, input.projectId))
      .returning();

    return {
      success: true,
      projectId: project.id,
      phase: project.currentPhase,
    };
  },
});
