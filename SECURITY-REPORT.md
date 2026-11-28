# GNX Genie 3.0 Security Report

Assessment date: 2026-11-28
Scope: local source tree, local development server configuration, and packaged Windows application. No external systems or devices were scanned.

## Findings

| ID | Finding | Severity | Evidence | Fix / result |
|---|---|---:|---|---|
| S-01 | Development preview is served over HTTPS | Info | `vite.config.ts` enables `@vitejs/plugin-basic-ssl`; Electron accepts certificates only for loopback in development. | Retained. The development certificate is self-signed and intended for trusted local use only. |
| S-02 | LAN preview is reachable without an application login if Basic Auth is bypassed | Medium | Vite binds to `0.0.0.0`; a middleware requires Basic Auth for non-loopback requests and bypasses loopback only. | Retained. Keep the server on trusted networks and do not port-forward it. Live LAN retest was not performed in this pass. |
| S-03 | No Private-profile firewall rule was created | Low | Creating a Windows firewall rule requires elevation. | No rule was created. Public-profile exposure was not enabled. |
| S-04 | Build-time dependency advisories | Moderate | `npm audit` reports six moderate `minimatch` advisories through `electron-builder` dependencies. | No high or critical findings. The suggested `--force` remediation downgrades the builder to a breaking version, so it was not applied. |
| S-05 | Renderer isolation and IPC trust boundary | Info | `electron/main.cjs` uses `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, and rejects IPC from any frame that is not the trusted application window. | Retained. Packaged builds load only the local `dist/index.html`; development accepts only HTTPS loopback on port 5174. |
| S-06 | Cloud API keys could be stored insecurely | High (if unmitigated) | `electron/ai.cjs` encrypts keys with Electron `safeStorage` and refuses to save a key when OS encryption is unavailable. Tests verify keys are never written as plaintext. | Mitigated and covered by automated tests. |
| S-07 | Computer control is powerful | High (if unmitigated) | Access requires a native approval dialog per session. Actions are allowlisted, coordinates and text length are bounded, and every IPC call re-validates the renderer. | Mitigated for the implemented actions. Review the allowlists before expanding them. |
| S-08 | Display profile is local convenience data, not authentication | Info | The profile stores only a display name and creation time in local storage. There is no password, owner account, promotional code, or plan state. | No security boundary is claimed. Anyone with access to the device profile can change the name. |
| S-09 | Installer is unsigned and download link is local | Medium | `electron-builder` reports no code-signing certificate; the Download center uses a hardcoded local `file:///` path. | Expected for an alpha local build. Add code signing before distributing publicly. |

## Checks performed

- `npm.cmd run typecheck`: no errors.
- `npm.cmd test`: 21 of 21 tests passed, including API-key encryption, plaintext-storage refusal, HTTPS provider endpoints, model-ID routing isolation, and stream cancellation.
- `npm.cmd run build` and `npm.cmd run dist`: production renderer and NSIS installer built successfully.
- `npm.cmd run audit`: no high or critical findings; six moderate `minimatch` advisories remain.
- Source scan: no `eval(`, `innerHTML`, or `dangerouslySetInnerHTML` in `src/`.
- Secret scan: no hardcoded API keys or plaintext passwords found in `src/` or `electron/`.
- Packaged executable launched with the expected `GNX Genie 3.0` window title.

## Remaining security limitations

- The development certificate is self-signed; phones and other devices will warn until it is trusted.
- There are no production administrator accounts, encrypted database, QR pairing, or remote-control APIs.
- The local display profile is not authentication and can be changed by anyone using the device.
- The installer is unsigned, so users cannot verify publisher identity through Windows.
- Do not port-forward the development server.
