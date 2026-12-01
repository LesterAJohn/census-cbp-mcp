# County and ZIP Code Business Patterns API Coverage

Official catalog snapshots cover 1986 through 2023.
63/63 selected callable GET datasets are implemented (100%).

The CBP documentation lists 1986-2023. ZBP appears as an available official catalog dataset for 1994-2018; CBP is available for all 38 vintages.

## Provenance

- 1986: [official catalog](https://api.census.gov/data/1986.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1987: [official catalog](https://api.census.gov/data/1987.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1988: [official catalog](https://api.census.gov/data/1988.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1989: [official catalog](https://api.census.gov/data/1989.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1990: [official catalog](https://api.census.gov/data/1990.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1991: [official catalog](https://api.census.gov/data/1991.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1992: [official catalog](https://api.census.gov/data/1992.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1993: [official catalog](https://api.census.gov/data/1993.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1994: [official catalog](https://api.census.gov/data/1994.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1995: [official catalog](https://api.census.gov/data/1995.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1996: [official catalog](https://api.census.gov/data/1996.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1997: [official catalog](https://api.census.gov/data/1997.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1998: [official catalog](https://api.census.gov/data/1998.json) (retrieved 2026-12-01T08:53:00.000Z)
- 1999: [official catalog](https://api.census.gov/data/1999.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2000: [official catalog](https://api.census.gov/data/2000.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2001: [official catalog](https://api.census.gov/data/2001.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2002: [official catalog](https://api.census.gov/data/2002.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2003: [official catalog](https://api.census.gov/data/2003.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2004: [official catalog](https://api.census.gov/data/2004.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2005: [official catalog](https://api.census.gov/data/2005.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2006: [official catalog](https://api.census.gov/data/2006.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2007: [official catalog](https://api.census.gov/data/2007.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2008: [official catalog](https://api.census.gov/data/2008.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2009: [official catalog](https://api.census.gov/data/2009.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2010: [official catalog](https://api.census.gov/data/2010.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2011: [official catalog](https://api.census.gov/data/2011.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2012: [official catalog](https://api.census.gov/data/2012.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2013: [official catalog](https://api.census.gov/data/2013.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2014: [official catalog](https://api.census.gov/data/2014.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2015: [official catalog](https://api.census.gov/data/2015.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2016: [official catalog](https://api.census.gov/data/2016.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2017: [official catalog](https://api.census.gov/data/2017.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2018: [official catalog](https://api.census.gov/data/2018.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2019: [official catalog](https://api.census.gov/data/2019.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2020: [official catalog](https://api.census.gov/data/2020.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2021: [official catalog](https://api.census.gov/data/2021.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2022: [official catalog](https://api.census.gov/data/2022.json) (retrieved 2026-12-01T08:53:00.000Z)
- 2023: [official catalog](https://api.census.gov/data/2023.json) (retrieved 2026-12-01T08:53:00.000Z)

All normalized records are reproducibly sourced from the committed snapshot at `inventory/sources/cbp-catalog-snapshots.json`.

Dataset fields, predicates, and responses are not inferred here; each query delegates validation to the selected official dataset metadata and the Census API.

## Tool Mapping

| Year | Dataset | Method / path | MCP tool | Status |
| --- | --- | --- | --- | --- |
| 1986 | cbp | `GET /1986/cbp` | `census_1986_cbp_query` | implemented |
| 1987 | cbp | `GET /1987/cbp` | `census_1987_cbp_query` | implemented |
| 1988 | cbp | `GET /1988/cbp` | `census_1988_cbp_query` | implemented |
| 1989 | cbp | `GET /1989/cbp` | `census_1989_cbp_query` | implemented |
| 1990 | cbp | `GET /1990/cbp` | `census_1990_cbp_query` | implemented |
| 1991 | cbp | `GET /1991/cbp` | `census_1991_cbp_query` | implemented |
| 1992 | cbp | `GET /1992/cbp` | `census_1992_cbp_query` | implemented |
| 1993 | cbp | `GET /1993/cbp` | `census_1993_cbp_query` | implemented |
| 1994 | cbp | `GET /1994/cbp` | `census_1994_cbp_query` | implemented |
| 1994 | zbp | `GET /1994/zbp` | `census_1994_zbp_query` | implemented |
| 1995 | cbp | `GET /1995/cbp` | `census_1995_cbp_query` | implemented |
| 1995 | zbp | `GET /1995/zbp` | `census_1995_zbp_query` | implemented |
| 1996 | cbp | `GET /1996/cbp` | `census_1996_cbp_query` | implemented |
| 1996 | zbp | `GET /1996/zbp` | `census_1996_zbp_query` | implemented |
| 1997 | cbp | `GET /1997/cbp` | `census_1997_cbp_query` | implemented |
| 1997 | zbp | `GET /1997/zbp` | `census_1997_zbp_query` | implemented |
| 1998 | cbp | `GET /1998/cbp` | `census_1998_cbp_query` | implemented |
| 1998 | zbp | `GET /1998/zbp` | `census_1998_zbp_query` | implemented |
| 1999 | cbp | `GET /1999/cbp` | `census_1999_cbp_query` | implemented |
| 1999 | zbp | `GET /1999/zbp` | `census_1999_zbp_query` | implemented |
| 2000 | cbp | `GET /2000/cbp` | `census_2000_cbp_query` | implemented |
| 2000 | zbp | `GET /2000/zbp` | `census_2000_zbp_query` | implemented |
| 2001 | cbp | `GET /2001/cbp` | `census_2001_cbp_query` | implemented |
| 2001 | zbp | `GET /2001/zbp` | `census_2001_zbp_query` | implemented |
| 2002 | cbp | `GET /2002/cbp` | `census_2002_cbp_query` | implemented |
| 2002 | zbp | `GET /2002/zbp` | `census_2002_zbp_query` | implemented |
| 2003 | cbp | `GET /2003/cbp` | `census_2003_cbp_query` | implemented |
| 2003 | zbp | `GET /2003/zbp` | `census_2003_zbp_query` | implemented |
| 2004 | cbp | `GET /2004/cbp` | `census_2004_cbp_query` | implemented |
| 2004 | zbp | `GET /2004/zbp` | `census_2004_zbp_query` | implemented |
| 2005 | cbp | `GET /2005/cbp` | `census_2005_cbp_query` | implemented |
| 2005 | zbp | `GET /2005/zbp` | `census_2005_zbp_query` | implemented |
| 2006 | cbp | `GET /2006/cbp` | `census_2006_cbp_query` | implemented |
| 2006 | zbp | `GET /2006/zbp` | `census_2006_zbp_query` | implemented |
| 2007 | cbp | `GET /2007/cbp` | `census_2007_cbp_query` | implemented |
| 2007 | zbp | `GET /2007/zbp` | `census_2007_zbp_query` | implemented |
| 2008 | cbp | `GET /2008/cbp` | `census_2008_cbp_query` | implemented |
| 2008 | zbp | `GET /2008/zbp` | `census_2008_zbp_query` | implemented |
| 2009 | cbp | `GET /2009/cbp` | `census_2009_cbp_query` | implemented |
| 2009 | zbp | `GET /2009/zbp` | `census_2009_zbp_query` | implemented |
| 2010 | cbp | `GET /2010/cbp` | `census_2010_cbp_query` | implemented |
| 2010 | zbp | `GET /2010/zbp` | `census_2010_zbp_query` | implemented |
| 2011 | cbp | `GET /2011/cbp` | `census_2011_cbp_query` | implemented |
| 2011 | zbp | `GET /2011/zbp` | `census_2011_zbp_query` | implemented |
| 2012 | cbp | `GET /2012/cbp` | `census_2012_cbp_query` | implemented |
| 2012 | zbp | `GET /2012/zbp` | `census_2012_zbp_query` | implemented |
| 2013 | cbp | `GET /2013/cbp` | `census_2013_cbp_query` | implemented |
| 2013 | zbp | `GET /2013/zbp` | `census_2013_zbp_query` | implemented |
| 2014 | cbp | `GET /2014/cbp` | `census_2014_cbp_query` | implemented |
| 2014 | zbp | `GET /2014/zbp` | `census_2014_zbp_query` | implemented |
| 2015 | cbp | `GET /2015/cbp` | `census_2015_cbp_query` | implemented |
| 2015 | zbp | `GET /2015/zbp` | `census_2015_zbp_query` | implemented |
| 2016 | cbp | `GET /2016/cbp` | `census_2016_cbp_query` | implemented |
| 2016 | zbp | `GET /2016/zbp` | `census_2016_zbp_query` | implemented |
| 2017 | cbp | `GET /2017/cbp` | `census_2017_cbp_query` | implemented |
| 2017 | zbp | `GET /2017/zbp` | `census_2017_zbp_query` | implemented |
| 2018 | cbp | `GET /2018/cbp` | `census_2018_cbp_query` | implemented |
| 2018 | zbp | `GET /2018/zbp` | `census_2018_zbp_query` | implemented |
| 2019 | cbp | `GET /2019/cbp` | `census_2019_cbp_query` | implemented |
| 2020 | cbp | `GET /2020/cbp` | `census_2020_cbp_query` | implemented |
| 2021 | cbp | `GET /2021/cbp` | `census_2021_cbp_query` | implemented |
| 2022 | cbp | `GET /2022/cbp` | `census_2022_cbp_query` | implemented |
| 2023 | cbp | `GET /2023/cbp` | `census_2023_cbp_query` | implemented |

## Additional Read-Only Tools

- `census_list_datasets`: list the committed CBP/ZBP inventory.
- `census_dataset_variables`, `census_dataset_geography`, `census_dataset_groups`, and `census_dataset_examples`: fetch official metadata for an inventoried dataset.
- `census_query_dataset`: query an inventoried dataset by year/path without using a generated convenience name.

No documented callable CBP/ZBP dataset is omitted. Dataset-specific variables and geographies resolve from each catalog record's official metadata URLs.
