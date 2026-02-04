export const highPrioritySpec = [
  {
    title: "Personalized MahaVastu Compass",
    items: [
      "Capture user profile (name, property address, key intentions) to anchor calculation context.",
      "Use device orientation + gyroscope data to align to true north; apply local magnetic declination via NOAA API fallback table.",
      "Render interactive 360° radial map segmented into MahaVastu zones with live pointer and zone descriptions.",
    ],
  },
  {
    title: "Zone Intelligence & Remedies",
    items: [
      "Provide intent-specific guidance for each zone (career, relationships, health, spirituality) with prioritized remedies.",
      "Surface contextual content blocks: do/don’t lists, color/material cues, mantra/audio loops where relevant.",
      "Enable bookmarking of resolved vs pending remedies with per-room tagging.",
    ],
  },
  {
    title: "Outcome Tracking Dashboard",
    items: [
      "Daily/weekly ritual checklist mapped to active remedies and associated KPIs.",
      "Lightweight journaling with sentiment detection to highlight correlations with zone activations.",
      "Progress visualizations (streaks, completion %, alignment score) for accountability.",
    ],
  },
  {
    title: "Guided Onboarding & Commerce",
    items: [
      "Step-by-step calibration wizard: location confirmation, compass calibration, intention selection.",
      "Embedded store for MahaVastu toolkits; auto-recommend SKUs tied to chosen remedies.",
      "Support checkout via Stripe + Cashfree (India) with order tracking and fulfillment hooks.",
    ],
  },
];

export const algorithms = [
  {
    title: "Azimuth → MahaVastu Zone Mapping",
    steps: [
      "Normalize compass azimuth to 0–360°. Account for device tilt noise by averaging last 10 readings.",
      "Adjust for true north via `correctedBearing = rawBearing + declination`. Wrap values > 360°.",
      "Map bearing to zone using clockwise ranges (e.g., N = 337.5°–22.5°, NE = 22.5°–67.5°). Expose JSON config so content team can tune ranges.",
      "Return structured payload `{zoneId, element, archetype, recommendedActions[]}` for UI consumption.",
    ],
  },
  {
    title: "Dial Rotation & Snap",
    steps: [
      "Dial pointer follows smoothed bearing using exponential moving average with alpha=0.15.",
      "Zone segments highlight when pointer enters ±4° window; snap pointer tooltip to segment centroid after 400ms dwell.",
      "Animate dial rotation via CSS transform with spring easing; clamp rotation delta per frame to prevent jitter on noisy hardware.",
      "Provide accessibility fallback: display numeric bearings + zone name when prefers-reduced-motion = true.",
    ],
  },
];

export const apiContracts = [
  {
    name: "POST /api/v1/calibrations",
    description: "Persist compass calibration & intention context.",
    request: `{
  "userId": string,
  "propertyId": string,
  "declination": number,
  "calibratedAt": ISODate,
  "intentions": string[]
}`,
    response: `{
  "calibrationId": string,
  "status": "active",
  "nextRenewalDue": ISODate
}`,
  },
  {
    name: "POST /api/v1/zones/resolve",
    description: "Log remedy actions for a specific zone.",
    request: `{
  "zoneId": string,
  "userId": string,
  "roomLabel": string,
  "actionId": string,
  "status": "planned" | "in_progress" | "completed",
  "notes"?: string,
  "evidenceUrls"?: string[]
}`,
    response: `{
  "resolutionId": string,
  "completionScore": number,
  "nextSuggestedAction": {
    "actionId": string,
    "title": string
  }
}`,
  },
  {
    name: "GET /api/v1/dashboard",
    description: "Retrieve progress dashboards & journal insights.",
    request: `?userId={uuid}&propertyId={uuid}`,
    response: `{
  "alignmentScore": number,
  "streakDays": number,
  "activeRemedies": number,
  "zoneSummaries": [
    {
      "zoneId": string,
      "status": "balanced" | "attention" | "blocked",
      "lastAction": ISODate,
      "kpiDelta": number
    }
  ]
}`,
  },
];

export const dataModel = [
  {
    table: "users",
    fields: [
      "id uuid PK",
      "full_name text",
      "email citext UNIQUE",
      "timezone text",
      "primary_intention text",
      "created_at timestamptz default now()",
    ],
  },
  {
    table: "properties",
    fields: [
      "id uuid PK",
      "user_id uuid FK -> users.id",
      "address jsonb",
      "latitude numeric(9,6)",
      "longitude numeric(9,6)",
      "built_year int",
      "metadata jsonb",
    ],
  },
  {
    table: "calibrations",
    fields: [
      "id uuid PK",
      "property_id uuid FK -> properties.id",
      "declination numeric(5,2)",
      "calibrated_at timestamptz",
      "intentions text[]",
      "device_info jsonb",
    ],
  },
  {
    table: "zone_actions",
    fields: [
      "id uuid PK",
      "zone_id text",
      "title text",
      "description text",
      "requires_purchase boolean",
      "sku text",
      "priority smallint",
    ],
  },
  {
    table: "zone_resolutions",
    fields: [
      "id uuid PK",
      "zone_action_id uuid FK -> zone_actions.id",
      "user_id uuid FK -> users.id",
      "room_label text",
      "status text",
      "notes text",
      "evidence_urls text[]",
      "completed_at timestamptz",
    ],
  },
  {
    table: "orders",
    fields: [
      "id uuid PK",
      "user_id uuid FK -> users.id",
      "payment_provider text",
      "provider_order_id text",
      "status text",
      "currency text",
      "amount_cents integer",
      "items jsonb",
      "fulfillment_status text",
      "created_at timestamptz default now()",
    ],
  },
];

export const uiBehaviors = [
  {
    title: "Compass Experience",
    bullets: [
      "On load prompt user to perform figure-8 motion; show calibration progress ring.",
      "When alignment stable for 2 seconds, auto-transition to active dial with contextual hotspots.",
      "Zone entry triggers haptic feedback (mobile) and subtle sound cue; provide mute toggle in header.",
    ],
  },
  {
    title: "Remedy Planner",
    bullets: [
      "Drag-and-drop cards to reorder remedy priority; unsaved changes indicator in sticky footer.",
      "Inline image/document upload with compression + progress bar before persisting evidence URLs.",
      "‘Mark complete’ requires confirmation modal summarizing expected outcomes & follow-up checks.",
    ],
  },
  {
    title: "Dashboard Visuals",
    bullets: [
      "Circular progress representing overall alignment; segments display zone status colors.",
      "Timeline view overlays journal sentiment vs remedy activation; hover reveals insights.",
      "Adaptive theming: daylight vs night mode based on local time for circadian resonance.",
    ],
  },
];

export const arMobileNotes = [
  "AR overlay (WebXR) anchors colored halos to real-world zone boundaries; uses room scanning + planar detection.",
  "Provide offline-capable PWA shell with background sync for low-connectivity site visits.",
  "Support quick-add voice memos with transcription for field consultants.",
  "Embed calibration checklist inside native share sheet for fast handoff to WhatsApp/Telegram.",
];

export const ecommerce = [
  "Stripe PaymentIntent for global cards, Cashfree Orders API for INR UPI/cards; normalize via unified order service.",
  "Inventory backed by Sanity CMS or Supabase storage; sync nightly to prevent out-of-stock recommendations.",
  "Post-purchase flow triggers remedy status update and onboarding for physical product usage.",
  "Integrate referral codes for consultants; attribute commissions via webhook listener.",
];

export const acceptanceCriteria = [
  "Compass calibration completes under 2 minutes on modern mobile devices.",
  "Zone mapping accuracy validated within ±3° in QA harness using mock bearings.",
  "Remedy planner supports at least 20 concurrent active remedies without performance degradation.",
  "Checkout completes with both Stripe test cards and Cashfree sandbox UPI IDs.",
  "Dashboard loads under 2.5s on 3G Fast emulation with cached assets.",
];

export const roadmap = [
  {
    tier: "MVP (Weeks 0-8)",
    focus: [
      "Responsive web app with compass, zone insights, remedy planner, and basic dashboard.",
      "Supabase backend (Auth, Postgres, Storage) with REST API via Edge Functions.",
      "Stripe + Cashfree checkout, manual fulfillment dashboard, email notifications.",
      "PWA install support, offline caching for last-known guidance.",
    ],
  },
  {
    tier: "V2 (Weeks 9-16)",
    focus: [
      "Full AR overlays with persistent anchors using 8th Wall or Niantic Lightship.",
      "AI co-pilot to auto-generate remedy plans based on uploaded floor plans.",
      "Mood journaling with sentiment ML model fine-tuned on MahaVastu lexicon.",
      "Inventory automation with Shopify integration + webhooks for shipment status.",
    ],
  },
  {
    tier: "Later (Weeks 17+)",
    focus: [
      "Community marketplace for certified MahaVastu consultants.",
      "Dynamic pricing + subscription bundles (consultation retainers, ritual packs).",
      "Integrations with smart home devices for ritual reminders + ambient cues.",
      "Native mobile apps leveraging shared GraphQL API and realtime sync.",
    ],
  },
];

export const stats = [
  "+/-3° zone matching tolerance",
  "2 min max calibration time",
  "99% API uptime SLO",
  "50ms dial frame budget",
  "P75 dashboard load <2.5s",
];
