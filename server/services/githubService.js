import axios from "axios";

// EXISTING FUNCTION (KEEP THIS)
export const getRepoDetails = async (repoUrl) => {
  try {
    const parts = repoUrl.split("/").filter(Boolean);

    const owner = parts[parts.length - 2];
    const repo = parts[parts.length - 1];

    const apiUrl = `https://api.github.com/repos/${owner}/${repo}`;

    const response = await axios.get(apiUrl);

    return response.data;

  } catch (error) {
    console.error(error.response?.data || error.message);
    throw new Error("Error fetching GitHub repo");
  }
};

// NEW FUNCTION (ADD THIS BELOW)
export const getRepoContents = async (repoUrl) => {
  try {
    const parts = repoUrl.split("/").filter(Boolean);

    const owner = parts[parts.length - 2];
    const repo = parts[parts.length - 1];

    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents`;

    const response = await axios.get(apiUrl);

    return response.data;

  } catch (error) {
    console.error(error.response?.data || error.message);
    throw new Error("Error fetching repo contents");
  }
};
export const getPackageJson = async (repoUrl) => {
  try {
    const parts = repoUrl.split("/").filter(Boolean);

    const owner = parts[parts.length - 2];
    const repo = parts[parts.length - 1];

    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/package.json`;

    const response = await axios.get(apiUrl);

    const content = Buffer.from(response.data.content, "base64").toString("utf-8");

    return JSON.parse(content);

  } catch (error) {
    console.error("No package.json found");
    return null;
  }
};
