import z from "zod";

export const CreateProjectRequirementsSchema = z.object({
  projectId: z.uuid(),

  projectType: z.string(),

  industry: z.string().nullable(),

  complexity: z.enum(["low", "medium", "high", "enterprise"]),

  summary: z.string(),
});

export const CreateProjectFeatureSchema = z.object({
  projectId: z.uuid(),

  name: z.string(),

  description: z.string(),

  priority: z.enum(["low", "medium", "high"]),
});

export const UpdateProjectTechStackSchema = z.object({
  projectId: z.uuid(),

  frontend: z.string().optional(),

  backend: z.string().optional(),

  database: z.string().optional(),

  orm: z.string().optional(),

  language: z.string().optional(),

  authentication: z.string().optional(),

  hosting: z.string().optional(),
});

export const UpdateProjectStatusSchema = z.object({
  projectId: z.string().uuid(),

  status: z.enum(["draft", "active", "completed", "archived"]),

  currentPhase: z.enum([
    "requirements",
    "planning",
    "database",
    "backend",
    "frontend",
    "deployment",
    "finished",
  ]),
});
