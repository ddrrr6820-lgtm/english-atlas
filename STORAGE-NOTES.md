# Storage upgrade (development)

- IndexedDB schema 2: `library` revision marker, `sections` per part and top-level metadata, `media` binary blobs. Migration from v1 snapshot commits all new records and removes old record in the same transaction. JSON exports remain self-contained.
- Identical canonical data URLs share one image record. Unused media records are removed only in the committing transaction, including references from trash/history/scenes. Noncanonical encodings are retained inline. In-memory data still uses data URLs; each save still scans sections; incremental writes are per section, not per node.
- Revision checks reject stale-window writes. No-op commits do not advance revision. User must export stale-window changes and reopen before merging.
- Minimap geometry is cached, with a sampled preview for large maps. Main canvas still renders all visible (unfolded) nodes; viewport virtualization is not implemented.
- Tests: Chromium UI, 1200 flat nodes rendered, simulated transaction migration/dedup/section writes/rehydration/conflict/rollback/cleanup; inline, learning, canvas and PWA UI regression tests passed. Real origin navigation blocked by environment policy; native IndexedDB migration, persistence, multi-tab coordination, PWA offline restart and Android device tests remain required.
