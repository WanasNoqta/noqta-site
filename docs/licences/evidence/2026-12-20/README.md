# Licence evidence, 20 December 2026

Dated record of what the publishers said about the Cairo road-transport GTFS that Noqta ships, and what a third-party catalogue says about the same feed. Kept so that a later reader can check the licence position without depending on a page that may have changed.

All times are UTC and Cairo local time (EET, UTC+2) on 20 December 2026. Every file in this folder was saved from the live URL named below; nothing was edited after saving.

## What is here

| File | What it is | Source URL | Retrieved (UTC) | Retrieved (EET) | HTTP | Bytes | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tfc-licence-page-2026-12-20.html` | Transport for Cairo (TfC) dataset page for the Cairo road-transport GTFS, raw HTML as served | https://data.transportforcairo.com/data/cairo/gtfs-for-public-road-transport/ | 2026-12-20T09:26:35Z | 11:26:35 | 200 | 8,385 | `08e16eefe5807a88a82ad8d97acf226d4c2df474951525a6b8aab92bfe5b7637` |
| `tfc-stac-collection-2026-12-20.json` | The same dataset's STAC record, raw JSON as served | https://data.transportforcairo.com/catalog/cairo/gtfs-for-public-road-transport/collection.json | 2026-12-20T09:26:35Z | 11:26:35 | 200 | 5,119 | `7fdc6d6b02a4779ca9822229cb59201bec60920788d9efba1ddf9c830bff9097` |
| `mobilitydatabase-mdb-3355-2026-12-20.html` | Mobility Database record mdb-3355 for the same feed, raw HTML as served. **Third-party record, not a statement by TfC** | https://mobilitydatabase.org/feeds/mdb-3355 (canonical: https://mobilitydatabase.org/feeds/gtfs/mdb-3355) | 2026-12-20T09:26:46Z | 11:26:46 | 200 | 442,746 | `35f6dc636f91d3e7e24532217ad8328f047b4b2b6197330a76e1058e8f272a81` |
| `screenshot-tfc-licence-page-top.png` | Screenshot of the TfC page: title, publisher, description, and the Download/Info/Data tabs | as above | 2026-12-20T09:29:39Z | 11:29:39 | | 90,957 | `9bcd06659ed7903b489f711b4ff1c819a8f26ccdfa87fa3f746902022eb02d7f` |
| `screenshot-tfc-licence-page-info-licence.png` | Screenshot of the TfC page's Info tab: Place, Features 2,997, Geometry, **Licence: Creative Commons Attribution 4.0**, **Attribution: Transport for Cairo (TfC)** | as above | 2026-12-20T09:29:49Z | 11:29:49 | | 414,759 | `bad87024b83588794778ee5e93acae0c9e92ab69631daa84eb9a55a446ff7256` |
| `screenshot-mobilitydatabase-mdb-3355-top.png` | Screenshot of the Mobility Database record: "Agyad +8 others", Official Feed, agency list | as above | 2026-12-20T09:29:55Z | 11:29:55 | | 192,592 | `c9b588c3e1fa6053d69b018230260279136f5379f664d99cd969a504c69baca4` |
| `screenshot-mobilitydatabase-mdb-3355-licence.png` | Screenshot of the Mobility Database record: **License CC-BY-NC-SA-2.0** with its link, and the Dataset History row **Latest: Thu Jul 09 2026** | as above | 2026-12-20T09:29:58Z | 11:29:58 | | 153,390 | `ea31c5ea1dc910541b4fb1815377e0f5bee3c45c1e05d9c3629d5973ab708ea3` |

`quotes.txt` holds the exact strings read out of these files, with the element each one came from.

## Wayback Machine

| Target | Snapshot | Result |
| --- | --- | --- |
| TfC dataset page | https://web.archive.org/web/20261220092813/https://data.transportforcairo.com/data/cairo/gtfs-for-public-road-transport/ | Accepted. The snapshot contains the text "Creative Commons Attribution 4.0". |
| TfC STAC record | https://web.archive.org/web/20261220092834/https://data.transportforcairo.com/catalog/cairo/gtfs-for-public-road-transport/collection.json | Accepted. The snapshot contains `CC-BY-4.0`. |
| Mobility Database record | https://web.archive.org/web/20261220092849/https://mobilitydatabase.org/feeds/gtfs/mdb-3355 | Accepted, but the capture is a 4,628-byte application shell: the licence and download rows are drawn by the page's own JavaScript after load, so the snapshot does not show them. The local HTML copy and the two screenshots above are the usable record for this page. |

Each snapshot was read back after saving and checked for the string it is meant to preserve.

## The position these files record

- TfC publishes the Cairo road-transport GTFS under **Creative Commons Attribution 4.0** (CC BY 4.0), with credit to "Transport for Cairo (TfC)". The statement is on the dataset page, in the page's licence sentence and in its Info table, and it is machine-readable in the STAC record as `"license": "CC-BY-4.0"` with `providers` roles `producer`, `licensor`, `host` all naming Transport for Cairo.
- The page identifies itself as the former portal id **document 88**, which is the same record the Mobility Database lists as **mdb-3355**.
- The Mobility Database record for mdb-3355 states **CC-BY-NC-SA-2.0**. That is the catalogue's own field, and the record says so: the licence was "added by the Mobility Database team based on either 1) a submission authorized by the transit provider 2) review of the transit providers website". Its latest stored copy is **Thu Jul 09 2026**, so it also lags the publisher's current feed.
- Where the two disagree, this archive records both and treats the publisher's own statement as the licence that governs the data. The catalogue record is kept here as a conflicting third-party record, not as evidence of TfC's terms.

## Limits of this record

- The licence statement is on the publisher's pages. It is not inside the GTFS zip itself, which carries no licence file.
- These files record what the pages said on 20 December 2026. They are not legal advice, and they do not settle any question a court or counsel would settle.
- The Mobility Database page is reproduced here only so its licence field can be identified and checked against its own URL and capture date. Nothing in it is adopted as Noqta's position.
- The raw copies are kept for evidence. The TfC page content is TfC's, published under CC BY 4.0 with credit to Transport for Cairo (TfC); the Mobility Database page is reproduced for identification of the record, with its URL and retrieval time stated above.
