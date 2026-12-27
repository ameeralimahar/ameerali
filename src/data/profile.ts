export const summary =
  'DevOps and cloud engineer at SIBA Testing Services (STS) who replaced manual deployments across five portals with automated AWS CodePipeline and GitHub Actions (OIDC) workflows featuring staging, security scans, manual approval, and rollback. Hardens and monitors production Windows/IIS and S3/CloudFront systems with AWS WAF, CloudWatch, and SSM hybrid nodes. Targeting remote or relocation DevOps, Cloud, and SRE (AWS) roles.';

export const skills = [
  {
    group: 'AWS',
    items: [
      'CodePipeline',
      'CodeBuild',
      'CodeDeploy',
      'CodeCommit',
      'S3',
      'CloudFront',
      'WAF',
      'IAM (least-privilege, OIDC)',
      'EC2',
      'RDS SQL Server',
      'Systems Manager (hybrid nodes)',
      'CloudWatch',
      'SNS',
      'SES',
      'Lambda',
      'CloudTrail',
    ],
  },
  {
    group: 'CI/CD & Security',
    items: [
      'GitHub Actions',
      'OIDC federation',
      'Git',
      'MSBuild',
      'NuGet',
      'Trivy',
      'gitleaks',
      'semgrep',
      'OWASP ZAP',
      'Lighthouse',
    ],
  },
  {
    group: 'Scripting & Containers',
    items: ['PowerShell', 'Bash', 'Python', 'Node.js', 'Docker', 'Docker Compose', 'nginx'],
  },
  {
    group: 'Platforms & Databases',
    items: [
      'Windows Server',
      'IIS',
      'Microsoft SQL Server',
      'Angular',
      'React',
      '.NET Framework 4.8',
    ],
  },
];

export const experience = [
  {
    role: 'Software Engineer (DevOps & AWS)',
    org: 'Sukkur IBA Testing Services (STS)',
    location: 'Sukkur, Pakistan',
    dates: 'Feb 2025 – Present',
    groups: [
      {
        title: 'CI/CD & Release Engineering',
        items: [
          'Replaced manual scp/deploy.bat releases with 5 AWS CodePipelines (build, staging, security tests, manual approval, production, rollback) and GitHub Actions with OIDC federation (no stored AWS keys, repo- and environment-scoped least-privilege IAM).',
          'Added 107 automated unit tests (including payment code), CodeDeploy hooks (pre-deploy backups keeping the last 5, single app-pool restarts, HTTP 401 health checks), and cross-region Windows builds, keeping automated release costs to ~$0.07 (frontend) and ~$0.20 (API) per deploy.',
          'Migrated the candidate frontend from IIS to S3 and CloudFront (~$5/month), removing ~350 GB/month of EC2 egress and lifting mobile Lighthouse from 59 to 79.',
          'Verified live production DLL parity against pipeline builds by decompiling both with ilspycmd before shipping the first automated releases of two payment APIs (OnePay/1Bill), and resolved broken production API routes caused by a duplicate DLL with automated build and deploy checks.',
        ],
      },
      {
        title: 'Security & Hardening',
        items: [
          'Rolled out AWS WAF (rate limit, common rules, known bad inputs) in COUNT-then-BLOCK stages with probe verification, and set 90-day S3 log retention for CloudFront and WAF logs.',
          'Contained a brute-force attack (~4,700 SSH and 5,000+ SQL failures/day) by restricting ports to the office IP range, disabling unused sites and services, enabling NLA, and hardening IIS (HTTPS redirect, HSTS, dynamic IP limit at 300 requests/10 s).',
          'Added gitleaks, semgrep, Trivy, and OWASP ZAP security scans before manual approval gates, audited API code for hard-coded secrets and SQL-injection risks, and delivered MDCAT 2026 admit-card emails to 34,233 candidates via AWS SES (94.63% delivery rate).',
        ],
      },
      {
        title: 'Monitoring, Reliability & Internal Tooling',
        items: [
          'Built CloudWatch alarms, CloudWatch Agent IIS log shipping, Synthetics API canaries, SNS alerts, and SSM hybrid nodes; fixed a noisy network alarm and a dead memory alarm, traced 30-second API timeouts to missing database indexes, and root-caused a production 5xx burst (135 of 139 errors from one endpoint) with a same-day SQL fix.',
          'Built Node.js MCP servers (read-only SQL Server and S3 access), a Lambda/CloudFront release dashboard, SES/Python HTML approval emails, and a self-hosted FreeScout shared inbox in Docker Compose with nginx.',
        ],
      },
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'CODXO',
    location: 'Remote, India',
    dates: 'Jul 2024 – Apr 2025',
    groups: [
      {
        title: 'Internship',
        items: [
          'Completed a 10-month internship covering core data science and machine learning concepts.',
          'Worked in a remote, internationally distributed team.',
        ],
      },
    ],
  },
];

export const certifications = [
  {
    title: 'The AI Engineer Path',
    issuer: 'Scrimba',
    url: 'https://scrimba.com/@ameeralimahar:certs;cert2uNje7frtvWaQaoatN65UY9id6gZNjFM3ez',
    image: '/images/cert-ai-engineer-path.webp',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford University (Coursera)',
    url: null,
    image: null,
  },
  {
    title: 'Intro to AI Engineering',
    issuer: 'Scrimba',
    url: 'https://scrimba.com/@ameeralimahar:certs;cert2uNje7frtvWaQaoatN66HA4zDwGzdP344F6',
    image: '/images/cert-intro-ai-engineering.webp',
  },
  {
    title: 'Learn Context Engineering',
    issuer: 'Scrimba',
    url: 'https://scrimba.com/@ameeralimahar:certs;cert22z7m4z2epX8bMc6kRyYKTRJUpYfiX6VdkLJyqCqsXW1',
    image: '/images/cert-context-engineering.webp',
  },
  {
    title: 'Learn AI Agents',
    issuer: 'Scrimba',
    url: 'https://scrimba.com/@ameeralimahar:certs;cert2uNje7frtvWaQaoatN66HeqMz7faDUNfETG',
    image: '/images/cert-ai-agents.webp',
  },
  {
    title: 'Intro to Model Context Protocol (MCP)',
    issuer: 'Scrimba',
    url: 'https://scrimba.com/@ameeralimahar:certs;cert22z7m4z2epX8bMc6kRyXxMGRDqKaSVgusRKv2RFnUfof',
    image: '/images/cert-mcp.webp',
  },
  {
    title: 'Build a Support Agent with Vercel AI SDK',
    issuer: 'Scrimba',
    url: null,
    image: '/images/cert-support-agent.webp',
  },
  {
    title: 'Prompt Engineering for Generative AI',
    issuer: 'Google',
    url: null,
    image: null,
  },
];

export const achievements = [
  {
    title: 'Open Doors Scholarship Russia',
    detail: 'Secured Open Doors Scholarship Russia 2025.',
    date: 'January 2025',
    url: 'https://od.globaluni.ru/',
  },
  {
    title: 'OGDCL NTHP 2020 Scholarship at Sukkur IBA University',
    detail:
      'Secured National Talent Hunt Program 2020 Scholarship at Sukkur IBA University, sponsored by OGDCL.',
    date: 'November 2019',
    url: 'https://nthp.iba-suk.edu.pk/',
  },
  {
    title: 'STHP 2019 Scholarship at Sukkur IBA University',
    detail: 'Secured Sindh Talent Hunt Program Scholarship at Sukkur IBA University.',
    date: 'January 2019',
    url: 'https://www.iba-suk.edu.pk/admissions/announcements',
  },
];

export const leadership = [
  {
    title: 'Government Exam Coordinator',
    org: 'SIBA Testing Services',
    detail:
      'Coordinated government tests (Grade 5–15, MDCAT, High Courts) with thousands of candidates per cycle.',
  },
  {
    title: 'Flood Relief Data Coordinator',
    org: 'Community / Sukkur IBA',
    detail:
      'Coordinated field surveys and data collection during regional flood relief efforts in Sindh.',
  },
  {
    title: 'University Events & Tech Community',
    org: 'Sukkur IBA University',
    detail: 'Organized university events and technical community activities at Sukkur IBA.',
  },
];
