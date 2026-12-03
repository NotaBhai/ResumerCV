import { demoResume } from '@/data/demoResume';

export const sampleResumes = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Senior engineering demo with quantified impact and a clean ATS layout.",
    keywords: ["TypeScript", "React", "Node.js", "AWS", "System Design", "CI/CD", "PostgreSQL", "Docker"],
    // Flagship professional demo — shared with the Resume Builder default state.
    data: demoResume
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Numbers-focused format highlighting SQL, Python, BI dashboards, and business revenue impact.",
    keywords: ["SQL", "Python", "Tableau", "Power BI", "Excel", "A/B Testing", "ETL", "Looker"],
    data: {
      basics: {
        name: 'Jane Smith',
        objective:
          'Data Analyst with 4+ years turning messy product and finance datasets into clear executive dashboards. Cut weekly reporting overhead by 15 hours and built attribution models supporting $12M in annual spend.',
        email: 'jane.smith@example.com',
        phone: '(555) 987-6543',
        website: 'linkedin.com/in/janesmith',
        location: 'New York, NY',
      },
      experience: [
        {
          company: 'MetricFlow Commerce',
          position: 'Senior Data Analyst',
          date: 'Mar 2022 - Present',
          description:
            '- Built automated Tableau and Looker dashboards tracking 18 core KPIs, saving finance and ops teams 15 hours/week.\n- Rewrote slow PostgreSQL and BigQuery ETL jobs in dbt, cutting daily warehouse run time by 52%.\n- Designed 24 pricing and checkout A/B tests that lifted paid conversion by 6.4% (+$1.1M annualized revenue).',
        },
        {
          company: 'Data Inc.',
          position: 'Junior Data Analyst',
          date: 'Jul 2020 - Feb 2022',
          description:
            '- Audited customer churn cohorts in Python (Pandas) across 180K accounts, identifying 3 drop-off triggers that helped cut 90-day churn by 11%.\n- Standardized weekly Excel and SQL reporting templates used by 35 regional account managers.',
        },
      ],
      education: [
        { school: 'New York Tech Institute', degree: 'B.S. Data Science', date: 'May 2020', gpa: '3.9' },
      ],
      skills: [
        'SQL',
        'Python',
        'Tableau',
        'Power BI',
        'Looker',
        'dbt',
        'BigQuery',
        'Excel',
        'Pandas',
        'A/B Testing',
        'ETL',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "digital-marketer",
    title: "Digital Marketer",
    description: "Built around ROAS, pipeline growth, SEO traffic, and conversion experiments.",
    keywords: ["SEO", "SEM", "Google Ads", "Meta Ads", "Google Analytics 4", "Content Strategy", "CRO", "HubSpot"],
    data: {
      basics: {
        name: 'Alice Johnson',
        objective:
          'Digital Marketing Manager with 5+ years scaling organic search and paid acquisition for B2B SaaS and ecommerce brands. Grew non-branded SEO traffic by 150% while managing $600K+ in annual ad spend at 3.2x ROAS.',
        email: 'alice.johnson@example.com',
        phone: '(512) 555-0194',
        website: 'linkedin.com/in/alicejohnson',
        location: 'Austin, TX',
      },
      experience: [
        {
          company: 'GrowthLoop Labs',
          position: 'Digital Marketing Manager',
          date: 'Feb 2021 - Present',
          description:
            '- Scaled non-branded organic traffic from 28K to 71K monthly visits (+153%) in 14 months through technical SEO fixes and bottom-of-funnel comparison pages.\n- Managed $50K/month across Google Search, LinkedIn, and Meta Ads, cutting blended CAC by 24% while maintaining 3.2x ROAS.\n- Rebuilt HubSpot lifecycle email sequences and landing page copy, lifting demo-request conversion rate from 2.1% to 3.8%.',
        },
        {
          company: 'BrightSpark Agency',
          position: 'Performance Marketing Specialist',
          date: 'Jun 2018 - Jan 2021',
          description:
            '- Ran paid search and retargeting campaigns for 11 SMB clients with budgets ranging from $8K to $35K/month.\n- Built GA4 and Looker Studio attribution reports that helped clients reallocate 30% of wasted ad spend into high-intent keywords.\n- Coordinated 18 A/B landing page tests, improving average lead-form completion by 19%.',
        },
      ],
      education: [
        { school: 'University of Texas at Austin', degree: 'B.A. Marketing', date: 'May 2018', gpa: '3.7' },
      ],
      skills: [
        'Technical SEO',
        'Google Ads (SEM)',
        'Meta Ads',
        'Google Analytics 4',
        'HubSpot',
        'Ahrefs & Semrush',
        'Conversion Rate Optimization',
        'Email Lifecycle Flows',
        'Copywriting',
        'Looker Studio',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "project-manager",
    title: "Project Manager",
    description: "Focuses on on-time delivery, cross-functional budgets, Agile execution, and risk control.",
    keywords: ["Agile", "Scrum", "JIRA", "Risk Management", "Budgeting", "Stakeholder Management", "PMP", "Roadmapping"],
    data: {
      basics: {
        name: 'Robert Brown, PMP',
        objective:
          'Technical Project Manager and Certified Scrum Master with 6+ years shipping enterprise software and cloud migrations on schedule. Led cross-functional pods of up to 18 engineers and managed $2.4M annual delivery budgets.',
        email: 'robert.brown@example.com',
        phone: '(312) 555-0148',
        website: 'linkedin.com/in/robertbrownpm',
        location: 'Chicago, IL',
      },
      experience: [
        {
          company: 'BuildIt Enterprise',
          position: 'Senior IT Project Manager',
          date: 'Apr 2020 - Present',
          description:
            '- Led 3 Scrum squads (18 engineers, QA, and design) to ship a $2.1M billing platform upgrade 2 weeks ahead of schedule.\n- Standardized sprint capacity planning and JIRA dependency tracking, improving on-time milestone delivery from 71% to 94%.\n- Ran bi-weekly steering reviews for VP stakeholders, flagging vendor risks early and avoiding $180K in overrun fees.',
        },
        {
          company: 'Midwest Logistics Tech',
          position: 'Project Coordinator / Scrum Master',
          date: 'Jul 2017 - Mar 2020',
          description:
            '- Facilitated sprint planning, retros, and release sign-offs for 6 product launches across mobile and web teams.\n- Cut average blocker resolution time from 5 days to 36 hours by introducing clear escalation owners in Confluence.',
        },
      ],
      education: [
        { school: 'DePaul University', degree: 'B.S. Business Administration', date: 'May 2017', gpa: '3.6' },
      ],
      skills: [
        'Agile & Scrum',
        'JIRA & Confluence',
        'Risk Management',
        'Budget Tracking',
        'Stakeholder Alignment',
        'Release Roadmapping',
        'Vendor Management',
        'Resource Planning',
        'Kanban',
        'PMP Certified',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "registered-nurse",
    title: "Registered Nurse",
    description: "Clinical layout highlighting patient acuity, Epic EMR accuracy, triage speed, and certifications.",
    keywords: ["Patient Care", "BLS", "ACLS", "Epic EMR", "Triage", "IV Therapy", "Medication Safety", "BSN"],
    data: {
      basics: {
        name: 'Emily Davis, RN, BSN',
        objective:
          'Licensed Registered Nurse (RN) with 5 years of acute Emergency Department and Telemetry experience. Managed 4–6 high-acuity patients per shift while maintaining 100% medication barcode and Epic EMR compliance.',
        email: 'emily.davis.rn@example.com',
        phone: '(305) 555-0162',
        website: 'linkedin.com/in/emilydavisrn',
        location: 'Miami, FL',
      },
      experience: [
        {
          company: 'Bayfront City Hospital',
          position: 'Emergency Department Registered Nurse',
          date: 'Jan 2021 - Present',
          description:
            '- Delivered direct bedside care and rapid triage for 18–25 patients per shift in a 42-bed Level II Trauma ER.\n- Maintained 100% compliance with Epic EMR charting and barcode medication administration across 1,200+ shifts.\n- Precepted 6 newly licensed RNs on sepsis protocols, IV cannulation, and discharge safety checklists.',
        },
        {
          company: 'Coral Gables Medical Center',
          position: 'Telemetry Staff Nurse',
          date: 'Jun 2019 - Dec 2020',
          description:
            '- Monitored cardiac rhythms and post-op vitals for a 28-bed step-down unit with a 1:4 nurse-to-patient ratio.\n- Partnered with respiratory therapy and physicians on rapid-response escalations, contributing to a 14% drop in 30-day readmissions.',
        },
      ],
      education: [
        { school: 'Florida State Nursing College', degree: 'B.S. in Nursing (BSN)', date: 'May 2019', gpa: '3.8' },
      ],
      skills: [
        'Emergency Triage',
        'Epic EMR',
        'BLS & ACLS Certified',
        'NIHSS Stroke Scale',
        'IV Therapy & Phlebotomy',
        'Medication Administration',
        'Cardiac Telemetry',
        'Wound Care',
        'Patient & Family Education',
        'HIPAA Compliance',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "accountant",
    title: "Accountant",
    description: "Highlights GAAP compliance, month-end close speed, reconciliations, and audit readiness.",
    keywords: ["GAAP", "Month-End Close", "Reconciliation", "QuickBooks", "NetSuite", "Tax Preparation", "Audit", "Excel"],
    data: {
      basics: {
        name: 'Michael Wilson, CPA',
        objective:
          'Certified Public Accountant (CPA) with 6+ years managing multi-entity month-end closes, general ledger reconciliations, and corporate tax compliance. Cut close timelines from 11 days to 5 days with zero material audit findings.',
        email: 'michael.wilson@example.com',
        phone: '(206) 555-0133',
        website: 'linkedin.com/in/mwilsoncpa',
        location: 'Seattle, WA',
      },
      experience: [
        {
          company: 'Cascade Finance Corp',
          position: 'Senior Accountant',
          date: 'May 2020 - Present',
          description:
            '- Owned month-end and quarter-end close across 5 corporate entities in NetSuite, shortening close duration from 11 business days to 5.\n- Reconciled $45M+ in monthly balance sheet accounts, AR/AP subledgers, and intercompany entries under US GAAP.\n- Coordinated annual external audit requests with Big 4 auditors, achieving 3 consecutive clean audits with zero adjustments.',
        },
        {
          company: 'Harborview Tax & Advisory',
          position: 'Staff Accountant',
          date: 'Aug 2017 - Apr 2020',
          description:
            '- Prepared federal and state corporate tax returns (Forms 1120, 1065) for 35+ mid-market clients.\n- Automated bank feed reconciliations and accrual schedules in QuickBooks and Excel, saving 12 hours/month per client group.',
        },
      ],
      education: [
        { school: 'University of Washington', degree: 'M.S. Accounting', date: 'May 2017', gpa: '3.9' },
      ],
      skills: [
        'US GAAP',
        'Month-End Close',
        'General Ledger Reconciliation',
        'NetSuite',
        'QuickBooks',
        'Corporate Tax (1120/1065)',
        'Audit Readiness',
        'Accounts Payable & Receivable',
        'ASC 606 Revenue Recognition',
        'Advanced Excel',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    description: "Built around quota attainment, ARR closed, pipeline generation, and deal size.",
    keywords: ["B2B Sales", "Salesforce", "Quota Attainment", "Enterprise Closing", "HubSpot", "Cold Outreach", "MEDDIC"],
    data: {
      basics: {
        name: 'Sarah Miller',
        objective:
          'B2B SaaS Account Executive with 5+ years closing mid-market and commercial deals ($25K–$140K ACV). Hit 132% average annual quota over the past 3 years and generated $3.4M in net-new ARR.',
        email: 'sarah.miller@example.com',
        phone: '(617) 555-0129',
        website: 'linkedin.com/in/sarahmillersales',
        location: 'Boston, MA',
      },
      experience: [
        {
          company: 'StackPulse SaaS',
          position: 'Mid-Market Account Executive',
          date: 'Feb 2021 - Present',
          description:
            '- Closed $1.28M in net-new ARR in FY25 (142% of $900K quota), ranking #2 out of 18 commercial reps.\n- Managed full-cycle deals from discovery and MEDDIC qualification through security review and CFO sign-off.\n- Sourced 38% of personal pipeline via targeted outbound sequences in Outreach and LinkedIn Sales Navigator.',
        },
        {
          company: 'Beacon Cloud Systems',
          position: 'SMB Account Executive',
          date: 'Jun 2019 - Jan 2021',
          description:
            '- Consistently exceeded $45K monthly recurring quota (118% average attainment across 7 consecutive quarters).\n- Maintained accurate Salesforce stage forecasting within 5% variance of actual quarterly bookings.',
        },
      ],
      education: [
        { school: 'Boston University', degree: 'B.A. Communications', date: 'May 2019', gpa: '3.5' },
      ],
      skills: [
        'Full-Cycle B2B Sales',
        'MEDDIC Qualification',
        'Salesforce CRM',
        'Contract Negotiation',
        'Pipeline Generation',
        'Executive Demos',
        'Outreach & Gong',
        'Forecasting',
        'Account Expansion',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "customer-support",
    title: "Customer Support",
    description: "Focuses on CSAT scores, ticket volume, first-response SLA, and help-center documentation.",
    keywords: ["Zendesk", "Intercom", "CSAT", "SLA Management", "Troubleshooting", "Knowledge Base", "Escalations"],
    data: {
      basics: {
        name: 'David Lee',
        objective:
          'Technical Customer Support Specialist with 4+ years resolving SaaS billing, API, and account issues across email, live chat, and phone. Maintained a 98% CSAT rating while handling 55+ tickets daily.',
        email: 'david.lee@example.com',
        phone: '(303) 555-0175',
        website: 'linkedin.com/in/davidleesupport',
        location: 'Denver, CO',
      },
      experience: [
        {
          company: 'HelpDesk Cloud',
          position: 'Tier 2 Technical Support Specialist',
          date: 'Mar 2022 - Present',
          description:
            '- Resolved 50–60 Tier 2 tickets daily across Zendesk and Intercom while holding a 98.2% CSAT score and 14-minute first response time.\n- Wrote 28 step-by-step help center guides and macros that deflected 19% of repeat password and SSO tickets.\n- Partnered with engineering to reproduce and escalate 40+ confirmed bugs using browser console logs and Postman.',
        },
        {
          company: 'Peak Commerce Support',
          position: 'Customer Support Associate',
          date: 'Jun 2020 - Feb 2022',
          description:
            '- Handled 45+ daily live chats and order/refund escalations with a 92% first-contact resolution rate.\n- Trained 4 new support hires on tone guidelines, SLA triage, and de-escalation workflows.',
        },
      ],
      education: [
        { school: 'Front Range Community College', degree: 'A.A. Business Administration', date: 'May 2020', gpa: '3.6' },
      ],
      skills: [
        'Zendesk',
        'Intercom',
        'CSAT Optimization',
        'SLA Triage',
        'API & Log Troubleshooting',
        'Knowledge Base Authoring',
        'Jira Escalations',
        'Live Chat & Email Support',
        'CRM Administration',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    description: "Balances brand identity, campaign assets, print production, and Figma/Adobe speed.",
    keywords: ["Photoshop", "Illustrator", "InDesign", "Branding", "Figma", "Print Production", "Typography", "Art Direction"],
    data: {
      basics: {
        name: 'Jessica Taylor',
        objective:
          'Graphic Designer with 5+ years crafting brand identities, paid social campaigns, and print packaging for consumer and SaaS teams. Delivered visual rebrands for 30+ clients with a 95% repeat engagement rate.',
        email: 'jessica.taylor@example.com',
        phone: '(310) 555-0141',
        website: 'jessicadesigns.com',
        location: 'Los Angeles, CA',
      },
      experience: [
        {
          company: 'Sunbeam Creative Studio',
          position: 'Senior Graphic Designer',
          date: 'Apr 2021 - Present',
          description:
            '- Led visual identity systems, typography guidelines, and packaging rollouts for 30+ DTC and tech clients.\n- Designed 120+ high-converting paid social ad creatives and email templates in Figma and Photoshop, lifting client CTR by 27%.\n- Managed print pre-press specs and vendor proofs for trade-show booths and retail packaging with zero reprint errors.',
        },
        {
          company: 'Westside Media Group',
          position: 'Junior Graphic Designer',
          date: 'Jun 2018 - Mar 2021',
          description:
            '- Built reusable Adobe InDesign and Illustrator brand kits that cut campaign turnaround time from 4 days to 24 hours.\n- Collaborated with copywriters to produce pitch decks, whitepapers, and landing page visuals.',
        },
      ],
      education: [
        { school: 'California Design Institute', degree: 'B.F.A. Graphic Design', date: 'May 2018', gpa: '3.8' },
      ],
      skills: [
        'Adobe Photoshop',
        'Adobe Illustrator',
        'Adobe InDesign',
        'Figma',
        'Brand Identity Systems',
        'Typography & Layout',
        'Packaging & Pre-Press',
        'Paid Social Creative',
        'Motion Graphics Basics',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "hr-manager",
    title: "HR Manager",
    description: "Highlights hiring velocity, retention, HRIS systems, compliance, and onboarding programs.",
    keywords: ["Recruiting", "Onboarding", "Employee Relations", "Workday", "Greenhouse", "Compliance", "Performance Management"],
    data: {
      basics: {
        name: 'James Anderson, SHRM-CP',
        objective:
          'HR Manager with 6+ years leading full-cycle recruiting, employee relations, and onboarding across 200+ person tech and operations teams. Cut new-hire time-to-productivity by 2 weeks and lifted annual retention by 14%.',
        email: 'james.anderson@example.com',
        phone: '(404) 555-0188',
        website: 'linkedin.com/in/jamesandersonhr',
        location: 'Atlanta, GA',
      },
      experience: [
        {
          company: 'PeopleFirst Technologies',
          position: 'Human Resources Manager',
          date: 'Mar 2020 - Present',
          description:
            '- Directed HR operations, performance review cycles, and employee relations for a 220-person hybrid workforce.\n- Redesigned 30-60-90 day onboarding in Workday and Greenhouse, cutting new-hire ramp time by 14 days and lifting 6-month retention to 94%.\n- Partnered with department heads to fill 48 technical and GTM roles in 12 months while lowering agency recruiting spend by $95K.',
        },
        {
          company: 'Peachtree Health Systems',
          position: 'HR Generalist',
          date: 'Jul 2017 - Feb 2020',
          description:
            '- Administered FMLA, ADA, and multi-state labor compliance audits across 4 regional offices.\n- Coached 25 frontline managers on structured interviewing, PIP documentation, and compensation benchmarking.',
        },
      ],
      education: [
        { school: 'Georgia State University', degree: 'M.S. Human Resources Management', date: 'May 2017', gpa: '3.7' },
      ],
      skills: [
        'Full-Cycle Recruiting',
        'Employee Relations',
        'Onboarding Design',
        'Workday & BambooHR',
        'Greenhouse ATS',
        'Performance Reviews',
        'Compensation Benchmarking',
        'US Labor Compliance',
        'SHRM-CP Certified',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "mechanical-engineer",
    title: "Mechanical Engineer",
    description: "Covers CAD modeling, tolerance analysis, prototyping, DFM, and manufacturing cost savings.",
    keywords: ["SolidWorks", "AutoCAD", "GD&T", "DFM", "FEA", "Lean Manufacturing", "Prototyping", "Six Sigma"],
    data: {
      basics: {
        name: 'William Thomas',
        objective:
          'Mechanical Design Engineer with 5+ years developing electro-mechanical assemblies from CAD prototype to high-volume production. Reduced part count by 22% and cut unit manufacturing defects by 35%.',
        email: 'william.thomas@example.com',
        phone: '(313) 555-0156',
        website: 'linkedin.com/in/williamthomasme',
        location: 'Detroit, MI',
      },
      experience: [
        {
          company: 'AutoWorks Precision',
          position: 'Mechanical Design Engineer',
          date: 'Feb 2021 - Present',
          description:
            '- Designed 18 sheet-metal and injection-molded assemblies in SolidWorks with full ASME Y14.5 GD&T drawings.\n- Conducted structural and thermal FEA simulations prior to tooling, preventing 2 costly mold revisions (~$65K saved).\n- Collaborated with CNC and supplier QA teams on DFM improvements that reduced assembly scrap rate by 35%.',
        },
        {
          company: 'Great Lakes Robotics',
          position: 'Manufacturing & Test Engineer',
          date: 'Jun 2019 - Jan 2021',
          description:
            '- Built automated test fixtures and BOM documentation for 4 industrial actuator product lines.\n- Applied Lean and root-cause corrective actions (8D) on the shop floor, cutting unit assembly time by 18 minutes.',
        },
      ],
      education: [
        { school: 'Michigan Technological University', degree: 'B.S. Mechanical Engineering', date: 'May 2019', gpa: '3.6' },
      ],
      skills: [
        'SolidWorks',
        'AutoCAD',
        'ASME GD&T',
        'FEA Simulation',
        'Design for Manufacturing (DFM)',
        'Sheet Metal & Injection Molding',
        'Root Cause Analysis (8D)',
        'Lean Six Sigma',
        'BOM & PLM',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Highlights classroom outcomes, student growth metrics, curriculum design, and EdTech.",
    keywords: ["Curriculum Design", "Classroom Management", "Differentiated Instruction", "EdTech", "STEM", "IEP"],
    data: {
      basics: {
        name: 'Patricia Martinez, M.Ed.',
        objective:
          'State-Certified High School Science Teacher with 6+ years teaching Biology and AP Environmental Science. Lifted standardized state exam pass rates from 74% to 91% across diverse 150-student cohorts.',
        email: 'patricia.martinez@example.com',
        phone: '(602) 555-0192',
        website: 'linkedin.com/in/patriciamartinezedu',
        location: 'Phoenix, AZ',
      },
      experience: [
        {
          company: 'Desert Vista Public High School',
          position: 'Lead High School Science Teacher',
          date: 'Aug 2019 - Present',
          description:
            '- Taught 5 daily sections of Honors Biology and AP Environmental Science (155 students/year), lifting state assessment proficiency by 17 percentage points.\n- Designed tiered lab modules and IEP/504 accommodations using Google Classroom and Pear Deck.\n- Mentored 3 first-year teachers and chaired the 8-teacher Science Department curriculum alignment committee.',
        },
        {
          company: 'Sunridge Middle School',
          position: '7th Grade Science Teacher',
          date: 'Aug 2017 - Jun 2019',
          description:
            '- Built hands-on STEM inquiry labs that raised quarterly assignment completion from 78% to 93%.\n- Maintained weekly bilingual parent progress updates and led the after-school Robotics Club (32 students).',
        },
      ],
      education: [
        { school: 'Arizona State University', degree: 'B.A. Secondary Education (Science)', date: 'May 2017', gpa: '3.9' },
      ],
      skills: [
        'Lesson & Curriculum Design',
        'Classroom Management',
        'Differentiated Instruction',
        'IEP & 504 Accommodations',
        'Formative Assessment',
        'Google Classroom & Canvas',
        'STEM Lab Instruction',
        'Parent Communication',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    description: "Highlights 3-statement modeling, DCF valuation, FP&A variance reporting, and SQL/Excel.",
    keywords: ["Financial Modeling", "FP&A", "DCF Valuation", "Forecasting", "Variance Analysis", "Excel", "SQL", "Power BI"],
    data: {
      basics: {
        name: 'Christopher Garcia',
        objective:
          'Financial Analyst with 4+ years in corporate FP&A and M&A advisory. Built 3-statement operating models for $180M business units and automated monthly variance packs that cut reporting prep time by 40%.',
        email: 'chris.garcia@example.com',
        phone: '(704) 555-0167',
        website: 'linkedin.com/in/chrisgarciafin',
        location: 'Charlotte, NC',
      },
      experience: [
        {
          company: 'Piedmont Capital & Advisory',
          position: 'Financial Analyst — FP&A',
          date: 'May 2021 - Present',
          description:
            '- Owned monthly P&L forecasting, headcount planning, and budget-vs-actual variance analysis for a $180M SaaS business unit.\n- Built dynamic 3-statement and DCF valuation models in Excel for 6 M&A diligence processes ($25M–$120M deal size).\n- Automated Power BI executive cash-flow dashboards powered by SQL queries, reducing close reporting prep from 5 days to 3.',
        },
        {
          company: 'Atlantic Bank Group',
          position: 'Junior Credit & Financial Analyst',
          date: 'Jun 2020 - Apr 2021',
          description:
            '- Analyzed borrower EBITDA, debt-service coverage ratios, and working capital trends for 28 commercial loan renewals.\n- Streamlined quarterly covenant tracking templates in Excel VBA, eliminating manual copy-paste errors.',
        },
      ],
      education: [
        { school: 'UNC Charlotte', degree: 'B.S. Finance', date: 'May 2020', gpa: '3.8' },
      ],
      skills: [
        '3-Statement Modeling',
        'DCF & Comps Valuation',
        'FP&A Budgeting & Forecasting',
        'Variance Analysis',
        'Advanced Excel & VBA',
        'SQL',
        'Power BI',
        'M&A Due Diligence',
        'Unit Economics',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    description: "Showcases product metrics, usability research, design systems, and Figma handoff.",
    keywords: ["Figma", "Design Systems", "User Research", "Prototyping", "Wireframing", "Usability Testing", "WCAG Accessibility"],
    data: {
      basics: {
        name: 'Amanda Robinson',
        objective:
          'Product & UI/UX Designer with 5+ years designing B2B web apps and mobile consumer flows in Figma. Redesigned core onboarding and checkout experiences that lifted activation by 25% and cut support tickets by 31%.',
        email: 'amanda.robinson@example.com',
        phone: '(503) 555-0118',
        website: 'amandarobinson.design',
        location: 'Portland, OR',
      },
      experience: [
        {
          company: 'Cascade AppDev Co.',
          position: 'Senior Product Designer',
          date: 'Mar 2021 - Present',
          description:
            '- Led 22 moderated usability tests and redesigned the 5-step onboarding flow, lifting Day-7 user retention by 25%.\n- Built and documented a 90-component Figma design system with WCAG AA contrast tokens, cutting front-end UI QA bugs by 42%.\n- Partnered daily with 2 PMs and 7 engineers on interactive prototypes, edge states, and responsive mobile specs.',
        },
        {
          company: 'NorthCoast Digital',
          position: 'UI/UX Designer',
          date: 'Jun 2019 - Feb 2021',
          description:
            '- Redesigned checkout and billing settings across web and iOS, reducing cart abandonment by 14%.\n- Synthesized Hotjar heatmaps and customer interviews into prioritized quarterly UX roadmaps.',
        },
      ],
      education: [
        { school: 'Pacific Northwest College of Art', degree: 'B.F.A. Interaction Design', date: 'May 2019', gpa: '3.7' },
      ],
      skills: [
        'Figma & FigJam',
        'Design Systems',
        'Interactive Prototyping',
        'Moderated User Research',
        'Wireframing & User Flows',
        'Usability Testing',
        'WCAG Accessibility',
        'Responsive Web & iOS',
        'HTML/CSS Basics',
      ],
      settings: { color: '#000000' },
    },
  },
  {
    id: "fresh-graduate",
    title: "Fresh Graduate",
    description: "Fresher format highlighting internships, shipped projects, coursework, and campus leadership.",
    keywords: ["Internship", "Projects", "Leadership", "React", "Python", "Git", "SQL", "Entry Level"],
    data: {
      basics: {
        name: 'Daniel Clark',
        objective:
          'Computer Science graduate (May 2025) with 2 full-stack software internships and 3 shipped web applications. Built React and Node.js tools serving 400+ campus users and maintained 85% automated test coverage.',
        email: 'daniel.clark@example.com',
        phone: '(614) 555-0144',
        website: 'github.com/danielclark',
        location: 'Columbus, OH',
      },
      experience: [
        {
          company: 'Buckeye Cloud Startup',
          position: 'Software Engineering Intern',
          date: 'May 2024 - Aug 2024',
          description:
            '- Built a customer analytics dashboard in React, TypeScript, and PostgreSQL used by 60+ internal account reps.\n- Added 35 Jest and Playwright integration tests, catching 4 regressions before release and raising coverage to 85%.\n- Optimized slow table pagination queries, cutting dashboard API response time from 1.2s to 240ms.',
        },
        {
          company: 'Ohio State Coding Club',
          position: 'Club President & Workshop Lead',
          date: 'Sep 2023 - May 2025',
          description:
            '- Organized 5 campus hackathons with 220+ total participants and $4,500 in local tech sponsorships.\n- Taught weekly hands-on Git, React, and REST API workshops for 45+ first- and second-year students.',
        },
      ],
      education: [
        { school: 'Ohio State University', degree: 'B.S. Computer Science', date: 'May 2025', gpa: '3.8' },
      ],
      skills: [
        'JavaScript & TypeScript',
        'React & Next.js',
        'Node.js',
        'Python',
        'PostgreSQL & SQL',
        'Git & GitHub',
        'Jest & Playwright',
        'REST APIs',
        'Docker Basics',
      ],
      settings: { color: '#000000' },
    },
  },
];
