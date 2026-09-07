import { pathToFileURL } from "node:url";

const API_ROOT = "https://api.cloudflare.com/client/v4";
const DEFAULT_DOMAIN = "portfolio.jimmychwang.com";
const DEFAULT_PROJECT = "portfolio-jcarlson-2026";

export function getCloudflareConfig(environment = process.env) {
  const accountId = environment.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = environment.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    throw new Error(
      "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required",
    );
  }

  return {
    accountId,
    apiToken,
    domain: DEFAULT_DOMAIN,
    project: DEFAULT_PROJECT,
  };
}

export function createDomainRequest(action, config) {
  if (action !== "add" && action !== "status") {
    throw new Error(`Unsupported Cloudflare domain action: ${action}`);
  }

  const projectPath = `${API_ROOT}/accounts/${encodeURIComponent(config.accountId)}/pages/projects/${encodeURIComponent(config.project)}/domains`;
  const url =
    action === "status"
      ? `${projectPath}/${encodeURIComponent(config.domain)}`
      : projectPath;
  const headers = {
    Authorization: `Bearer ${config.apiToken}`,
    "Content-Type": "application/json",
  };

  return {
    url,
    init: {
      method: action === "add" ? "POST" : "GET",
      headers,
      body:
        action === "add" ? JSON.stringify({ name: config.domain }) : undefined,
    },
  };
}

export function summarizeDomain(domain) {
  return {
    domain: domain.name,
    status: domain.status,
    certificateStatus: domain.validation_data?.status ?? null,
    verificationStatus: domain.verification_data?.status ?? null,
  };
}

async function run() {
  const action = process.argv[2];
  const config = getCloudflareConfig();
  const request = createDomainRequest(action, config);
  const response = await fetch(request.url, request.init);
  const payload = await response.json();

  if (!response.ok || !payload.success) {
    const details = Array.isArray(payload.errors)
      ? payload.errors
          .map(({ message }) => message)
          .filter(Boolean)
          .join("; ")
      : "Unknown Cloudflare API error";
    throw new Error(
      `Cloudflare domain request failed (${response.status}): ${details}`,
    );
  }

  console.log(JSON.stringify(summarizeDomain(payload.result), null, 2));
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMainModule) {
  await run();
}
