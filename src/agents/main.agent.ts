import { ToolLoopAgent } from "ai";
import { gemini } from "../../model";

import {
  advanceProjectPhase,
  createProjectFeature,
  createProjectRequirements,
  createProjectTechStack,
} from "../tools/research.tools";
import { mainAgentPrompt } from "@/instructions";

export const researchAgent = new ToolLoopAgent({
  model: gemini,

  instructions: mainAgentPrompt,

  tools: {
    createProjectRequirements,
    createProjectFeature,
    createProjectTechStack,
    advanceProjectPhase,
  },
});
