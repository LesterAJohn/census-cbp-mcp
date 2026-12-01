import assert from "node:assert/strict";
import test from "node:test";
import { createMcpServer } from "../src/mcp/server.js";

function setEnv(updates) {
  const previous = {};
  for (const [key, value] of Object.entries(updates)) {
    previous[key] = process.env[key];
    value === undefined ? delete process.env[key] : process.env[key] = String(value);
  }
  return () => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };
}

function createClient() {
  const calls = { query: 0, metadata: 0, setCredential: 0 };
  const datasets = [{
    id: "2023:cbp",
    year: 2023,
    datasetPath: "cbp",
    path: "/2023/cbp",
    toolName: "census_2023_cbp_query",
    title: "2022 test dataset",
    description: "test"
  }];
  return {
    calls,
    client: {
      getConnectionInfo: () => ({ baseUrl: "https://api.census.gov/data", authMode: "vault-api-key" }),
      listDatasets: () => datasets,
      listKnownEndpoints: () => [{ method: "GET", path: "/2023/cbp" }],
      healthCheck: async () => ({ status: 200 }),
      queryDataset: async (args) => (calls.query += 1, { args, rows: [] }),
      getMetadata: async (args) => (calls.metadata += 1, { variables: {}, args }),
      getCredentialInfo: async () => ({ configured: false }),
      setCredential: async () => (calls.setCredential += 1, { configured: true, fingerprint: "deadbeef0000" }),
      deleteCredential: async () => ({ configured: false }),
      request: async (args) => ({ ...args, status: 200 })
    }
  };
}

async function invoke(server, name, args = {}) {
  const tool = server._registeredTools[name];
  assert.ok(tool, `missing tool ${name}`);
  const result = await tool.handler(args);
  return { result, payload: JSON.parse(result.content[0].text) };
}

test("Census dataset tools are registered and read-only queries succeed", async () => {
  const { client, calls } = createClient();
  const server = createMcpServer({ name: "census-cbp-mcp", version: "0.1.0", serviceClient: client });
  const generated = await invoke(server, "census_2023_cbp_query", {
    get: ["ESTAB", "EMP"],
    predicates: { for: "state:06", NAICS2017: "72" }
  });
  assert.equal(generated.payload.ok, true);
  assert.equal(calls.query, 1);
  const generic = await invoke(server, "service_api_request", {
    method: "POST", path: "/2023/cbp"
  });
  assert.equal(generic.result.isError, true);
  assert.equal(generic.payload.status, 405);
});

test("Census credential mutations require configured admin authorization", async () => {
  const restore = setEnv({ MCP_ADMIN_AUTH_KEY: "super-secret", MCP_AUTHZ_MODE: "admin-key" });
  try {
    const { client, calls } = createClient();
    const server = createMcpServer({ name: "census-cbp-mcp", version: "0.1.0", serviceClient: client });
    const unauthorized = await invoke(server, "census_credential_set", { apiKey: "abcdefghijklmnop" });
    assert.equal(unauthorized.payload.status, 401);
    assert.equal(calls.setCredential, 0);
    const authorized = await invoke(server, "census_credential_set", {
      apiKey: "abcdefghijklmnop", authorizationKey: "super-secret"
    });
    assert.equal(authorized.payload.data.configured, true);
    assert.equal(calls.setCredential, 1);
    assert.equal(JSON.stringify(authorized.payload).includes("abcdefghijklmnop"), false);
  } finally {
    restore();
  }
});

test("query suggestion recommends official metadata and query tools", async () => {
  const { client } = createClient();
  const server = createMcpServer({ name: "census-cbp-mcp", version: "0.1.0", serviceClient: client });
  const { payload } = await invoke(server, "service_query_suggestion", {
    intent: "discover variables then query cbp", operationType: "metadata"
  });
  const names = payload.data.recommendedOrder.map((entry) => entry.tool);
  assert.ok(names.includes("census_dataset_variables"));
  assert.ok(payload.data.toolSchemas.some((entry) => entry.name === "census_2023_cbp_query"));
});
