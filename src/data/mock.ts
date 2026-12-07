import type { Tone } from "@/lib/utils";

export type Metric = {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  tone: Tone;
  icon: "assets" | "vuln" | "critical" | "incident";
  spark: number[];
};

export const metrics: Metric[] = [
  {
    label: "Total Assets Monitored",

    value: "12,847",
    delta: "+4.2%",
    positive: true,
    tone: "accent",
    icon: "assets",
    spark: [18, 22, 20, 26, 31, 29, 34, 38, 36, 44, 47, 52],
  },
  {
    label: "Active Vulnerabilities",
    value: "1,284",
    delta: "−8.6%",
    positive: true,
    tone: "iris",
    icon: "vuln",
    spark: [58, 54, 56, 49, 47, 50, 43, 41, 38, 40, 34, 31],
  },
  {
    label: "Critical Findings",
    value: "37",
    delta: "−12.0%",
    positive: true,
    tone: "critical",
    icon: "critical",
    spark: [12, 14, 13, 17, 15, 16, 12, 11, 13, 9, 8, 6],
  },
  {
    label: "Open Incidents",
    value: "14",
    delta: "+3 new",
    positive: false,
    tone: "warning",
    icon: "incident",
    spark: [4, 6, 5, 8, 7, 9, 6, 8, 10, 9, 12, 14],
  },
];

export type Hotspot = {
  id: string;
  city: string;
  country: string;
  x: number;
  y: number;
  count: number;
  level: "low" | "medium" | "high" | "critical";
  category: string;
};

export const hotspots: Hotspot[] = [
  {
    id: "nyc",
    city: "New York",
    country: "US",
    x: 27,
    y: 27,
    count: 482,
    level: "critical",
    category: "Credential stuffing",
  },
  {
    id: "lon",
    city: "London",
    country: "GB",
    x: 49,
    y: 22,
    count: 361,
    level: "high",
    category: "Phishing",
  },
  {
    id: "fra",
    city: "Frankfurt",
    country: "DE",
    x: 53,
    y: 23,
    count: 298,
    level: "high",
    category: "Scanning",
  },
  {
    id: "sfo",
    city: "San Francisco",
    country: "US",
    x: 14,
    y: 26,
    count: 214,
    level: "medium",
    category: "API abuse",
  },
  {
    id: "gru",
    city: "São Paulo",
    country: "BR",
    x: 33,
    y: 58,
    count: 176,
    level: "high",
    category: "Ransomware",
  },
  {
    id: "los",
    city: "Lagos",
    country: "NG",
    x: 50,
    y: 45,
    count: 94,
    level: "medium",
    category: "BEC",
  },
  {
    id: "dxb",
    city: "Dubai",
    country: "AE",
    x: 62,
    y: 34,
    count: 88,
    level: "low",
    category: "Scanning",
  },
  {
    id: "bom",
    city: "Mumbai",
    country: "IN",
    x: 68,
    y: 37,
    count: 143,
    level: "medium",
    category: "Credential stuffing",
  },
  {
    id: "sin",
    city: "Singapore",
    country: "SG",
    x: 78,
    y: 49,
    count: 259,
    level: "high",
    category: "Botnet",
  },
  {
    id: "tyo",
    city: "Tokyo",
    country: "JP",
    x: 88,
    y: 28,
    count: 121,
    level: "medium",
    category: "Scanning",
  },
  {
    id: "syd",
    city: "Sydney",
    country: "AU",
    x: 91,
    y: 65,
    count: 76,
    level: "low",
    category: "Phishing",
  },
  {
    id: "jnb",
    city: "Johannesburg",
    country: "ZA",
    x: 54,
    y: 63,
    count: 64,
    level: "low",
    category: "BEC",
  },
  {
    id: "mow",
    city: "Moscow",
    country: "RU",
    x: 60,
    y: 18,
    count: 188,
    level: "high",
    category: "Botnet",
  },
  {
    id: "yyz",
    city: "Toronto",
    country: "CA",
    x: 24,
    y: 23,
    count: 132,
    level: "medium",
    category: "API abuse",
  },
];

export const threatCategories = [
  { name: "Credential abuse", value: 34, color: "#35D5F2" },
  { name: "Scanning & recon", value: 26, color: "#786BFF" },
  { name: "Malware / C2", value: 18, color: "#FF5263" },
  { name: "Phishing", value: 14, color: "#F5B942" },
  { name: "Other", value: 8, color: "#8493A8" },
];

export type TimelineEvent = {
  id: string;
  time: string;
  minutes: number;
  title: string;
  category: string;
  severity: "critical" | "high" | "medium" | "low" | "info";
  source: string;
  detail: string;
  tags: string[];
};

export const timeline: TimelineEvent[] = [
  {
    id: "ev-1",
    time: "14:32:08",
    minutes: 2,
    title: "Impossible travel detected",
    category: "Identity",
    severity: "critical",
    source: "Okta · j.morris@acme.io",
    detail:
      "Successful authentications from Frankfurt (DE) and New York (US) 6 minutes apart. Session token revoked automatically.",
    tags: ["auth", "geo-velocity", "auto-contained"],
  },
  {
    id: "ev-2",
    time: "14:18:41",
    minutes: 16,
    title: "Critical CVE matched on edge-gw-03",
    category: "Vulnerability",
    severity: "critical",
    source: "Tenable · CVE-2024-3400",
    detail:
      "PAN-OS command injection (CVSS 10.0). Asset is internet-facing; virtual patch applied by WAF policy WP-221.",
    tags: ["cve", "internet-facing", "virtual-patch"],
  },
  {
    id: "ev-3",
    time: "13:56:12",
    minutes: 38,
    title: "Outbound C2 beacon blocked",
    category: "Network",
    severity: "high",
    source: "Zeek · 10.42.7.19 → 185.244.25.171",
    detail:
      "Periodic 60s TLS callbacks with JA3 fingerprint matching known Cobalt Strike profile. Host isolated via EDR.",
    tags: ["c2", "edr", "isolated"],
  },
  {
    id: "ev-4",
    time: "13:40:55",
    minutes: 54,
    title: "Newly registered lookalike domain",
    category: "Domain",
    severity: "medium",
    source: "ARGUS Graph · acme-secure[.]com",
    detail:
      "Domain registered 9 hours ago, impersonating the primary brand. TLS certificate issued 40 minutes ago.",
    tags: ["lookalike", "brand-protection"],
  },
  {
    id: "ev-5",
    time: "13:12:03",
    minutes: 82,
    title: "Privilege escalation attempt",
    category: "Identity",
    severity: "critical",
    source: "CrowdStrike · svc-deploy",
    detail:
      "Service account attempted SeDebugPrivilege acquisition on 3 hosts. Token quarantined, owner paged.",
    tags: ["priv-esc", "service-account"],
  },
  {
    id: "ev-6",
    time: "12:48:30",
    minutes: 106,
    title: "Asset inventory sync completed",
    category: "System",
    severity: "info",
    source: "ARGUS Core · 12,847 assets",
    detail:
      "Full discovery sweep reconciled cloud, endpoint, and network sources. 42 new assets, 7 decommissioned.",
    tags: ["sync", "discovery"],
  },
  {
    id: "ev-7",
    time: "12:05:19",
    minutes: 149,
    title: "Phishing campaign blocked",
    category: "Email",
    severity: "medium",
    source: "Proofpoint · 218 messages",
    detail:
      "Credential harvesting kit hosted on compromised WordPress site. 218 messages quarantined, 3 users clicked.",
    tags: ["phishing", "quarantined"],
  },
];

export const severityDistribution = [
  { name: "Critical", value: 37, color: "#FF5263" },
  { name: "High", value: 214, color: "#F5B942" },
  { name: "Medium", value: 612, color: "#35D5F2" },
  { name: "Low", value: 421, color: "#8493A8" },
];

export const riskTrend = [
  { month: "Dec", risk: 71, baseline: 64 },
  { month: "Jan", risk: 68, baseline: 64 },
  { month: "Feb", risk: 74, baseline: 64 },
  { month: "Mar", risk: 66, baseline: 64 },
  { month: "Apr", risk: 61, baseline: 64 },
  { month: "May", risk: 64, baseline: 64 },
  { month: "Jun", risk: 58, baseline: 64 },
  { month: "Jul", risk: 55, baseline: 64 },
  { month: "Aug", risk: 52, baseline: 64 },
  { month: "Sep", risk: 49, baseline: 64 },
  { month: "Oct", risk: 46, baseline: 64 },
  { month: "Nov", risk: 41, baseline: 64 },
];

export const assetExposure = [
  { name: "Internet-facing", value: 18, color: "#FF5263" },
  { name: "Partner", value: 27, color: "#F5B942" },
  { name: "Internal", value: 35, color: "#35D5F2" },
  { name: "Isolated", value: 20, color: "#786BFF" },
];

export const postureRadar = [
  { axis: "Identity", current: 92, previous: 78 },
  { axis: "Network", current: 84, previous: 72 },
  { axis: "Endpoint", current: 88, previous: 81 },
  { axis: "Cloud", current: 76, previous: 61 },
  { axis: "Data", current: 81, previous: 74 },
  { axis: "Response", current: 90, previous: 69 },
];

export type Vulnerability = {
  id: string;
  cve: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  cvss: number;
  epss: number;
  kev: boolean;
  asset: string;
  assetCount: number;
  firstSeen: string;
  status: "Open" | "In progress" | "Mitigated" | "Accepted risk";
  remediation: string;
  product: string;
};

export const vulnerabilities: Vulnerability[] = [
  {
    id: "v-1",
    cve: "CVE-2024-3400",
    title: "PAN-OS GlobalProtect command injection",
    severity: "Critical",
    cvss: 10.0,
    epss: 0.974,
    kev: true,
    asset: "edge-gw-03",
    assetCount: 4,
    firstSeen: "2h ago",
    status: "In progress",
    remediation:
      "Upgrade to PAN-OS 11.1.2-h3 or later. Until then, restrict GlobalProtect portal access to known management ranges and enable threat prevention signature 95187.",
    product: "Palo Alto PAN-OS",
  },
  {
    id: "v-2",
    cve: "CVE-2024-3094",
    title: "XZ Utils supply-chain backdoor",
    severity: "Critical",
    cvss: 10.0,
    epss: 0.921,
    kev: true,
    asset: "build-runner-07",
    assetCount: 9,
    firstSeen: "6h ago",
    status: "Open",
    remediation:
      "Downgrade xz-utils to 5.4.1 or earlier, rebuild images from pinned digests, and rotate SSH keys used by affected hosts.",
    product: "XZ Utils",
  },
  {
    id: "v-3",
    cve: "CVE-2024-1709",
    title: "ScreenConnect authentication bypass",
    severity: "Critical",
    cvss: 9.8,
    epss: 0.943,
    kev: true,
    asset: "helpdesk-01",
    assetCount: 2,
    firstSeen: "1d ago",
    status: "Open",
    remediation:
      "Upgrade to ScreenConnect 23.9.8. Apply the vendor mitigation immediately and review all sessions created in the last 30 days.",
    product: "ConnectWise ScreenConnect",
  },
  {
    id: "v-4",
    cve: "CVE-2023-34362",
    title: "MOVEit Transfer SQL injection",
    severity: "Critical",
    cvss: 9.8,
    epss: 0.962,
    kev: true,
    asset: "file-transfer-02",
    assetCount: 1,
    firstSeen: "2d ago",
    status: "Mitigated",
    remediation:
      "Apply vendor patch, clear the ASP.NET cache, and hunt for the LEMURLOOT web shell across webroot directories.",
    product: "Progress MOVEit",
  },
  {
    id: "v-5",
    cve: "CVE-2023-44487",
    title: "HTTP/2 Rapid Reset denial of service",
    severity: "High",
    cvss: 7.5,
    epss: 0.554,
    kev: true,
    asset: "api-gateway",
    assetCount: 12,
    firstSeen: "3d ago",
    status: "In progress",
    remediation:
      "Upgrade ingress controllers to the latest stable build and enable per-connection stream limits at the edge.",
    product: "Envoy / NGINX",
  },
  {
    id: "v-6",
    cve: "CVE-2024-21626",
    title: "runc container escape via leaked fd",
    severity: "High",
    cvss: 8.6,
    epss: 0.412,
    kev: false,
    asset: "k8s-node-12",
    assetCount: 23,
    firstSeen: "4d ago",
    status: "Open",
    remediation:
      "Update runc to 1.1.12 and drain affected nodes. Enable seccomp profiles to reduce file-descriptor leak exposure.",
    product: "runc",
  },
  {
    id: "v-7",
    cve: "CVE-2024-6387",
    title: "OpenSSH regreSSHion race condition",
    severity: "High",
    cvss: 8.1,
    epss: 0.311,
    kev: false,
    asset: "bastion-01",
    assetCount: 31,
    firstSeen: "5d ago",
    status: "Open",
    remediation:
      "Upgrade OpenSSH to 9.8p1 or set LoginGraceTime to 0 as a temporary mitigation. Restrict SSH to the VPN range.",
    product: "OpenSSH",
  },
  {
    id: "v-8",
    cve: "CVE-2023-4863",
    title: "libwebp heap buffer overflow",
    severity: "High",
    cvss: 8.8,
    epss: 0.487,
    kev: true,
    asset: "workstation-fleet",
    assetCount: 412,
    firstSeen: "1w ago",
    status: "In progress",
    remediation:
      "Patch browsers and image libraries to libwebp 1.3.2. Force browser restarts via MDM policy.",
    product: "libwebp",
  },
  {
    id: "v-9",
    cve: "CVE-2024-4577",
    title: "PHP CGI argument injection",
    severity: "High",
    cvss: 9.8,
    epss: 0.702,
    kev: true,
    asset: "web-prod-14",
    assetCount: 6,
    firstSeen: "1w ago",
    status: "Open",
    remediation:
      "Upgrade PHP to 8.3.8 or later. Avoid running PHP as CGI on Windows hosts; switch to PHP-FPM.",
    product: "PHP",
  },
  {
    id: "v-10",
    cve: "CVE-2023-38545",
    title: "curl SOCKS5 heap overflow",
    severity: "High",
    cvss: 7.8,
    epss: 0.204,
    kev: false,
    asset: "data-pipeline-03",
    assetCount: 7,
    firstSeen: "2w ago",
    status: "Accepted risk",
    remediation:
      "Upgrade curl to 8.4.0. SOCKS5 proxies are not used in this environment; risk accepted with compensating control.",
    product: "curl",
  },
  {
    id: "v-11",
    cve: "CVE-2023-48795",
    title: "Terrapin SSH handshake truncation",
    severity: "Medium",
    cvss: 5.9,
    epss: 0.118,
    kev: false,
    asset: "legacy-app-08",
    assetCount: 18,
    firstSeen: "2w ago",
    status: "Open",
    remediation:
      "Disable ChaCha20-Poly1305 and ETM MACs, or upgrade to OpenSSH 9.6. Schedule maintenance window.",
    product: "OpenSSH",
  },
  {
    id: "v-12",
    cve: "CVE-2024-2961",
    title: "glibc iconv out-of-bounds write",
    severity: "Medium",
    cvss: 5.3,
    epss: 0.089,
    kev: false,
    asset: "app-fleet",
    assetCount: 64,
    firstSeen: "3w ago",
    status: "In progress",
    remediation:
      "Update glibc to 2.39-1 or later through the standard base image pipeline.",
    product: "glibc",
  },
];

export const ipInvestigation = {
  ip: "185.244.25.171",
  risk: 92,
  reputation: "Malicious",
  country: "Netherlands",
  city: "Amsterdam",
  flag: "NL",
  lat: 52.3676,
  lon: 4.9041,
  asn: "AS60729",
  org: "Stark Industries Solutions B.V.",
  type: "Hosting / VPS",
  openPorts: [22, 443, 8080, 3306],
  firstSeen: "2025-08-14",
  lastSeen: "2 minutes ago",
  tags: ["c2", "cobalt-strike", "bulletproof-hosting"],
  history: [
    {
      date: "2026-11-17 13:56",
      verdict: "Malicious",
      source: "Zeek + ARGUS Graph",
    },
    { date: "2026-11-12 09:14", verdict: "Malicious", source: "GreyNoise" },
    { date: "2026-10-30 22:41", verdict: "Suspicious", source: "AbuseIPDB" },
    { date: "2026-10-02 04:03", verdict: "Malicious", source: "VirusTotal" },
  ],
  related: [
    { value: "185.244.25.0/24", label: "Hosting range", tone: "muted" as Tone },
    {
      value: "acme-secure[.]com",
      label: "Linked domain",
      tone: "critical" as Tone,
    },
    {
      value: "j.morris@acme.io",
      label: "Targeted identity",
      tone: "warning" as Tone,
    },
    {
      value: "Cobalt Strike 4.9",
      label: "Matched family",
      tone: "iris" as Tone,
    },
  ],
};

export const ipHistory = [
  { ip: "185.244.25.171", risk: 92, country: "NL", when: "2m ago" },
  { ip: "45.155.205.12", risk: 87, country: "RU", when: "18m ago" },
  { ip: "103.75.201.4", risk: 74, country: "SG", when: "1h ago" },
  { ip: "91.240.118.172", risk: 68, country: "DE", when: "3h ago" },
];

export const assetInventory = [
  {
    name: "edge-gw-03",
    ip: "203.0.113.14",
    type: "Firewall",
    env: "Production",
    country: "US",
    risk: 94,
    exposure: "Internet",
    owner: "NetOps",
  },
  {
    name: "api-gateway",
    ip: "10.42.1.10",
    type: "Load balancer",
    env: "Production",
    country: "US",
    risk: 81,
    exposure: "Internet",
    owner: "Platform",
  },
  {
    name: "k8s-node-12",
    ip: "10.42.7.12",
    type: "Compute",
    env: "Production",
    country: "DE",
    risk: 76,
    exposure: "Internal",
    owner: "Platform",
  },
  {
    name: "file-transfer-02",
    ip: "10.42.3.22",
    type: "File server",
    env: "Production",
    country: "US",
    risk: 88,
    exposure: "Partner",
    owner: "IT Ops",
  },
  {
    name: "helpdesk-01",
    ip: "10.42.9.4",
    type: "Appliance",
    env: "Corporate",
    country: "GB",
    risk: 69,
    exposure: "Internet",
    owner: "Service Desk",
  },
  {
    name: "workstation-fleet",
    ip: "10.42.11.0/24",
    type: "Endpoint group",
    env: "Corporate",
    country: "US",
    risk: 58,
    exposure: "Internal",
    owner: "End User",
  },
  {
    name: "build-runner-07",
    ip: "10.42.6.7",
    type: "CI runner",
    env: "Staging",
    country: "US",
    risk: 83,
    exposure: "Internal",
    owner: "DevEx",
  },
  {
    name: "data-pipeline-03",
    ip: "10.42.5.33",
    type: "Analytics",
    env: "Production",
    country: "IE",
    risk: 61,
    exposure: "Internal",
    owner: "Data",
  },
];

export const incidents = [
  {
    id: "INC-2041",
    title: "Credential stuffing wave against SSO",
    severity: "Critical",
    status: "Investigating",
    owner: "M. Chen",
    updated: "4m ago",
    













  },
  {
    id: "INC-2040",
    title: "Cobalt Strike beacon on 10.42.7.19",
    severity: "Critical",
    status: "Contained",
    owner: "A. Okafor",
    updated: "38m ago",
  },
  {
    id: "INC-2039",
    title: "Lookalike domain acme-secure[.]com",
    severity: "High",
    status: "Monitoring",
    owner: "S. Patel",
    updated: "54m ago",
  },
  {
    id: "INC-2038",
    title: "Privilege escalation via svc-deploy",
    severity: "Critical",
    status: "Investigating",
    owner: "J. Ruiz",
    updated: "1h ago",
  },
  {
    id: "INC-2037",
    title: "Phishing cluster — invoice lure",
    severity: "Medium",
    status: "Contained",
    owner: "L. Novak",
    updated: "2h ago",
  },
];

export const reports = [
  {
    name: "Executive Security Briefing — November",
    type: "Executive",
    updated: "Today, 08:00",
    status: "Ready",
  },
  {
    name: "Q4 Vulnerability Management Review",
    type: "Vulnerability",
    updated: "Nov 14, 2026",
    status: "Ready",
  },
  {
    name: "SOC Metrics — October",
    type: "Operations",
    updated: "Nov 02, 2026",
    status: "Archived",
  },
  {
    name: "Third-Party Risk Assessment",
    type: "Vendor",
    updated: "Oct 28, 2026",
    status: "Ready",
  },
  {
    name: "Incident Postmortem — INC-2038",
    type: "Incident",
    updated: "Oct 21, 2026",
    status: "Draft",
  },
];

export const activityLogs = [
  {
    time: "14:32:08",
    actor: "ARGUS Core",
    action: "Auto-contained session",
    target: "j.morris@acme.io",
    tone: "critical" as Tone,
  },
  {
    time: "14:18:41",
    actor: "A. Okafor",
    action: "Applied virtual patch WP-221",
    target: "edge-gw-03",
    tone: "accent" as Tone,
  },
  {
    time: "13:56:12",
    actor: "ARGUS Core",
    action: "Isolated host via EDR",
    target: "10.42.7.19",
    tone: "critical" as Tone,
  },
  {
    time: "13:40:55",
    actor: "S. Patel",
    action: "Created takedown request",
    target: "acme-secure[.]com",
    tone: "warning" as Tone,
  },
  {
    time: "12:48:30",
    actor: "Discovery Engine",
    action: "Inventory reconciliation",
    target: "12,847 assets",
    tone: "success" as Tone,
  },
  {
    time: "12:05:19",
    actor: "Mail Gateway",
    action: "Quarantined campaign",
    target: "218 messages",
    tone: "warning" as Tone,
  },
  {
    time: "11:42:02",
    actor: "M. Chen",
    action: "Rotated service account key",
    target: "svc-deploy",
    tone: "iris" as Tone,
  },
  {
    time: "10:11:47",
    actor: "Policy Engine",
    action: "Enforced MFA for 12 users",
    target: "Okta tenant",
    tone: "success" as Tone,
  },
];

export const iocFeed = [
  {
    type: "IPv4",
    value: "185.244.25.171",
    confidence: 98,
    source: "Cobalt Strike C2",
    seen: "2m ago",
  },
  {
    type: "Domain",
    value: "acme-secure[.]com",
    confidence: 95,
    source: "Lookalike detection",
    seen: "54m ago",
  },
  {
    type: "SHA256",
    value: "9f2c…a71d",
    confidence: 91,
    source: "Malware sandbox",
    seen: "2h ago",
  },
  {
    type: "URL",
    value: "hxxps://cdn-update[.]net/a.js",
    confidence: 88,
    source: "Phishing kit",
    seen: "3h ago",
  },
  {
    type: "JA3",
    value: "a0e9f5…c2b1",
    confidence: 84,
    source: "Beacon fingerprint",
    seen: "4h ago",
  },
];

export const headerFindings = [
  {
    header: "Strict-Transport-Security",
    status: "Fail",
    detail: "max-age is 0 on 14 assets",
    tone: "critical" as Tone,
  },
  {
    header: "Content-Security-Policy",
    status: "Weak",
    detail: "unsafe-inline present on 23 assets",
    tone: "warning" as Tone,
  },
  {
    header: "X-Frame-Options",
    status: "Pass",
    detail: "DENY configured fleet-wide",
    tone: "success" as Tone,
  },
  {
    header: "X-Content-Type-Options",
    status: "Pass",
    detail: "nosniff configured fleet-wide",
    tone: "success" as Tone,
  },
  {
    header: "Referrer-Policy",
    status: "Weak",
    detail: "no-referrer-when-downgrade on 9 assets",
    tone: "warning" as Tone,
  },
  {
    header: "Permissions-Policy",
    status: "Fail",
    detail: "Not configured on 31 assets",
    tone: "critical" as Tone,
  },
];
