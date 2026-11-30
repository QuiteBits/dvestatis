import { createAppAuth } from "@octokit/auth-app";

let cachedToken = null;
let tokenExpiresAt = 0;

function normalizePrivateKey(value) {
  if (!value) return "";
  return value.replace(/\\n/g, "\n").trim();
}

async function createInstallationToken() {
  const appId = process.env.GITHUB_APP_ID;
  const installationId = process.env.GITHUB_INSTALLATION_ID;
  const privateKey = normalizePrivateKey(process.env.GITHUB_PRIVATE_KEY);

  if (!appId || !installationId || !privateKey) return null;

  try {
    const auth = createAppAuth({ appId, privateKey });
    const installationAuth = await auth({
      type: "installation",
      installationId: Number(installationId),
    });

    cachedToken = installationAuth.token;
    tokenExpiresAt =
      Date.parse(installationAuth.expiresAt) - 60_000 || Date.now() + 3_600_000;

    return cachedToken;
  } catch (error) {
    console.warn(
      "[DEVSTATIS] GitHub App token unavailable:",
      error.message
    );
    return null;
  }
}

export async function getGitHubToken() {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }

  const installationToken = await createInstallationToken();

  if (installationToken) return installationToken;

  const fallbackToken = process.env.GITHUB_TOKEN?.trim();

  if (fallbackToken) {
    cachedToken = fallbackToken;
    tokenExpiresAt = Date.now() + 3_600_000;
    return fallbackToken;
  }

  return null;
}
