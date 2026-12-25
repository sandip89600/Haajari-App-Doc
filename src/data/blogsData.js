export const blogsData = [
  {
    id: "introducing-haajari-ai",
    title: "Meet Ask HAI: Your Construction AI Assistant in Hindi, Hinglish & Marathi",
    summary: "How Ask HAI (powered by Groq and Google Gemini AI) answers attendance, advance, and payroll questions in seconds.",
    category: "AI",
    readTime: "4 min read",
    date: "December 1, 2026",
    author: {
      name: "Haajari Product Team",
      role: "Haajari Manager (India)",
      avatar: "/images/branding/app_icon_512.png"
    },
    tags: ["Ask HAI", "AI Assistant", "Voice Entry"],
    image: "/images/backgrounds/engineer_site.jpg",
    content: `
# Meet Ask HAI: Your Construction AI Assistant

Managing multiple construction sites means constantly checking attendance registers, worker advances, and daily expenses. **Ask HAI** brings RAG-powered AI directly into Haajari Manager using **Groq** and **Google Gemini AI**.

## Talk or Type in Your Language

Ask HAI understands **English, Hindi, Hinglish, and Marathi**. Tap the microphone or type a query like:

> *"Rajan ka is mahine ka total advance aur net salary kitna hai?"*
> *"Which site has pending material requests today?"*

## Read-Only Safety by Design

Ask HAI operates strictly in **read-only mode**. It analyzes your live attendance, wage, and site records to give instant answers, while leaving attendance marking and payment approvals 100% in your control.
`,
    relatedPosts: ["ways-to-prevent-proxy-attendance", "paper-diaries-to-digital"]
  },
  {
    id: "ways-to-prevent-proxy-attendance",
    title: "Preventing Proxy Attendance with Foreground GPS & Site Photos",
    summary: "Protect your site budget using foreground GPS geofencing, morning/evening site photos, and QR team connections.",
    category: "Workforce Management",
    readTime: "5 min read",
    date: "November 24, 2026",
    author: {
      name: "Haajari Operations",
      role: "Site Control Team",
      avatar: "/images/roles/role_supervisor.png"
    },
    tags: ["Workforce Management", "Site Control", "GPS Attendance"],
    image: "/images/backgrounds/workers_hardhat.jpg",
    content: `
# Preventing Proxy Attendance with Foreground GPS & Site Photos

Labor costs make up a major share of every construction project. Haajari Manager eliminates buddy punching and register errors without invading background privacy.

### 1. Foreground-Only GPS Verification
Site geofences and GPS-verified attendance are captured **only when you tap** to mark attendance or set a site boundary — never tracked in the background.

### 2. Morning & Evening Site Photos
Supervisors and Workers can capture GPS-stamped morning and evening progress photos inside **Site Control** and **Site Cam**.

### 3. QR & Unique ID Connections
Workers connect directly to Contractors via **Scan QR** or **Unique ID**, so every worker can view their own attendance (/my-attendance) and wages transparently.
`,
    relatedPosts: ["introducing-haajari-ai", "paper-diaries-to-digital"]
  },
  {
    id: "paper-diaries-to-digital",
    title: "Moving from Paper Registers to the Monthly Grid & 23 Languages",
    summary: "How Contractors, Supervisors, and Workers onboard smoothly onto Haajari Manager's 5-tab Floating Pill workspace.",
    category: "Tutorials",
    readTime: "5 min read",
    date: "November 15, 2026",
    author: {
      name: "Haajari Support",
      role: "Customer Success",
      avatar: "/images/roles/role_contractor.png"
    },
    tags: ["Tutorials", "23 Languages", "Monthly Grid"],
    image: "/images/backgrounds/construction_site_vibe.jpg",
    content: `
# Moving from Paper Registers to the Monthly Grid

Switching from paper diaries doesn't have to be complicated. Haajari Manager is localized in **23 Indian languages** — including Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi, and Urdu.

## Tailored 5-Tab Navigation for Every Role
- **Contractors & Supervisors:** Dashboard, Connection, Scan QR (center button), Payroll, and Site Control.
- **Workers / Labour:** Home, Site Cam, Scan QR, Summary, and Profile.

## Familiar Monthly Spreadsheet Grid
Supervisors can mark **Present (P)**, **Absent (A)**, **Half-Day (HD)**, and **Overtime (OT)** in a familiar monthly spreadsheet grid, then export **Attendance PDFs**, **Salary Slips**, or **CSV/Excel** in one tap.
`,
    relatedPosts: ["introducing-haajari-ai", "ways-to-prevent-proxy-attendance"]
  },
  {
    id: "materials-tracking-saves-budgets",
    title: "Inside Site Control: Materials, Expenses, DPRs & Emergency SOS",
    summary: "Coordinate daily work tasks, material stock-in/consumption, site expenses, and safety issues from one screen.",
    category: "Construction Technology",
    readTime: "4 min read",
    date: "November 5, 2026",
    author: {
      name: "Haajari Engineering",
      role: "Product & Safety",
      avatar: "/images/roles/role_labour.png"
    },
    tags: ["Site Control", "Materials", "Safety"],
    image: "/images/backgrounds/active_site.jpg",
    content: `
# Inside Site Control: Everything Beyond Attendance

Attendance is only half the story. **SiteDetailControlScreen** brings every daily site operation into a single hub:

- **Daily Work & DPRs:** Assign daily tasks and submit Daily Progress Reports with remarks and approval.
- **Materials Inventory:** Track stock-in, consumption, history, and material requests across sites.
- **Site Expenses & Instructions:** Log bills/receipts and send text, voice-note, or call-log instructions.
- **Issues, Safety & Emergency SOS:** Report site hazards and keep Emergency SOS contacts one tap away.
`,
    relatedPosts: ["ways-to-prevent-proxy-attendance", "paper-diaries-to-digital"]
  }
];
