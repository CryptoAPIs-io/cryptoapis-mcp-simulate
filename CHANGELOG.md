# @cryptoapis-io/mcp-simulate

## 0.5.2

### Patch Changes

- Updated dependencies [477b166]
- Updated dependencies [477b166]
- Updated dependencies [477b166]
  - @cryptoapis-io/mcp-shared@0.6.0

## 0.5.1

### Patch Changes

- Amount descriptions now state the unit the REST API applies: `simulate_evm` `value` and the `dry-run-transaction` prompt `value` are whole ETH (not wei); `gasPrice` stays in wei. No value sent by a tool changes.

## 0.5.0

### Minor Changes

- 59200e2: Every tool now has a title and MCP tool annotations (readOnlyHint, destructiveHint, idempotentHint, openWorldHint), so clients can tell read tools from writes and ask before a delete or a broadcast. mcp-shared exports the presets: READ_ONLY_TOOL, WRITE_TOOL, DESTRUCTIVE_TOOL, LOCAL_READ_ONLY_TOOL.

### Patch Changes

- Updated dependencies [59200e2]
  - @cryptoapis-io/mcp-shared@0.5.0

## 0.4.0

### Minor Changes

- 3167621: Security: the HTTP transport no longer serves unauthenticated callers with the operator's API key.

  Before, `--transport http --api-key <key>` listened on `0.0.0.0` and never authenticated the caller, so anyone who could reach the port could call every tool on the operator's key: spend their credits, and create, deactivate or delete their blockchain-event webhooks and HD-wallet syncs.

  - HTTP mode now listens on `127.0.0.1` by default, with DNS rebinding protection (Host header check).
  - Listening on a non-loopback address (`--host 0.0.0.0`) with a startup API key requires an auth token (`MCP_AUTH_TOKEN` or `--auth-token`); callers send `Authorization: Bearer <token>`. Without one the server refuses to start.
  - New `--allowed-hosts` restricts the Host header on non-loopback binds.
  - Per-request key mode (no startup key) now rejects requests without an `x-api-key` header with 401.
  - Stateful HTTP mode keeps one session per client; previously only the first client could ever connect.

  Breaking: clients connecting from another machine or container must now start the server with `--host 0.0.0.0` and an auth token. Reported by Syed Anas Mohiuddin.

### Patch Changes

- Updated dependencies [3167621]
  - @cryptoapis-io/mcp-shared@0.4.0

## 0.3.1

### Patch Changes

- c30c9b1: Fix `simulate_evm`: remove the misleading `blockchain` parameter and narrow `network`.

  The underlying OpenAPI endpoint's path is literally `/simulate-transactions/evm/ethereum/{network}` — Ethereum-only, not a `{blockchain}` template. The tool schema previously exposed a 9-chain `blockchain` enum (ethereum, ethereum-classic, binance-smart-chain, tron, polygon, avalanche, arbitrum, base, optimism) that was validated, logged, and then silently discarded — a call with `blockchain: "polygon"` was actually simulating on Ethereum the whole time, with no error or warning.

  `network` is narrowed from a 7-value enum to the two the endpoint actually supports: `mainnet`, `sepolia`.

  `mcp-shared`'s `system_info` simulate product-availability data corrected to match (Ethereum-only).

- Updated dependencies [068b206]
- Updated dependencies [c30c9b1]
  - @cryptoapis-io/mcp-shared@0.3.2

## 0.3.0

### Minor Changes

- Add MCP logging, resources, and prompts across all packages. Add debug-level tool call logging, replace console.error with McpLogger, remove .refine() from schemas for MCP client compatibility, and fix supply-chain vulnerabilities.

### Patch Changes

- Updated dependencies
  - @cryptoapis-io/mcp-shared@0.3.0

## 0.2.3

### Patch Changes

- Fix supply-chain vulnerabilities: update @modelcontextprotocol/sdk to ^1.27.1, express to ^4.22.1, add security warning to signer tool descriptions
- Updated dependencies
  - @cryptoapis-io/mcp-shared@0.2.3

## 0.2.2

### Patch Changes

- Add MCP Registry metadata (mcpName, server.json)
- Updated dependencies
  - @cryptoapis-io/mcp-shared@0.2.2

## 0.2.1

### Patch Changes

- Rename Hosted MCP Server to Remote MCP Server in documentation
- Updated dependencies
  - @cryptoapis-io/mcp-shared@0.2.1

## 0.2.0

### Minor Changes

- Add User-Agent and x-source headers to identify MCP traffic

### Patch Changes

- Updated dependencies
  - @cryptoapis-io/mcp-shared@0.2.0
