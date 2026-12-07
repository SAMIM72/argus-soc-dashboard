# ARGUS

**Cybersecurity Intelligence Platform** — a frontend-only SOC dashboard for visualizing simulated threat, vulnerability, and incident-response data.

ARGUS is a React and TypeScript single-page application that demonstrates a cohesive security operations interface: command-center metrics, threat intelligence views, vulnerability tracking, asset visibility, and incident workflows. All data is simulated locally; the project does not include a backend, live integrations, or real security analysis.

> **Demo notice:** This repository is a UI/UX and frontend engineering showcase. Data is defined in [`src/data/mock.ts`](src/data/mock.ts), and actions such as sync, isolate, and export produce simulated feedback only.

## Screenshots

| Command Center | Vulnerability Center |
| --- | --- |
| ![Command Center](screenshots/dashboard.png) | ![Vulnerability Center](screenshots/vulnerabilities.png) |

| Threat Intelligence | Incident Response |
| --- | --- |
| ![Threat Intelligence](screenshots/threat-intelligence.png) | ![Incident Response](screenshots/incidents.png) |

| IP Intelligence | Settings |
| --- | --- |
| ![IP Intelligence](screenshots/ip-intelligence.png) | ![Settings](screenshots/settings.png) |

## Features

- **Command Center** — posture score, risk trends, KPI cards, global threat map, activity timeline, and exposure summaries
- **IP Intelligence** — address reputation, risk signals, open ports, reverse DNS, and WHOIS-style records
- **Domain Analysis** — DNS records, subdomain inventory, and brand-protection signals
- **Threat Intelligence** — campaigns, MITRE ATT&CK coverage, and feed health
- **IOC Explorer** — searchable indicators with confidence scores and pivot context
- **Vulnerability Center** — filterable CVE views with CVSS, EPSS, KEV, and remediation detail
- **Security Headers** — header findings, compliance by asset, and policy recommendations
- **Incident Response** — kanban-style incident board and response timeline
- **Asset Inventory** — monitored assets with exposure, risk, and ownership metadata
- **Security Reports** — report library and schedule views
- **Activity Logs** — searchable audit stream
- **Settings & Documentation** — detection models, routing rules, connected sources, and in-app reference pages

## Tech Stack

- **React 18** with **TypeScript**
- **Vite 5** for development and production builds
- **React Router 6** for client-side routing
- **Tailwind CSS 3** for styling
- **Recharts** and custom SVG components for data visualization
- **Framer Motion** for transitions and interaction polish
- **Lucide React** for icons

## Project Structure

```text
.
├── index.html
├── screenshots/
├── src/
│   ├── App.tsx                 # Router, providers, and application shell
│   ├── main.tsx                # React entry point
│   ├── index.css               # Global styles and design tokens
│   ├── components/
│   │   ├── charts/             # Chart and visualization components
│   │   ├── layout/             # Sidebar, top bar, command palette, page header
│   │   └── ui/                 # Shared UI primitives
│   ├── config/
│   │   └── nav.ts              # Navigation groups and page metadata
│   ├── data/
│   │   └── mock.ts             # Simulated domain data
│   ├── lib/
│   │   └── utils.ts            # Shared helpers and style utilities
│   └── pages/                  # Feature pages
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

The production build is emitted to `dist/`.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript checks and create a production build |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run `tsc --noEmit` |

## Architecture Notes

- **Frontend-only:** There is no backend service or external API dependency for application data.
- **Simulated data:** Domain content is sourced from [`src/data/mock.ts`](src/data/mock.ts).
- **Local UI state:** Application state is managed in components; persistence is limited to small UI preferences (such as sidebar state) where implemented.
- **Simulated actions:** Operational controls in the UI provide feedback but do not perform real security operations.

## Security and Limitations

- No secrets or credentials should be committed to this repository.
- The UI renders application data through React; avoid introducing unsafe HTML injection patterns.
- This project is not intended for production security monitoring or incident response use.
- See [`SECURITY.md`](SECURITY.md) for reporting guidance and security policy details.

## Contributing

Contributions are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines.

## License

Distributed under the [MIT License](LICENSE).
