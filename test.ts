import { researchAgent } from "@/agents/research.agent";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

async function main() {
  const projectId = "e62de316-ecec-4cb4-b1f1-afc8c9104129";

  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, projectId));

  console.log("Started Agent");

  const result = await researchAgent.generate({
    prompt: `
    Project ID: ${project.id}

    Title: ${project.title}

    Description: ${project.description}

    Objective: ${project.objective}
    `,
  });
  console.log("Completed");
  console.log(JSON.stringify(result, null, 2));
}

main().catch(console.error);
