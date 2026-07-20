import { db } from "@/db";
import { projects } from "@/db/schema";
import "dotenv/config";

async function seed() {
  console.log("🌱 Seeding database...");

  const [project] = await db
    .insert(projects)
    .values({
      title: "Real Estate Landing Page",
      description:
        "A modern landing page to showcase a single real estate property and capture leads.",
      objective:
        "Generate qualified buyer inquiries through an attractive and responsive landing page.",
    })
    .returning();

  console.log("✅ Project created");
  console.log(project);
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Seed failed");
    console.error(error);
    process.exit(1);
  });
