# census-cbp API documentation

Official API documentation snapshots, where retrieval succeeded, are stored in `docs/`.
The root repository contains the MCP implementation generated from these official references.

Retrieval checked: 2026-11-07

## Official sources

- [CBP API documentation](https://www.census.gov/data/developers/data-sets/cbp-zbp/cbp-api.html)
- [Census API user guide](https://www.census.gov/data/developers/guidance/api-user-guide.html)

## Retrieved files

- [`docs/cbp-api-documentation.html`](docs/cbp-api-documentation.html)
- [`docs/census-api-user-guide.html`](docs/census-api-user-guide.html)

## Implemented inventory

- 38 County Business Patterns vintages: 1986-2023
- 25 ZIP Code Business Patterns vintages: 1994-2018
- 63 dedicated read-only MCP query tools

The reproducible normalized inventory is stored under `inventory/`; official catalog
records retrieved from the Census Data API are committed in
`inventory/sources/cbp-catalog-snapshots.json`.
