import { getRepoDetails, getRepoContents, getPackageJson } from "../services/githubService.js";
import { generateSummary } from "../services/aiService.js";

export const analyzeRepo = async (req, res) => {
  try {
    const { repoUrl } = req.body;

    // 1. Fetch repo details
    const repoData = await getRepoDetails(repoUrl);

    // 2. Fetch repo file structure
    const contents = await getRepoContents(repoUrl);

    // 3. Fetch package.json
    const packageJson = await getPackageJson(repoUrl);

    // 4. Extract file names
    const fileNames = contents.map(item => item.name);

    // 5. TECH STACK DETECTION 🔥
    let techStack = [];

    if (packageJson) {
      const deps = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies
      };

      if (repoData.name.toLowerCase().includes("react")) {
  techStack.push("React");
}
      if (deps.express) techStack.push("Express");
      if (deps.next) techStack.push("Next.js");
      if (deps.vue) techStack.push("Vue");
      if (deps.angular) techStack.push("Angular");

      if (packageJson.name?.toLowerCase().includes("react")) {
        techStack.push("React");
      }
    }

    if (fileNames.includes("package.json")) {
      techStack.push("Node.js");
    }

    // Remove duplicates
    techStack = [...new Set(techStack)];

    // 6. 🔥 AI SUMMARY (THIS IS NEW PART)
    const aiSummary = await generateSummary({
      name: repoData.name,
      description: repoData.description,
      techStack
    });

    // 7. Final response
    res.json({
      name: repoData.name,
      description: repoData.description,
      files: fileNames,
      techStack,
      aiSummary
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};