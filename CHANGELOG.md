# Changelog

## [0.1.2] - 2026-12-19

### Added

- Address book: a page to add, edit and delete saved addresses (label and address), kept separately for each network.
- Send page: pick a recipient from the address book, and an offer to save a new recipient after a successful send.
- Console page: running totals of RPC requests sent, responses received, requests waiting and requests left without a response.

### Changed

- The sidebar is now a floating panel with rounded corners.
- Node status (sync, blocks, last block, difficulty, mempool, peers, network and version) moved from the sidebar to a floating status bar at the bottom, with an icon for each item.
- Home page: more compact balance cards, so the five most recent transactions fit the default window without scrolling.
- Fewer background RPC requests: `getblockchaininfo` runs every 3 seconds and `getnetworkinfo` every 15 seconds, instead of every second.
- The Navio daemon is started with `-rpcworkqueue=256` (was 64) and `-rpcthreads=16` (was the default of 4). The manual start command shows the same options.
- Clear Settings no longer removes everything stored by the app: the address book is kept.

### Fixed

- Background status requests no longer pile up when the node is slow or not responding.
- Long pages, such as Wallets, scroll inside the content area instead of moving the whole window.

### Removed

- Trade and Assets links from the sidebar.
