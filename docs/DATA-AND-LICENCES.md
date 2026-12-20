# Data and licences: the internal record

This file is for us. The public page (`/data-sources.html` and `/en/data-sources.html`) states only what we can support in public: the sources we take data from, the licences we are obliged to display, the attribution we show, and what we changed. Everything unresolved, every gap and every known defect lives here instead.

Last reviewed 20 December 2026.

## The public rule

- Every attribution we are obliged to display stays on the public page, word for word.
- The page never claims a licence we do not have, and never implies one. Where a source has no licence to name, the page names the source and stops.
- Open questions, gaps and defects do not appear on the public page. They appear below.

## Transport for Cairo (TfC): bus and microbus

- Publisher's page: https://data.transportforcairo.com/data/cairo/gtfs-for-public-road-transport/
  It reads: "Licence: Creative Commons Attribution 4.0. Credit: Transport for Cairo (TfC)." Its Info table gives Licence = Creative Commons Attribution 4.0, Attribution = Transport for Cairo (TfC), Former portal id = document 88, Features = 2,997.
- Machine-readable record: https://data.transportforcairo.com/catalog/cairo/gtfs-for-public-road-transport/collection.json — `"license": "CC-BY-4.0"`, providers = Transport for Cairo with roles producer, licensor, host.
- Citation the publisher asks for: "Transport for Cairo (TfC) (2026). [Cairo] GTFS for Public Road-Transport [Data set]. Transport for Cairo open data. https://data.transportforcairo.com/data/cairo/gtfs-for-public-road-transport/"
- The licence statement is on the publisher's pages, not inside the GTFS zip, which carries no licence file.
- Evidence: `docs/licences/evidence/2026-12-20/` holds the raw copies, screenshots, retrieval times and SHA-256 hashes, plus Wayback snapshots.

## The Mobility Database record: checked, not adopted

- Record mdb-3355 lists the same feed under CC-BY-NC-SA-2.0. The field is the catalogue's own: its page says the licence "was added by the Mobility Database team based on either 1) a submission authorized by the transit provider 2) review of the transit providers website", and its latest stored copy is 9 July 2026.
- The Mobility Database is a catalogue. It is not a party to the data and not a party to the licence. Our licence comes from TfC's own published terms.
- Decision: the catalogue record is recorded in the evidence folder and not adopted.

## Cairo Metro

- **Gap:** the stored metro file was generated from a multimodal handoff dataset that is not in the repository. Its source and licence are not documented, and that remains unresolved. This is why the public page names no publisher and no licence for the line and station list.
- Station coordinates: 83 of the 84 come from OpenStreetMap, so ODbL 1.0 applies to them, and the public page says so.
- **Open:** the ODbL review of those coordinates is not finished.

## Light Rail (LRT)

- Source of the station list and order: the operator's published station table (read 2026-12-07), the report of the trial service that began 2026-03-21, and the governorate page for the project.
- **No open data licence.** The public page therefore names no licence for this list and does not imply one.
- The data carries no line coordinates, so no segment is drawn.

## BRT

- 29 operating stations: the operator's phase 1 and phase 2 lists (27), plus Zahraa El Maadi and El Autostrad, which the project owner decided were operating on 2026-12-07 and which the operator's lists do not name. El Mansouria is declared and not operating, and is not in the data.
- **No open data licence.** The two owner-decided stations are an owner decision, not an operator statement and not a field measurement. That provenance sentence stays on the public page, because dropping it would attribute those stations to the operator.

## Monorail

- East Nile monorail: 22 stations from the operator's announcements; station coordinates from OpenStreetMap with the OSM node ids kept in `sources/monorail-osm-stations.json` in the app repository (read 2026-12-12). ODbL 1.0 applies to the coordinates.
- West Nile monorail: information only, not used in journey planning.

## OpenStreetMap

- Licence: ODbL 1.0. Attribution: "© OpenStreetMap contributors (ODbL)".
- Used for: metro and monorail station coordinates, the simplified map background, and the optional tile layer.
- **Open:** the ODbL review above.

## HDX COD-AB

- Licence: Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO). Publisher HDX (OCHA), original source CAPMAS. Names modified, boundaries simplified for display.

## Bus data vintage

- The bus data is a 2025 historical set and lines may have changed since. This caveat was on the public page and was removed on 20 December 2026 at the owner's instruction: the public page carries no defect notes. It stays here, and it stays in the site terms page.

## What the public page deliberately does not say

- That any source's licence is "open" or "unresolved".
- That a review is pending.
- That a file's provenance is undocumented.
- Any count we have not verified from the files themselves.
