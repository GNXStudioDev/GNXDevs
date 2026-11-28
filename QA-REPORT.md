# GNX Genie 3.0 QA Report

Assessment date: 2026-11-28

## PASS

- TypeScript check: `npm.cmd run typecheck` completed with no errors.
- Automated tests: `npm.cmd test` passed 21 of 21 tests with 0 failures, 0 skipped.
- Production renderer build: `npm.cmd run build` completed successfully.
- Dependency gate: `npm.cmd run audit` reported no high or critical findings; six moderate `minimatch` advisories remain through `electron-builder` dependencies.
- Windows x64 packaging: `npm.cmd run dist` built the NSIS installer successfully.
- Installer artifact: `release/GNX Genie 3.0 Setup 3.0.0-alpha.1.exe`, 133,167,950 bytes (approximately 127 MB), rebuilt 2026-11-28.
- Packaged executable smoke test: `release/win-unpacked/GNX Genie 3.0.exe` launched with main window title `GNX Genie 3.0`.
- Packaged persistence test: theme, accent, transparency, motion, and display profile were written through the packaged renderer, survived a graceful app restart, and were restored on launch. A forced process kill can lose unflushed Chromium local-storage writes; normal window close persists them.
- Product identity: renderer title, sidebar label, package name, lockfile name, and download center report GNX Genie 3.0 / `3.0.0-alpha.1`.
- Local storage namespace: settings and chat state use the `gnx3-*` storage keys; no migration from the previous namespace is performed.
- Navigation cleanup: Image Studio and File Workspace screens and their dead components were removed. The remaining screens are Chat, Computer agent, Genie Connect, AI models, Appearance, Profile & settings, and Downloads.
- Profile system: any display name can be saved, changed, or removed; no owner username, password hash, promotional code, or plan state remains in the renderer.
- Customization: theme, accent, transparency, and motion apply instantly, persist to local storage, and can be reset. Glass transparency now changes panel, sidebar, topbar, composer, and preview surfaces.
- Responsive check: the built renderer was exercised in the in-app browser at 800×482 CSS pixels with no horizontal overflow (`scrollWidth` equal to `innerWidth`); the sidebar collapses behind a menu button and page content reflows to one column.
- Desktop fit check: the packaged window runs at 1266×609 CSS pixels on this scaled display. A compact sidebar layout keeps all seven navigation items visible without scrolling, and the Appearance workspace renders its two-column theme/preview layout correctly.
- Onboarding check: a new user sees a name prompt, a short explanation, a composer, and three starter actions. The page no longer auto-scrolls past the welcome content on load.
- Offline engine check: a misspelled capital question returned the correct answer, and an unknown current-events question returned an explicit "no reliable offline entry" message with a cloud-provider recommendation.
- Accessibility audit: Lighthouse reported Accessibility 100 and Best Practices 100 on the built renderer.
- Download center: Windows x64 points at the rebuilt 3.0 installer; Windows ARM64, Android, and Linux are marked not available because no 3.0 artifacts exist in the workspace.
- Source/docs scan: no earlier product branding, storage namespace, or version string remains outside generated release dependencies and third-party license text.

## FAIL / BLOCKED

- Code signing: no certificate is configured, so the installer and executable are unsigned. Windows SmartScreen warnings are expected.
- Windows ARM64 installer: not built or present. `release/win-arm64` contains only unpacked output.
- Linux and Android packages: not built or present.
- Offline knowledge coverage: the built-in engine is deterministic and curated. It is not a general-purpose language model and cannot answer every topic offline; the UI states this instead of fabricating an answer.
- Genie Connect: intentionally a future-update placeholder.
- LAN preview authentication and Windows Firewall behavior were not re-exercised in this pass.

## NOT TESTED

- Clean install, upgrade, and uninstall cycle of the rebuilt installer
- Windows 10 and Windows ARM64
- Live calls to OpenAI, Anthropic, or Gemini with real API keys
- Real GGUF model inference (the current local provider uses the built-in response engine)
- Computer-control actions against live desktop applications beyond launching the packaged app
- Phone/QR pairing and remote keyboard features
- Long-session soak or memory-leak testing

## Environment

- OS: Windows 11 Pro 10.0.26300, AMD64
- Node.js: v26.13.0
- npm: 11.20.0
- Electron: 45.3.1
- Vite: 8.3.8
- Installer: `release/GNX Genie 3.0 Setup 3.0.0-alpha.1.exe`
- Packaged executable: `release/win-unpacked/GNX Genie 3.0.exe`
