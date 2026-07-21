import { researchAgent } from "@/agents/main.agent";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

async function main() {
  const projectId = "1cc13546-d0a3-4e60-959a-7e3cd897c1c8";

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
