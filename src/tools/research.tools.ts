import { tool } from "ai";
import { db } from "@/db";
import {
  CreateProjectFeatureSchema,
  CreateProjectRequirementsSchema,
} from "@/schemas";
import { projectFeatures, projectRequirements } from "@/db/schema";

export const createProjectRequirements = tool({
  description:
    "Creates the project requirements after analyzing the user's project.",

  inputSchema: CreateProjectRequirementsSchema,

  execute: async (input) => {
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
