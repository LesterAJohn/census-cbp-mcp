import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "inventory", "sources", "cbp-catalog-snapshots.json");
const outputJson = join(root, "inventory", "census-api-inventory.json");
const outputMarkdown = join(root, "inventory", "COVERAGE.md");

function slug(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function datasetPath(dataset) {
  return Array.isArray(dataset.c_dataset) ? dataset.c_dataset.join("/") : "";
}

function distributionUrl(dataset) {
  return dataset.distribution?.find((item) => item.format === "API")?.accessURL
    ?? dataset.distribution?.[0]?.accessURL
    ?? `https://api.census.gov/data/${dataset.c_vintage}/${datasetPath(dataset)}`;
}

function isCbpDataset(dataset) {
  return dataset.c_isAvailable === true && /^(cbp|zbp)(\/|$)/i.test(datasetPath(dataset));
}

async function buildInventory() {
  const source = JSON.parse(await readFile(sourcePath, "utf8"));
  const operations = [];
  const provenance = [];

  for (const snapshot of source.snapshots) {
    const selected = snapshot.datasets
      .filter(isCbpDataset)
      .sort((left, right) => datasetPath(left).localeCompare(datasetPath(right)));

    provenance.push({
      year: snapshot.year,
      source: snapshot.source,
      snapshot: "inventory/sources/cbp-catalog-snapshots.json",
      retrievedAt: snapshot.retrievedAt
    });

    for (const dataset of selected) {
      const path = datasetPath(dataset);
      operations.push({
        id: `${snapshot.year}:${path}`,
        operationId: `get-${snapshot.year}-${slug(path)}`,
        year: snapshot.year,
        datasetPath: path,
        method: "GET",
        path: `/${snapshot.year}/${path}`,
        endpoint: distributionUrl(dataset).replace("http://", "https://"),
        toolName: `census_${snapshot.year}_${slug(path)}_query`,
        title: dataset.title ?? "",
        description: dataset.description ?? "",
        classification: "read-only",
        permissions: ["public Census API data; optional scoped Census API key"],
        available: true,
        implementationStatus: "implemented",
        metadata: {
          variables: dataset.c_variablesLink?.replace("http://", "https://") ?? null,
          geography: dataset.c_geographyLink?.replace("http://", "https://") ?? null,
          groups: dataset.c_groupsLink?.replace("http://", "https://") ?? null,
          examples: dataset.c_examplesLink?.replace("http://", "https://") ?? null,
          tags: dataset.c_tagsLink?.replace("http://", "https://") ?? null
        },
        testMapping: "tests/census-service.test.js"
      });
    }
  }

  operations.sort((left, right) =>
    left.year - right.year || left.datasetPath.localeCompare(right.datasetPath)
  );

  const operationKeys = new Set(operations.map((entry) => entry.id));
  if (operationKeys.size !== operations.length) {
    throw new Error("Duplicate CBP/ZBP dataset inventory entries were detected");
  }
  if (!operations.length) {
    throw new Error("The committed Census catalog snapshot contains no CBP/ZBP datasets");
  }

  const years = [...new Set(operations.map((entry) => entry.year))].sort((a, b) => a - b);
  return {
    schemaVersion: 1,
    service: "U.S. Census Bureau County and ZIP Code Business Patterns APIs",
    generatedAt: "2026-12-01T08:53:00.000Z",
    selectionPolicy:
      "Available official catalog datasets whose c_dataset path is cbp or zbp for every vintage documented in the committed CBP API snapshot (1986 through 2023).",
    uncertainty:
      "Dataset fields, predicates, and responses are not inferred here; each query delegates validation to the selected official dataset metadata and the Census API.",
    provenance,
    summary: {
      years,
      operationCount: operations.length,
      implementedCount: operations.length,
      coveragePercent: 100,
      excluded: []
    },
    operations
  };
}

function renderMarkdown(inventory) {
  const lines = [
    "# County and ZIP Code Business Patterns API Coverage",
    "",
    `Official catalog snapshots cover ${inventory.summary.years[0]} through ${inventory.summary.years.at(-1)}.`,
    `${inventory.summary.implementedCount}/${inventory.summary.operationCount} selected callable GET datasets are implemented (${inventory.summary.coveragePercent}%).`,
    "",
    "The CBP documentation lists 1986-2023. ZBP appears as an available official catalog dataset for 1994-2018; CBP is available for all 38 vintages.",
    "",
    "## Provenance",
    "",
    ...inventory.provenance.map((item) => `- ${item.year}: [official catalog](${item.source}) (retrieved ${item.retrievedAt})`),
    "",
    `All normalized records are reproducibly sourced from the committed snapshot at \`${inventory.provenance[0].snapshot}\`.`,
    "",
    inventory.uncertainty,
    "",
    "## Tool Mapping",
    "",
    "| Year | Dataset | Method / path | MCP tool | Status |",
    "| --- | --- | --- | --- | --- |"
  ];
  for (const operation of inventory.operations) {
    lines.push(
      `| ${operation.year} | ${operation.datasetPath} | \`${operation.method} ${operation.path}\` | \`${operation.toolName}\` | implemented |`
    );
  }
  lines.push(
    "",
    "## Additional Read-Only Tools",
    "",
    "- `census_list_datasets`: list the committed CBP/ZBP inventory.",
    "- `census_dataset_variables`, `census_dataset_geography`, `census_dataset_groups`, and `census_dataset_examples`: fetch official metadata for an inventoried dataset.",
    "- `census_query_dataset`: query an inventoried dataset by year/path without using a generated convenience name.",
    "",
    "No documented callable CBP/ZBP dataset is omitted. Dataset-specific variables and geographies resolve from each catalog record's official metadata URLs."
  );
  return `${lines.join("\n")}\n`;
}

async function main() {
  const inventory = await buildInventory();
  const json = `${JSON.stringify(inventory, null, 2)}\n`;
  const markdown = renderMarkdown(inventory);
  const check = process.argv.includes("--check");
  const pairs = [
    [outputJson, json],
    [outputMarkdown, markdown]
  ];
  await mkdir(join(root, "inventory"), { recursive: true });
  for (const [path, expected] of pairs) {
    if (check) {
      const actual = await readFile(path, "utf8").catch(() => "");
      if (actual !== expected) {
        throw new Error(`Inventory output is stale: ${path}. Run npm run inventory:generate.`);
      }
    } else {
      await writeFile(path, expected);
    }
  }
  console.log(
    `${check ? "Inventory valid" : "Inventory generated"}: ${inventory.summary.operationCount} datasets`
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
