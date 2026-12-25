export const docsData = [
  {
    id: "account",
    title: "Account",
    description: "Manage your profile, security, and preferences",
    articles: [
      {
        id: "how-to-sign-up",
        title: "How to Sign Up",
        summary: "Learn how to register a Contractor, Supervisor, or Worker account on Haajari Manager.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# How to Sign Up on Haajari Manager

Welcome to Haajari Manager! Getting started takes less than two minutes. Follow this guide to set up your Contractor, Supervisor, or Worker account.

### Step-by-Step Registration

1. **Download the App**: Install Haajari Manager directly from the [Google Play Store](https://play.google.com/store/apps/details?id=com.haajari.app).
2. **Open the App**: Tap the Haajari Manager icon on your device.
3. **Select Language**: Choose your preferred language from 23 Indian languages (English, Hindi, Marathi, Gujarati, etc.).
4. **Sign In / Verify**: Enter your 10-digit mobile number for SMS OTP verification, or use **Continue with Google**.
5. **Choose Your Role**:
   * **Contractor / Builder**: Select this if you manage construction sites, supervisors, and worker payroll.
   * **Site Supervisor**: Select this if you manage daily attendance, photos, and materials on-site.
   * **Worker / Labour**: Select this if you want to connect via QR/Unique ID and view your own attendance, advances, and wages.
6. **Complete Your Profile**: Enter your full name, company/firm name (optional), and email address.

> **Tip:** Keep your mobile number active so you can receive OTP verifications and account security alerts.
`
      },
      {
        id: "how-to-login",
        title: "How to Login",
        summary: "Access your account using Firebase OTP, Google Sign-In, Password, or Biometric Lock.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# How to Login to Haajari Manager

Accessing your workforce dashboard is fast and secure. Haajari Manager supports multiple sign-in methods:

### 1. Mobile OTP Login (Firebase Auth)
1. Open the Haajari Manager app.
2. Enter your registered **10-digit Mobile Number**.
3. Tap **Request OTP** and enter the **6-digit verification code** sent via SMS.

### 2. Google Sign-In
- Tap **Continue with Google** on the login screen to sign in with your linked Google account.

### 3. Username / Email & Password + Biometric Lock
- Sign in with your registered email or username and password.
- Once enabled in **Settings > Security**, you can unlock the app instantly with **On-Device Biometric Login** (Fingerprint / Face ID).

> **Warning:** Never share your OTP code with anyone, including individuals claiming to represent Haajari Manager Support.
`
      },
      {
        id: "forgot-password",
        title: "Forgot Password",
        summary: "Recover or reset your account password quickly.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Forgot Password

If you forgot your password, you can reset it instantly using OTP verification.

### Reset Process

1. On the login screen, click **Forgot Password**.
2. Input your registered mobile number or email.
3. Tap **Send Verification Link / OTP**.
4. If using mobile, enter the SMS OTP. If using email, click the link in your inbox.
5. Set a strong new password (minimum 8 characters with numbers and letters).
6. Tap **Confirm** to update and sign in.
`
      },
      {
        id: "change-password",
        title: "Change Password",
        summary: "Update your existing password for security.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Change Password

We recommend updating your password every 90 days to keep your workforce payroll data secure.

### Steps to Change Password:
1. Navigate to **Account Settings** -> **Security**.
2. Select **Change Password**.
3. Enter your current password.
4. Input your new password twice for confirmation.
5. Tap **Save Changes**.
`
      },
      {
        id: "update-profile",
        title: "Update Profile",
        summary: "Edit your personal info, company name, and language settings.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Update Profile

Keep your information up to date to ensure accurate invoices and receipts.

### Editable Fields:
- **Full Name**: Appears on PDF reports.
- **Company Name**: Printed on invoice templates.
- **Email Address**: Used for billing alerts.
- **Default Language**: Change UI text translation.

### How to Update:
1. Go to **Settings** -> **Edit Profile**.
2. Tap the field you wish to edit and type the new details.
3. Click the checkmark icon or **Save Profile** button at the bottom.
`
      },
      {
        id: "delete-account",
        title: "Delete Account",
        summary: "How to permanently delete your Haajari Manager account in-app or online.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Delete Account

> **Caution:** Deleting your account is permanent. This action permanently erases your profile, company registry, sites, worker rosters, and attendance/salary logs.

### In-App Deletion:
1. Open **Settings** from the menu or profile drawer.
2. Tap **Delete Account**.
3. Confirm in the **"Delete Account Permanently?"** prompt.
4. Your local session and saved login/biometric preferences are cleared and you are logged out.

### Support-Assisted Deletion:
You can also review deletion instructions at [/delete-account](/delete-account) or email **info.haajariapp@gmail.com** from your registered email.
`
      },
      {
        id: "two-factor-authentication",
        title: "Biometric Lock & Device Security",
        summary: "Protect your account with on-device biometrics, OTP verification, and new-device alerts.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Biometric Lock & Device Security

Add extra layers of protection to your payroll and site records:

### Security Features in Haajari Manager
1. Go to **Settings > Security & Privacy**.
2. **On-Device Biometric Login**: Enable Fingerprint or Face ID unlock (biometric data stays strictly on your device).
3. **OTP Verification**: Require mobile OTP verification for sensitive account actions.
4. **Device Management & New-Device Alerts**: View active sessions in **Device Management** and receive real-time security alert modals whenever a new device logs into your account.
`
      }
    ]
  },
  {
    id: "attendance",
    title: "Attendance",
    description: "Mark, edit, export, and audit employee attendance",
    articles: [
      {
        id: "mark-attendance",
        title: "Mark Attendance",
        summary: "How to mark Present, Absent, Half-Day, Overtime, and foreground GPS verification.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# How to Mark Attendance

Marking daily attendance is the core feature of Haajari Manager. Contractors and Supervisors can record attendance in seconds from the **Dashboard** or **Monthly Grid**.

### Quick Attendance Marking

1. Open the app and select your **Active Site** from the **Dashboard** (first tab in the 5-tab Floating Pill bar).
2. Open the daily attendance list or switch to the **Monthly Spreadsheet Grid**.
3. For each worker, choose their status:
   * **Present (P)**: Full shift attendance.
   * **Absent (A)**: Not present on site.
   * **Half Day (HD)**: Marks half shift (50% daily wage).
   * **Overtime (OT)**: Record overtime hours/shifts if applicable.
4. Tap **Save / Submit** to sync in real time across your team.

> **Important:** When GPS Attendance is enabled on Pro/Business plans, foreground GPS location is captured only when you tap to mark attendance—never in the background.
`
      },
      {
        id: "edit-attendance",
        title: "Edit Attendance",
        summary: "Correct mistakes in past attendance sheets from the Monthly Grid.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Editing Past Attendance

Mistakes happen. Haajari Manager allows authorized users to update past attendance records directly from the **Attendance** screen or **Monthly Grid**.

### Correction Steps:
1. Open the **Dashboard** or **Attendance** view and select the target site.
2. Select the date from the calendar or tap the cell in the **Monthly Grid**.
3. Update the worker's status (e.g., from Absent to Present or Half-Day) and save.

*Note: Supervisors follow the permissions configured by the Contractor for editing past dates.*
`
      },
      {
        id: "half-day",
        title: "Half Day Settings",
        summary: "Understand how half-days impact wages and reports.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Half Day Settings

Setting half days automatically adjusts the worker's daily wage by **50%**.

### How to Mark Half Day:
- Toggle the **HD** button in the attendance screen.
- The app will automatically register 0.5 shifts.
- The wage calculations for the day will be updated instantly inside the salary module.
`
      },
      {
        id: "overtime",
        title: "Overtime (OT)",
        summary: "Calculate hourly and shift-based overtime.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Overtime (OT)

Manage hours worked beyond standard shifts to compensate your workers fairly.

### OT Modes:
1. **Hourly OT**: Paid based on an hourly rate.
2. **Double Shift**: Adds a full second shift salary.

### Configuration:
- Go to the worker's profile -> **Wage Settings**.
- Define the hourly OT rate (e.g., ₹100/hour).
- While marking attendance, tap the **+** next to **OT** and select the hours worked.
`
      },
      {
        id: "attendance-history",
        title: "Attendance History",
        summary: "View daily, weekly, and monthly registers.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Attendance History

Keep track of historical attendance logs for compliance and auditing.

- Access history by clicking **Reports** -> **Attendance Register**.
- Use filters to view logs by **Site**, **Supervisor**, or **Worker**.
- Green, yellow, and red grids give an instant visual status of the monthly sheet.
`
      },
      {
        id: "monthly-summary",
        title: "Monthly Summary",
        summary: "Review workforce presence trends and summaries.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Monthly Summary

Get a bird's eye view of worker engagement.

- The monthly summary page displays totals: Present Days, Absent Days, Overtime Hours, and Active Sites.
- This summary helps contractors analyze resource allocations across active sites.
`
      },
      {
        id: "export-attendance",
        title: "Export Attendance Reports",
        summary: "Download attendance sheets as PDF, CSV/Excel, or Print HTML.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Exporting Attendance Reports

Need to save or share attendance records? Export clean, audit-ready reports in seconds.

### Exporting:
1. Navigate to **Payroll** (Summary) or **Reports** inside **Site Control**.
2. Choose **Attendance Sheet** and select your date range (e.g., "This Month", "Last Month", or "Custom").
3. Choose your format: **Attendance PDF** (ready for printing), **CSV / Excel**, or **Print HTML**.
4. Tap **Export & Share** to send directly via WhatsApp, email, or save to your device.
`
      }
    ]
  },
  {
    id: "site-management",
    title: "Site Management",
    description: "Manage locations, supervisors, and progress updates",
    articles: [
      {
        id: "create-site",
        title: "Create Site",
        summary: "Step-by-step to register a new construction site project.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Creating a Construction Site

Organizing your work by site is crucial for tracking attendance, materials, and progress.

### How to Create a Site:
1. Tap the site dropdown in the header or go to **Settings** -> **My Sites**.
2. Tap the **+ Create New Site** button.
3. Enter site details:
   - **Site Name** (e.g., "Vasant Heights A Wing")
   - **Address / Location** (Optional, for Geofencing verification)
   - **Start Date** & **Budget** (Optional)
4. Tap **Save Project**.
`
      },
      {
        id: "add-supervisor",
        title: "Add Supervisor",
        summary: "Delegate site management to supervisors with custom permissions.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Add Supervisor to Site

Contractors can delegate day-to-day attendance tracking to supervisors.

### Assigning a Supervisor:
1. Navigate to **My Sites** and select your site.
2. Tap **Supervisors** -> **Assign Supervisor**.
3. Select an existing supervisor from your contacts or input their mobile number.
4. Define permissions (e.g., Can mark attendance, can edit wages, read-only).
5. The supervisor will receive an SMS invite link.
`
      },
      {
        id: "assign-workers",
        title: "Assign Workers",
        summary: "Link workers to specific sites for easy check-ins.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Assign Workers to Site

Ensure that only active workers assigned to a specific site show up on the supervisor's dashboard.

### Steps:
1. Open the site dashboard.
2. Click **Workers** -> **Assign Workers**.
3. Check the boxes next to the workers you wish to assign.
4. Tap **Done**. The selected workers are now visible in the daily attendance list.
`
      },
      {
        id: "daily-work-plan",
        title: "Daily Work Plan",
        summary: "Create checklist goals for supervisors and teams.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Daily Work Plan

Keep everyone aligned on project deliverables.

- Contractors can write a list of goals (e.g., "Pour slab on 3rd floor", "Lay brickwork in kitchen area").
- Supervisors view the work plan on their dashboards.
- Tasks can be checked off as completed, with options to attach photo proof.
`
      },
      {
        id: "voice-instructions",
        title: "Voice Instructions",
        summary: "Send audio instructions to non-literate workers or supervisors.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Voice Instructions

In construction, clear communication is critical. Haajari supports direct audio messaging.

- Record voice instructions within the app chat.
- Transcripts are generated automatically in the target regional language.
- Ideal for sending quick tasks directly from the office to the field.
`
      },
      {
        id: "photo-verification",
        title: "Photo Verification",
        summary: "Enable geolocation and site photos to help reduce proxy attendance.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Photo Verification

Prevent 'buddy punching' and proxy attendance using real-time photo confirmation.

### Enabling Photo Verification:
1. Go to **Site Settings**.
2. Toggle **Photo Verification Required**.
3. Select frequency: **Check-in Only** or **Check-in & Check-out**.
4. When marking attendance, supervisors must snap a photo of the worker.
`
      },
      {
        id: "material-requests",
        title: "Material Requests",
        summary: "Log site inventory demands and track approvals.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Material Requests

Log and manage cement, steel, bricks, and sand requirements.

- **Request**: Supervisors tap **New Material Request** and enter quantities.
- **Approval**: Contractors receive push notifications and can approve, reject, or edit.
- **Status**: Visual indicators show "Pending", "In Transit", or "Delivered".
`
      },
      {
        id: "site-progress",
        title: "Site Progress Tracker",
        summary: "Visualize project completion timelines.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Site Progress

Track milestones and project completion percentages.

- Upload daily site photos to build progress galleries.
- Compare actual timeline vs. scheduled timeline.
- Generate client-ready progress summary reports.
`
      }
    ]
  },
  {
    id: "worker-management",
    title: "Worker Management",
    description: "Onboard, organize, and manage worker profiles and historical data",
    articles: [
      {
        id: "add-worker",
        title: "Add Worker",
        summary: "Create new worker profiles with custom skills and contact details.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Onboarding a New Worker

Keep your employee records complete. Follow these steps to register workers.

### Steps:
1. Go to the **Workers** tab on the dashboard.
2. Tap **+ Add Worker**.
3. Enter their name, mobile number, and select primary skills (e.g., Mason, Carpenter, Laborer).
4. Set their default wage details (e.g., ₹500/day).
5. Attach optional documents (Aadhaar or identity proof).
6. Tap **Save Worker**.
`
      },
      {
        id: "remove-worker",
        title: "Remove Worker",
        summary: "Remove workers from active rosters while keeping historic data.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Removing Workers

If a worker leaves your project, you can archive their profile.

- Go to worker profile settings.
- Select **Archive Worker** (do not use delete if you wish to retain salary records).
- Archived workers will no longer appear on active attendance registers but their history remains preserved in reports.
`
      },
      {
        id: "update-worker",
        title: "Update Worker Details",
        summary: "Modify worker profile photos, phone numbers, and emergency contacts.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Updating Worker Profiles

Edit worker credentials easily.

- Select the worker.
- Tap **Edit Profile**.
- Update banking info, phone details, or photo avatars.
- Tap **Save changes**.
`
      },
      {
        id: "wage-settings",
        title: "Wage Settings",
        summary: "Configure daily rates, piece rates, or monthly salaries.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Wage Settings

Configure custom payout parameters for different types of workers.

- **Daily Wage**: Base pay for a standard 8-hour shift.
- **Hourly Wage**: Pay calculated by hours worked.
- **Piece Rate**: Pay per unit completed (e.g., number of bricks laid).
`
      },
      {
        id: "worker-profile",
        title: "Worker Profile Overview",
        summary: "Review worker contact info and emergency numbers.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Worker Profile

The worker profile card serves as the central hub for:
- Contact Details
- Emergency Numbers
- Current Site Allocation
- Skills Badges
`
      },
      {
        id: "worker-history",
        title: "Worker History",
        summary: "Track past sites, attendance consistency, and past wages.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Worker History Logs

View historic performance metrics.

- Attendance consistency chart (e.g., 92% attendance).
- Log of all historical sites they worked on.
- Total lifetime payouts received through Haajari Manager.
`
      }
    ]
  },
  {
    id: "salary",
    title: "Salary & Payouts",
    description: "Calculate wages, payouts, advances, and export financial summaries",
    articles: [
      {
        id: "salary-calculation",
        title: "Salary Calculation",
        summary: "How daily wages, overtime, and advances calculate totals automatically.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Salary Calculation Engine

Haajari Manager calculates wages in real time, helping reduce manual diary errors.

### The Formula:
**Total Payable = (Days Worked × Daily Rate) + Overtime Pay - Advance Payments**

### How It Works:
- Attendance registers automatically feed into the salary module.
- Advances logged by supervisors are auto-deducted from the net payable sum.
- Balance due is updated instantly.
`
      },
      {
        id: "daily-rate",
        title: "Daily Rate Settings",
        summary: "Set default rates and override them for specific days.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Daily Rate Configuration

Assign specific daily values to skilled vs. unskilled workers.

- Easily change base rates under worker profile settings.
- Enable temporary holiday bonuses or Sunday overrides where needed.
`
      },
      {
        id: "custom-wage",
        title: "Custom Wages & Advances",
        summary: "Log advances (kharchi) and custom payouts.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Custom Wages & Advances

Workers frequently require advance cash (kharchi). Haajari Manager handles this gracefully.

- Tap **Add Advance / Debit** on the worker's dashboard.
- Input the amount (e.g., ₹2000) and the reason (e.g., festival advance).
- This is automatically subtracted from the next salary sheet.
`
      },
      {
        id: "payment-history",
        title: "Payment History",
        summary: "Review paid amounts and outstanding balances.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Payment History

A transaction ledger for every worker.

- Track status: **Paid**, **Partially Paid**, or **Pending**.
- View history of past transactions with reference numbers.
`
      },
      {
        id: "export-salary-report",
        title: "Export Salary Report",
        summary: "Get payslips and PDF summaries for accountant records.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Exporting Salary Reports

Make payroll handovers easy.

- Download complete Excel summary sheet.
- Export individual worker **Pay Slips** in PDF format containing work days, overtime, advances, and final signature fields.
`
      }
    ]
  },
  {
    id: "ai-assistant",
    title: "AI Assistant",
    description: "Interact with Ask HAI AI for instant voice updates and analysis",
    articles: [
      {
        id: "ai-chat",
        title: "Ask HAI (AI Chat Assistant)",
        summary: "Chat with Ask HAI (powered by Groq & Gemini AI) to query attendance, wages, and sites.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Ask HAI — Construction AI Assistant

Haajari Manager includes **Ask HAI**, a smart AI assistant built with **Groq** and **Google Gemini AI** that understands construction workflows and worker queries.

### Things you can ask HAI:
- *"Who was absent yesterday at the central site?"*
- *"Rajan ka is mahine ka total advance aur net salary kitna hai?"*
- *"Which site has pending material requests today?"*

Open **Ask HAI** from your Dashboard and type or speak in **English, Hindi, Hinglish, or Marathi**.
`
      },
      {
        id: "voice-assistant",
        title: "Voice Queries in Regional Languages",
        summary: "Speak naturally to Ask HAI in English, Hindi, Hinglish, or Marathi.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Voice Queries with Ask HAI

No typing required. Tap the microphone icon in **Ask HAI**, speak your question, and get instant answers powered by **Sarvam AI**, **Groq**, and **Google Gemini AI**.

- Understands **English, Hindi, Hinglish, and Marathi** voice queries.
- The full app interface is also localized across **23 Indian languages**.
`
      },
      {
        id: "ai-limitations",
        title: "AI Limitations",
        summary: "Understand what queries the AI can and cannot handle.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# AI Limitations

While our AI is advanced, it has boundaries:
- It cannot approve material requests without user confirmation.
- It cannot make payments; it only computes outstanding amounts.
- Always cross-verify financial calculations before issuing transfers.
`
      },
      {
        id: "ai-permissions",
        title: "AI Permissions Setup",
        summary: "Grant or restrict AI data indexing permissions.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# AI Permissions

Control which datasets the AI can read.

- Turn on/off AI access to financial dashboards.
- Restrict AI access on supervisor accounts to ensure data separation.
`
      },
      {
        id: "ai-read-only-mode",
        title: "AI Read-only Mode",
        summary: "Ensure AI only analyses data without modifying sheets.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# AI Read-only Mode

By default, the AI operate in Read-Only Mode. It cannot delete worker profiles or alter attendance registers. It simply reads, analyzes, and presents the requested summaries.
`
      },
      {
        id: "ai-privacy",
        title: "AI Data Privacy & Security",
        summary: "Learn how your private site data is secured.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# AI Privacy

Your project details are secure.

- We do not use your proprietary workforce data or salaries to train general public models.
- All AI processing is sandbox-isolated and fully compliant with data encryption standards.
`
      }
    ]
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Configure notifications across Push, WhatsApp, and Email",
    articles: [
      {
        id: "push-notifications",
        title: "Push Notifications",
        summary: "Set up mobile push notifications for instant alerts.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Push Notifications

Stay updated with real-time activities.

### Enable Mobile Alerts:
1. Navigate to **Settings** -> **Notification Settings**.
2. Toggle **Push Notifications** to Active.
3. Choose alerts:
   - Supervisor checked in.
   - Material request created.
   - Attendance summary complete.
`
      },
      {
        id: "whatsapp-notifications",
        title: "WhatsApp Sharing & Priority Support",
        summary: "Share PDF salary slips, reports, and connect with WhatsApp support directly from the app.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# WhatsApp Sharing & Support

Share Attendance PDFs, Salary Slips, and Payment Summaries directly with workers, supervisors, or clients via WhatsApp.

- Tap **Export & Share** on any report or salary slip to send via WhatsApp.
- Business and Enterprise subscribers also get **WhatsApp Priority Support** (+91 70579 42248) directly from **Settings > Support**.
`
      },
      {
        id: "email-notifications",
        title: "Email Reports Configuration",
        summary: "Automate delivery of reports to your accounting inbox.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Email Notifications

Receive weekly and monthly PDF invoices and reports automatically.

- Add your accountant's email in settings.
- Schedule automatic exports for the 1st of every month.
`
      }
    ]
  },
  {
    id: "reports",
    title: "Reports",
    description: "Generate, schedule, and export business and attendance reports",
    articles: [
      {
        id: "daily-report",
        title: "Daily Progress Reports (DPR)",
        summary: "Submit and review daily site progress, photos, and workforce summaries.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Daily Progress Reports (DPR)

Get a structured daily summary of site operations inside **Site Control**.

- Supervisors submit daily work progress, attendance counts, morning/evening site photos, and remarks.
- Contractors receive push notifications and can review or approve DPRs from their dashboard.
`
      },
      {
        id: "weekly-report",
        title: "Weekly Reports",
        summary: "Weekly wage summaries and workforce analysis.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Weekly Reports

Analyze weekly spending.

- Computes weekly attendance averages.
- Tracks labor expenditure compared to budget limits.
`
      },
      {
        id: "monthly-report",
        title: "Monthly Reports",
        summary: "Complete payroll overview for month-end reconciliation.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Monthly Reports

The ultimate reconciliation document for your business.

- Displays month-long grid for all active workers.
- Includes daily wage totals, advance tallies, and net payable summaries.
`
      },
      {
        id: "export-pdf",
        title: "Export to PDF",
        summary: "Save files as printer-friendly PDF documents.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Export to PDF

Generate clean, branded PDF pages.

- Tap **Export** -> **Select PDF**.
- Clean styling ready to print on standard A4 paper.
`
      },
      {
        id: "export-excel",
        title: "Export to CSV / Excel",
        summary: "Export attendance and payroll spreadsheets compatible with Excel.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Export to CSV / Excel

Export structured attendance and wage data directly into spreadsheet format for Microsoft Excel or accounting tools.

- Available on **Pro**, **Business**, and **Enterprise** plans.
- Includes separate summaries for Attendance, Wages, and Advance deductions.
`
      }
    ]
  },
  {
    id: "subscription",
    title: "Subscription",
    description: "Billing settings, payment options, and feature differences",
    articles: [
      {
        id: "free-plan",
        title: "Free Plan Details",
        summary: "Understand what features are included in the Free tier and 30-day trial.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Free Plan Features

New accounts receive a **30-day free trial**, plus a forever-free tier for small teams:

### Included (₹0 Forever):
- **5 Labour**, **1 Site**, **0 Supervisors**, **1 Admin**, **50 MB Storage**
- Basic Attendance (Present, Absent, Half-Day, Overtime)
- Monthly Spreadsheet Attendance Grid
- QR & Unique ID Team Connection
- Daily Wage Tracking, Emergency SOS & Basic Dashboard
`
      },
      {
        id: "premium-plan",
        title: "Starter, Pro, Business & Enterprise Plans",
        summary: "Compare paid plans, limits, and 3-month vs yearly pricing.",
        readTime: "3 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Paid Subscription Plans

Choose the plan that fits your workforce and site count:

- **Starter** (₹199 / 3 mo | ₹599 / yr): 15 Labour, 3 Sites, 250 MB — Advances, Payment History, PDF Salary Slips & Reports, Daily Work, Cloud Backup.
- **Pro — Best Value** (₹499 / 3 mo | ₹1,499 / yr): 75 Labour, 10 Sites, 3 Supervisors, 2 GB — GPS Attendance, Site Photos, Materials, Site Expenses, Excel/CSV Export, Live Collaboration.
- **Business** (₹999 / 3 mo | ₹2,999 / yr): 250 Labour, 30 Sites, 10 Supervisors, 2 Admins, 10 GB — Business Analytics, Multi-Site Financial Reports, RBAC, WhatsApp Priority Support.
- **Enterprise** (₹7,999 Custom): 250+ / Custom Labour, Sites, Supervisors, Admins & Storage — Custom Reports & Chargeable Integrations.
`
      },
      {
        id: "payment-methods",
        title: "Supported Payment Methods",
        summary: "Google Play Billing and Razorpay (UPI, Cards, Netbanking).",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Payment Methods

Subscriptions in Haajari Manager are processed securely via:
- **Google Play Billing** (In-app Android subscriptions)
- **Razorpay** (UPI, Credit/Debit Cards, Netbanking)
`
      },
      {
        id: "upgrade",
        title: "How to Upgrade & Refer & Earn",
        summary: "Upgrade your plan or earn bonus Pro days via Refer & Earn.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# How to Upgrade

1. Open **Settings** -> **Subscription** (or tap any Pro feature prompt).
2. Choose **3-Month** or **Yearly** billing for Starter, Pro, Business, or Enterprise.
3. Complete payment via **Google Play Billing** or **Razorpay**.

### Refer & Earn Bonus Pro Days:
Share your referral code to unlock bonus Pro days (1 referral = 7 days, 2 = 14 days, 3 = 30 days, 5 = 60 days, 10+ = 90 max days). Referred users also receive 30 bonus days.
`
      },
      {
        id: "cancel-subscription",
        title: "How to Cancel Subscription",
        summary: "Cancel subscription and return to Free plan safely.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Canceling Subscription

You can cancel anytime.

- Tap **Settings** -> **Subscription** (or manage via **Google Play Store > Subscriptions**).
- Your paid plan access will continue until the end of the current billing cycle, after which your account safely returns to the **Free** plan.
`
      }
    ]
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Common problems and instant resolutions",
    articles: [
      {
        id: "app-not-opening",
        title: "App Not Opening",
        summary: "Steps to fix crash on launch or loading freezes.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# App Not Opening Troubleshooting

If the app freezes on the splash screen, follow these fixes:

1. **Clear App Cache**: Go to Android settings -> Apps -> Haajari Manager -> Storage -> Clear Cache.
2. **Update App**: Make sure you are running the latest version from the Play Store.
3. **Restart Device**: Reboots clear temporary RAM glitches.
`
      },
      {
        id: "internet-issues",
        title: "Online-First & Real-Time Sync",
        summary: "How Haajari Manager syncs attendance and site data in real time.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Online-First Architecture

Haajari Manager uses a clean **online-first architecture** with live cloud sync for instant real-time updates across Contractors, Supervisors, and Workers.

- An active internet connection (mobile data or Wi-Fi) is required to mark attendance, upload site photos, and sync payroll.
- Changes made by a Supervisor appear immediately on the Contractor's dashboard.
`
      },
      {
        id: "sync-issues",
        title: "Data Sync Issues",
        summary: "Forces updates when cloud is not in sync.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Data Sync Issues

If sheets aren't updating:
- Pull down to refresh on the home dashboard.
- Go to settings and tap **Force Sync Data**.
`
      },
      {
        id: "attendance-not-saving",
        title: "Attendance Not Saving",
        summary: "Resolutions for submission failure warnings.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Attendance Not Saving

If you get save errors:
- Ensure the app has permission to write to storage.
- Check if you have an active site selected.
`
      },
      {
        id: "login-error",
        title: "Login Errors",
        summary: "Resolving incorrect OTP or registration locks.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Login Errors

Common issues:
- **No OTP Received**: Check cellular range, DND settings.
- **Incorrect OTP**: Wait for the timer and tap **Resend**.
`
      },
      {
        id: "camera-permission",
        title: "Camera Permission Details",
        summary: "How to grant camera permissions for photo verify.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Camera Permission Setup

Photo verification requires camera access.

- Go to Phone Settings -> Apps -> Haajari Manager -> **Permissions**.
- Select **Camera** -> **Allow only while using the app**.
`
      },
      {
        id: "microphone-permission",
        title: "Microphone Permission Details",
        summary: "Setting up mic access for voice notes and AI.",
        readTime: "2 min read",
        lastUpdated: "December 1, 2026",
        content: `
# Microphone Permission

Enable voice notes.

- Go to Settings -> Apps -> Haajari Manager -> **Permissions**.
- Set **Microphone** to **Allow**.
`
      }
    ]
  }
];
