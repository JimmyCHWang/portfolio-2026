import assert from "node:assert/strict";
import test from "node:test";

import {
  createDomainRequest,
  getCloudflareConfig,
  summarizeDomain,
} from "./cloudflare-domain.mjs";

const config = {
  accountId: "account-id",
  apiToken: "secret-token",
  domain: "portfolio.jimmychwang.com",
  project: "portfolio-jcarlson-2026",
};

test("getCloudflareConfig requires local credentials", () => {
  assert.throws(() => getCloudflareConfig({}), {
    message: "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required",
  });
});

test("getCloudflareConfig targets the configured portfolio project", () => {
  const result = getCloudflareConfig({
    CLOUDFLARE_ACCOUNT_ID: "account-id",
    CLOUDFLARE_API_TOKEN: "secret-token",
  });

  assert.equal(result.project, "portfolio-jcarlson-2026");
});

test("createDomainRequest builds an authenticated add-domain request", () => {
  const { url, init } = createDomainRequest("add", config);

  assert.equal(
    url,
    "https://api.cloudflare.com/client/v4/accounts/account-id/pages/projects/portfolio-jcarlson-2026/domains",
  );
  assert.equal(init.method, "POST");
  assert.equal(init.headers.Authorization, "Bearer secret-token");
  assert.equal(
    init.body,
    JSON.stringify({ name: "portfolio.jimmychwang.com" }),
  );
});

test("createDomainRequest builds a domain-specific status request", () => {
  const { url, init } = createDomainRequest("status", config);

  assert.equal(
    url,
    "https://api.cloudflare.com/client/v4/accounts/account-id/pages/projects/portfolio-jcarlson-2026/domains/portfolio.jimmychwang.com",
  );
  assert.equal(init.method, "GET");
  assert.equal(init.body, undefined);
});

test("summarizeDomain only exposes useful non-secret fields", () => {
  assert.deepEqual(
    summarizeDomain({
      name: "portfolio.jimmychwang.com",
      status: "active",
      verification_data: { status: "active" },
      validation_data: { status: "active" },
    }),
    {
      domain: "portfolio.jimmychwang.com",
      status: "active",
      certificateStatus: "active",
      verificationStatus: "active",
    },
  );
});
