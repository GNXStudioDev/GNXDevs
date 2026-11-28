# GNX Genie 3.0

GNX Genie 3.0 is a local-first personal AI workspace for Windows, built with React, TypeScript, Vite, and Electron. It keeps conversations, settings, and your display profile on the device and makes a clear distinction between built-in capabilities and features that still need a connected model.

## Current capabilities

- React + TypeScript + Vite renderer packaged as a Windows desktop app
- Built-in on-device response engine with no Ollama, llama.cpp, or external server required
- Shared offline knowledge base covering common facts, science, geography, computing, planning, health basics, and everyday tasks
- Cloud providers for OpenAI, Anthropic, and Google Gemini, with streaming responses
- API keys encrypted with the operating system's secure storage; plaintext key storage is refused
- Thinking levels (Instant, Balanced, Deep Think, Expert) mapped to each provider's supported controls
- Local display profile: pick any name, change it, or remove it. No email, password, or account required
- Chat history, theme, accent, glass transparency, motion, and profile saved locally
- Responsive interface designed for desktop and narrow windows, with a collapsible sidebar and clear onboarding
- Model manager for provider, model, thinking level, and local model selection
- Permission-gated computer agent: native approval dialog, allowlisted mouse, keyboard, URL, and screenshot actions
- Appearance workspace with GNX Dark Glass, GNX White Glass, and Frutiger Aero themes, accent presets, and instant live preview
- Download center that reports only the artifacts that actually exist

## Not yet included

- Universal offline knowledge. The built-in engine answers from a curated local dataset and says so when it does not know; connect a cloud provider for broad general knowledge.
- Image generation or photo editing (Image Studio was removed in 3.0)
- Local file browsing (File Workspace was removed in 3.0)
- Phone pairing, QR pairing, or Genie Connect remote features
- Production administrator accounts, cloud sync, or an encrypted local database
- Signed Android or Linux packages

## Run

```powershell
npm install
npm run dev
```

The development server uses `https://127.0.0.1:5174/`. It also prints a LAN preview URL with generated Basic Auth credentials; keep that server on trusted networks and do not port-forward it.

## Verify

```powershell
npm run typecheck
npm test
npm run build
npm run audit
```

To build the Windows installer:

```powershell
npm run dist
```

The NSIS installer is written to `release/`.

## Version

`3.0.0-alpha.1`
