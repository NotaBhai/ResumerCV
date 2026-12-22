export interface RoleGuide {
  id: string;
  seoTitle: string;
  metaDescription: string;
  keywordsMeta: string[];
  h1Subtitle: string;
  recruiterReality: string;
  whatToInclude: { title: string; detail: string }[];
  bulletUpgrades: { weak: string; strong: string; why: string }[];
  commonMistakes: string[];
  howToCustomize: { title: string; text: string }[];
  extraFaqs: { question: string; answer: string }[];
  relatedRoles: string[];
}

export const templateGuides: Record<string, RoleGuide> = {
  'software-engineer': {
    id: 'software-engineer',
    seoTitle: 'Software Engineer Resume Template (Free ATS PDF & Example)',
    metaDescription:
      'Copy our free, ATS-friendly Software Engineer resume template with real system scale metrics. Edit online with zero sign-up and download a clean PDF.',
    keywordsMeta: [
      'software engineer resume template',
      'software developer cv format',
      'ats software engineer resume',
      'programmer resume example free',
      'tech resume template pdf',
    ],
    h1Subtitle:
      'Built for backend, frontend, and full-stack developers who want their code impact noticed without fighting two-column template bugs.',
    recruiterReality:
      'Engineering recruiters spend about ten seconds scanning your top two jobs for three things: your primary language stack, whether you shipped code at real scale, and if you improved speed, reliability, or cost. Fancy skill progress bars do nothing here—clean text and hard numbers get the interview.',
    whatToInclude: [
      {
        title: 'Stack inside the bullets, not just at the bottom',
        detail:
          'Do not dump 25 languages into Skills and write vague bullets above. Mention TypeScript, PostgreSQL, or AWS inside the actual work bullet so reviewers see where you used each tool.',
      },
      {
        title: 'Latency, uptime, and cost numbers',
        detail:
          'Even small numbers beat zero numbers: cutting API response time from 480ms to 140ms, trimming CI build time by 12 minutes, or serving 50K monthly users.',
      },
      {
        title: 'Architecture and ownership',
        detail:
          'Hiring managers look for signs you went beyond picking up Jira tickets—migrations you led, incidents you prevented, or junior teammates you mentored.',
      },
      {
        title: 'Working GitHub or live project link',
        detail:
          'Put one clean LinkedIn or GitHub link in the header. Make sure pinned repos actually have READMEs if you link GitHub.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Worked on backend APIs and fixed bugs in the payment system.',
        strong:
          'Rebuilt Stripe webhook retry handlers in Node.js and PostgreSQL, cutting failed checkout reconciliations by 78% across 120K monthly orders.',
        why: 'Names the stack, the exact fix, and the business outcome instead of generic "fixed bugs."',
      },
      {
        weak: 'Helped improve website speed for customers.',
        strong:
          'Lazy-loaded heavy dashboard charts and trimmed bundle size by 310 KB, lifting mobile Lighthouse performance from 61 to 92.',
        why: 'Shows how you made it faster and gives measurable proof.',
      },
    ],
    commonMistakes: [
      'Using rating bars or percentage circles for skills (e.g., "React: 85%")—ATS parsers skip them and engineers find them meaningless.',
      'Listing every college homework language you touched once five years ago alongside your real production stack.',
      'Writing three-line paragraphs per bullet instead of crisp 1–2 line points a tired tech lead can skim fast.',
    ],
    howToCustomize: [
      {
        title: 'Swap in your real stack in the Summary',
        text: 'Keep the two-sentence format: years of experience, top 3–4 technologies, and your biggest production scale or cost-saving win.',
      },
      {
        title: 'Rewrite your top 4 bullets with numbers',
        text: 'Replace "responsible for" lines with latency drops, test coverage gains, deployment speed, or active user counts.',
      },
      {
        title: 'Group your Skills cleanly',
        text: 'Keep 10–15 tools that match the job post. Cut outdated basics like Microsoft Word or Windows.',
      },
      {
        title: 'Test with a real job posting',
        text: 'Download the PDF or run your draft through our ATS scanner against the exact role before hitting apply.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a Software Engineer resume be one page or two pages?',
        answer:
          'Stick to one page if you have under 7–8 years of experience. Senior or staff engineers with a decade of production systems can use two pages, as long as every line earns its space.',
      },
      {
        question: 'Do tech companies actually use ATS software?',
        answer:
          'Yes—Greenhouse, Lever, Ashby, and Workday power almost every tech application flow. Single-column text PDFs parse cleanly in all of them.',
      },
      {
        question: 'Should I include side projects if I already have full-time experience?',
        answer:
          'Only if the project shows a skill your current job did not—like Rust, Kubernetes, or a live tool with real users. Otherwise, use the space for stronger work bullets.',
      },
    ],
    relatedRoles: ['data-analyst', 'ui-ux-designer', 'fresh-graduate', 'mechanical-engineer'],
  },

  'data-analyst': {
    id: 'data-analyst',
    seoTitle: 'Data Analyst Resume Template (Free ATS Format & SQL Example)',
    metaDescription:
      'Free Data Analyst resume template built around SQL, Python, Tableau, and measurable business wins. Edit online with no sign-up and download PDF.',
    keywordsMeta: [
      'data analyst resume template',
      'data analyst cv example',
      'sql python resume format',
      'business intelligence analyst resume',
      'ats data analyst resume free',
    ],
    h1Subtitle:
      'Shows hiring managers you don’t just pull SQL queries—you save hours, clean broken pipelines, and drive real business decisions.',
    recruiterReality:
      'Data hiring managers get flooded with candidates who list SQL, Python, Tableau, and Power BI. What separates the shortlist from the rejection pile is seeing what question your analysis answered, how big the dataset was, and what changed after you showed the dashboard.',
    whatToInclude: [
      {
        title: 'Your exact BI & query stack',
        detail:
          'Spell out PostgreSQL, BigQuery, Snowflake, dbt, Tableau, Looker, or Power BI so automated keyword screens pick them up.',
      },
      {
        title: 'Time saved by automation',
        detail:
          'Replacing a manual Monday spreadsheet with a self-serve dashboard that saves ops 10 hours a week is one of the strongest analyst bullets you can write.',
      },
      {
        title: 'Experiments and revenue decisions',
        detail:
          'Mention A/B tests, churn cohorts, or pricing models and the conversion or retention lift they uncovered.',
      },
      {
        title: 'Clean data hygiene work',
        detail:
          'Teams love analysts who fix messy tracking—mentioning ETL speedups or data quality checks signals seniority.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Created Tableau dashboards and wrote SQL queries for management.',
        strong:
          'Built self-serve Tableau executive dashboards over BigQuery, cutting weekly ad-hoc SQL requests by 60% and saving analysts 14 hours/week.',
        why: 'Turns a routine task into measurable team leverage.',
      },
      {
        weak: 'Analyzed customer data in Python to understand churn.',
        strong:
          'Segmented 180K user accounts in Python (Pandas) and flagged onboarding drop-off triggers that helped reduce 90-day churn by 11%.',
        why: 'Adds dataset size, method, and real business impact.',
      },
    ],
    commonMistakes: [
      'Listing 15 Python libraries (NumPy, SciPy, Scikit-learn) when the job just needs sharp SQL, Excel, and clear stakeholder communication.',
      'Describing school Kaggle datasets as if they were production business problems without labeling them clearly as Projects.',
      'Forgetting to mention who used your dashboards—finance, marketing, product, or C-suite.',
    ],
    howToCustomize: [
      {
        title: 'Match the BI tool in the job post',
        text: 'If the posting asks for Power BI and Snowflake, put those front and center in your summary and top job.',
      },
      {
        title: 'Attach a decision to every dashboard bullet',
        text: 'Add a short clause at the end showing what the team did with your numbers—cut spend, fixed a funnel leak, or sped up reporting.',
      },
      {
        title: 'Keep Excel honest and specific',
        text: 'Mention pivot tables, XLOOKUP, Power Query, or financial modeling rather than just writing "Microsoft Excel."',
      },
      {
        title: 'Run an ATS keyword check',
        text: 'Paste the job description into our scanner after editing to make sure terms like ETL, A/B Testing, or cohort analysis aren’t missing.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should I put a portfolio link on a Data Analyst resume?',
        answer:
          'Yes, if you have 2–3 clean Tableau Public dashboards or GitHub notebooks with clear business summaries. Skip broken or half-finished links.',
      },
      {
        question: 'How do I transition into Data Analytics with unrelated job history?',
        answer:
          'Highlight every spreadsheet, reporting, or forecasting task you owned in your past job—even in operations, retail, or support—and pair it with 2 real SQL/BI projects.',
      },
      {
        question: 'Is GPA still needed for Data Analyst roles?',
        answer:
          'Only if you graduated within the last 2 years and your GPA is 3.5 or higher. Otherwise remove it and keep the focus on work impact.',
      },
    ],
    relatedRoles: ['financial-analyst', 'software-engineer', 'digital-marketer', 'accountant'],
  },

  'digital-marketer': {
    id: 'digital-marketer',
    seoTitle: 'Digital Marketer Resume Template (Free ATS CV & Example)',
    metaDescription:
      'Free Digital Marketer resume template built around ROAS, SEO growth, CAC, and conversion rates. Edit in your browser with no sign-up and export PDF.',
    keywordsMeta: [
      'digital marketer resume template',
      'digital marketing resume example',
      'seo specialist cv format free',
      'performance marketing resume',
      'marketing manager resume template pdf',
    ],
    h1Subtitle:
      'Skip fluffy marketing buzzwords. Show hiring managers the traffic, ROAS, pipeline, and conversion lifts you actually drove.',
    recruiterReality:
      'Marketing leads spot fake "growth hacker" resumes in two seconds. Saying you "managed social media and ran Google Ads" tells them nothing—everyone who boosted one post claims that. Put your monthly budget size, ROAS or CAC change, organic traffic jump, or email conversion rate right in the first three bullets.',
    whatToInclude: [
      {
        title: 'Budget scale and channel mix',
        detail:
          'Managing $2K/month feels very different from managing $80K/month across Google Search, LinkedIn, and Meta. Always state the spend tier.',
      },
      {
        title: 'Efficiency metrics (ROAS, CAC, CPL)',
        detail:
          'Anyone can buy clicks by burning cash. Show how you lowered cost per acquisition or improved return on ad spend.',
      },
      {
        title: 'Organic SEO & content numbers',
        detail:
          'Share non-branded traffic growth, ranking keywords, or demo sign-ups generated from content—not vanity impressions.',
      },
      {
        title: 'Specific MarTech tools',
        detail:
          'ATS filters actively search for GA4, HubSpot, Klaviyo, Semrush, Ahrefs, Looker Studio, and Meta Ads Manager.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Managed company SEO and social media accounts to grow brand awareness.',
        strong:
          'Scaled non-branded organic blog traffic from 22K to 64K monthly visits (+190%) in 12 months by rebuilding technical SEO and 35 comparison pages.',
        why: '"Brand awareness" sounds unmeasurable. Real traffic numbers and specific actions prove skill.',
      },
      {
        weak: 'Responsible for running paid ad campaigns on Google and Facebook.',
        strong:
          'Managed $45K/month across Google Search and Meta Ads, cutting blended CAC by 26% while holding a 3.4x ROAS.',
        why: 'Shows budget ownership and profitability.',
      },
    ],
    commonMistakes: [
      'Writing generic marketing clichés like "passionate storyteller" or "creative guru" in the summary instead of channels and results.',
      'Reporting only vanity numbers ("reached 500K impressions") without tying them to leads, sign-ups, or revenue.',
      'Using bright multi-column Canva templates that look flashy to friends but scramble your job titles inside Workday or Greenhouse.',
    ],
    howToCustomize: [
      {
        title: 'Lead with your strongest channel',
        text: 'If you are applying for a Performance Marketing role, put paid ads and ROAS first in your summary; if it is Content/SEO, lead with organic growth.',
      },
      {
        title: 'Plug your real numbers into the Experience block',
        text: 'Check GA4, HubSpot, or ad accounts from your last role for exact traffic %, budget size, and conversion lifts.',
      },
      {
        title: 'Trim irrelevant tools',
        text: 'Keep the 8–10 marketing platforms you actually know well. Drop generic filler like "Teamwork" from Skills.',
      },
      {
        title: 'Roast your draft before sending',
        text: 'Run your finished text through our Resume Roast tool to make sure zero marketing fluff snuck into your bullets.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a Digital Marketer use a creative multi-column Canva resume?',
        answer:
          'Only if you are handing a printed copy directly to someone. For online job portals (LinkedIn, Greenhouse, Lever, Workday), a clean single-column ATS resume like this template parses far more reliably.',
      },
      {
        question: 'What if my company didn’t let me see exact revenue numbers?',
        answer:
          'Use the metrics you could see: click-through rate (CTR), cost per lead (CPL), landing page conversion rate, email open/reply rate, or organic traffic percentage growth.',
      },
      {
        question: 'Should I include Google or HubSpot certifications?',
        answer:
          'Yes—especially early in your career. Add current certifications (GA4, Google Ads Search, HubSpot Inbound) in Education or at the end of Skills.',
      },
    ],
    relatedRoles: ['sales-executive', 'graphic-designer', 'data-analyst', 'ui-ux-designer'],
  },

  'project-manager': {
    id: 'project-manager',
    seoTitle: 'Project Manager Resume Template (Free ATS Agile & PMP Format)',
    metaDescription:
      'Free Project Manager resume template highlighting delivery timelines, budgets, Agile/Scrum, and stakeholder alignment. Edit online and download PDF.',
    keywordsMeta: [
      'project manager resume template',
      'it project manager cv example',
      'scrum master resume format',
      'pmp resume template free',
      'agile project manager resume',
    ],
    h1Subtitle:
      'Designed to prove you ship complex projects on time and on budget—not just schedule status meetings.',
    recruiterReality:
      'Hiring managers know the difference between a note-taker and a true Project Manager. They scan immediately for team size, project dollar value, delivery track record, and how you handled scope creep or vendor delays.',
    whatToInclude: [
      {
        title: 'Project budget and headcount',
        detail:
          'Mention the size of teams you coordinated (e.g., 14 engineers + 3 QA) and budget ownership ($500K–$3M) so recruiters gauge your seniority.',
      },
      {
        title: 'On-time / under-budget proof',
        detail:
          'Highlight launches delivered ahead of schedule, sprint predictability jumps, or vendor overruns you avoided.',
      },
      {
        title: 'Delivery methodology & tools',
        detail:
          'Include Agile, Scrum, Kanban, Waterfall, JIRA, Confluence, Asana, Smartsheet, and MS Project where you truly used them.',
      },
      {
        title: 'Certifications near the top',
        detail:
          'If you hold PMP, CSM, PSM I, or PRINCE2, put the acronym right next to your name in the header.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Managed cross-functional teams using Agile methodologies and JIRA.',
        strong:
          'Led 3 Scrum pods (18 engineers and designers) to launch a $2.1M billing migration 2 weeks ahead of schedule while keeping scope creep under 4%.',
        why: 'Replaces generic Agile wording with real team size, budget, and delivery outcome.',
      },
      {
        weak: 'Responsible for tracking project risks and updating stakeholders.',
        strong:
          'Built weekly JIRA dependency boards and executive risk reviews, cutting cross-team release blockers from 5 days to 36 hours.',
        why: 'Shows the concrete process fix and measurable time saved.',
      },
    ],
    commonMistakes: [
      'Listing "conducted daily standups and sprint retrospectives" as achievements—those are baseline routines, not wins.',
      'Leaving out the actual product or industry (e.g., healthcare IT, fintech, construction, SaaS).',
      'Hiding PMP or Scrum Master credentials at the very bottom where automated keyword checks or skimmers miss them.',
    ],
    howToCustomize: [
      {
        title: 'Add your credential next to your name',
        text: 'If you have PMP, CAPM, or CSM, keep it in your name line just like the demo above.',
      },
      {
        title: 'Quantify every role’s scale',
        text: 'Add team size, budget range, number of concurrent projects, and delivery rate to your first two jobs.',
      },
      {
        title: 'Align terminology to the company',
        text: 'Tech firms expect "sprint velocity, JIRA, release readiness"; enterprise/ops firms look for "RAID logs, Gantt, vendor SLAs, CapEx."',
      },
      {
        title: 'Keep it crisp at 1–2 pages',
        text: 'Trim older coordinator tasks down to 1–2 lines so recent senior delivery stands out.',
      },
    ],
    extraFaqs: [
      {
        question: 'Is PMP required on a Project Manager resume?',
        answer:
          'Not everywhere—startups and SaaS companies often care more about shipped software track record than PMP. Enterprise, finance, healthcare, and government roles frequently filter for PMP or CSM.',
      },
      {
        question: 'What is the difference between a Project Manager and Product Manager resume?',
        answer:
          'Project Managers emphasize delivery speed, budgets, risk control, and cross-team execution. Product Managers emphasize customer discovery, roadmap strategy, and product adoption metrics.',
      },
      {
        question: 'Can I use this template as a Scrum Master or Program Manager?',
        answer:
          'Yes. Swap the title in your summary and adjust bullets to highlight either sprint coaching/impediment removal (Scrum Master) or multi-workstream governance (Program Manager).',
      },
    ],
    relatedRoles: ['software-engineer', 'hr-manager', 'accountant', 'mechanical-engineer'],
  },

  'registered-nurse': {
    id: 'registered-nurse',
    seoTitle: 'Registered Nurse (RN) Resume Template (Free Hospital ATS Format)',
    metaDescription:
      'Free Registered Nurse resume template tailored for ER, ICU, Med-Surg, and Telemetry RNs. Highlights unit size, Epic EMR, and BLS/ACLS credentials.',
    keywordsMeta: [
      'registered nurse resume template',
      'rn resume example free',
      'hospital nursing cv format',
      'new grad nurse resume template',
      'ats nursing resume',
    ],
    h1Subtitle:
      'Built for hospital and clinic nurse recruiters who check your RN license, unit acuity, EMR system, and certifications in five seconds.',
    recruiterReality:
      'Hospital nurse recruiters are not looking for creative design—they need fast clinical clarity. They check your active RN/BSN credentials, exact unit type (ER, ICU, Telemetry, Med-Surg), bed count and patient ratio, Epic or Cerner familiarity, and active BLS/ACLS dates.',
    whatToInclude: [
      {
        title: 'Credentials right after your name',
        detail:
          'Put "RN, BSN" on your header line, and list active BLS, ACLS, PALS, or NIHSS in your Skills or Education section.',
      },
      {
        title: 'Unit type, bed count, and ratios',
        detail:
          'Say "42-bed Level II Trauma ER" or "28-bed Telemetry unit (1:4 ratio)"—clinical managers immediately understand your workload.',
      },
      {
        title: 'Exact EHR/EMR software',
        detail:
          'Hospital ATS portals search directly for Epic, Cerner, Meditech, or PointClickCare.',
      },
      {
        title: 'Safety, quality, and precepting',
        detail:
          'Mention sepsis compliance, barcode medication accuracy, fall prevention, or precepting new-grad nurses.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Took care of patients in the emergency room and gave medications.',
        strong:
          'Delivered direct triage and acute bedside care for 18–25 patients per shift in a 42-bed Level II Trauma ER with 100% barcode medication compliance.',
        why: 'Gives unit acuity, shift volume, and safety accuracy.',
      },
      {
        weak: 'Helped train new nurses on our floor.',
        strong:
          'Precepted 6 newly licensed RNs on sepsis escalation protocols, IV cannulation, and Epic discharge charting.',
        why: 'Shows clinical leadership and specific competencies taught.',
      },
    ],
    commonMistakes: [
      'Forgetting to list which EMR platform (Epic, Cerner, Meditech) you chart in.',
      'Leaving out unit specifics—saying "Staff Nurse at City Hospital" without naming ICU, ER, L&D, or Med-Surg.',
      'Using multi-column templates with decorative medical icons that break hospital Workday/Taleo applications.',
    ],
    howToCustomize: [
      {
        title: 'Put your RN license state and certs clearly',
        text: 'Add your active state or compact multistate RN license status in the header or Skills so travel and staff recruiters know immediately.',
      },
      {
        title: 'Specify your unit and patient ratio',
        text: 'Edit the demo hospital lines with your true unit specialty, bed count, and nurse-to-patient ratio.',
      },
      {
        title: 'Mirror clinical skills from the posting',
        text: 'Include exact procedures like ventilator management, central lines, cardiac monitoring, or wound care if they match your experience.',
      },
      {
        title: 'Export a clean single-column PDF',
        text: 'Hospital HR systems heavily favor plain black-and-white or navy text PDFs with zero photos.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should I put my RN license number on my resume?',
        answer:
          'You don’t need to print the exact license number on public job boards for privacy—write "Active RN License (FL / Compact)" and share the number on the formal HR application form.',
      },
      {
        question: 'Can a new-grad nurse use this template?',
        answer:
          'Yes. Put your BSN and clinical rotations (unit name, hospital, and total clinical hours) right under Education or Clinical Experience.',
      },
      {
        question: 'Should Registered Nurses include a photo on their resume?',
        answer:
          'No. In the US, UK, Canada, and Australia, hospital HR systems reject or strip photos, and ATS parsers can choke on embedded images.',
      },
    ],
    relatedRoles: ['customer-support', 'teacher', 'hr-manager', 'fresh-graduate'],
  },

  'accountant': {
    id: 'accountant',
    seoTitle: 'Accountant Resume Template (Free CPA & GAAP ATS Format)',
    metaDescription:
      'Free Accountant resume template built for CPAs, staff accountants, and controllers. Highlights month-end close, GAAP, NetSuite, and clean audits.',
    keywordsMeta: [
      'accountant resume template',
      'cpa resume format free',
      'senior accountant cv example',
      'staff accountant resume pdf',
      'ats accounting resume',
    ],
    h1Subtitle:
      'Structured for controllers and finance directors looking for close speed, GAAP accuracy, ERP systems, and clean audit track records.',
    recruiterReality:
      'Finance hiring managers want accuracy, speed, and zero surprises. Simply writing "handled month-end close and AP/AR" makes every candidate sound identical. Saying how many entities you closed, how many days you shaved off the close, and which ERP (NetSuite, SAP, QuickBooks) you used puts you straight into the interview pile.',
    whatToInclude: [
      {
        title: 'Month-end close cycle improvements',
        detail:
          'State how many days your close took (e.g., cut from 11 days to 5) and how many entities or accounts you reconciled.',
      },
      {
        title: 'ERP and accounting software',
        detail:
          'Explicitly list NetSuite, SAP, Oracle, QuickBooks, BlackLine, Bill.com, and Excel (Pivot Tables, XLOOKUP, macros).',
      },
      {
        title: 'Audit and compliance results',
        detail:
          'Clean external audits, zero material weaknesses, SOX controls, or ASC 606/842 implementations carry serious weight.',
      },
      {
        title: 'Dollar volume and tax forms',
        detail:
          'Mention ledger scale ($45M+ reconciled) or tax filings (Forms 1120, 1065, multi-state sales tax) when relevant.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Managed month-end close and reconciled accounts.',
        strong:
          'Owned month-end close across 5 corporate entities in NetSuite, shortening close timeline from 11 business days to 5 with zero audit adjustments.',
        why: 'Specifies entity count, software, days saved, and accuracy.',
      },
      {
        weak: 'Prepared tax returns and financial statements for clients.',
        strong:
          'Prepared federal and state corporate tax returns (Forms 1120, 1065) for 35+ mid-market clients and automated bank reconciliations saving 12 hrs/month.',
        why: 'Names exact tax forms, client volume, and efficiency gain.',
      },
    ],
    commonMistakes: [
      'Omitting ERP software names—finance teams rarely want to train someone from scratch on NetSuite or SAP if the job requires it.',
      'Not specifying US GAAP, IFRS, or tax focus clearly in the top summary.',
      'Leaving out CPA progress (e.g., "CPA Candidate — 3/4 exams passed") if you are actively pursuing licensure.',
    ],
    howToCustomize: [
      {
        title: 'Clarify CPA status in the header or summary',
        text: 'If licensed, keep CPA beside your name; if in progress, note passed exam sections in Education.',
      },
      {
        title: 'Add ledger size and entity count',
        text: 'Even rough scale ("$20M annual revenue" or "3 subsidiaries") helps controllers match your background to their company size.',
      },
      {
        title: 'Highlight automation wins',
        text: 'Mention Excel macros, BlackLine rules, or AP workflow automation that reduced manual errors.',
      },
      {
        title: 'Check against the job post',
        text: 'Use our ATS scanner to confirm keywords like ASC 606, accruals, intercompany, or payroll reconciliation are present if asked for.',
      },
    ],
    extraFaqs: [
      {
        question: 'Can bookkeepers or junior staff accountants use this template?',
        answer:
          'Yes. Adjust the summary to focus on AP/AR, payroll, bank reconciliations, QuickBooks/Xero, and monthly reporting accuracy.',
      },
      {
        question: 'Should I keep "Excel" in my skills list as an Accountant?',
        answer:
          'Yes, just make it concrete—"Advanced Excel (Pivot Tables, VLOOKUP/XLOOKUP, Power Query, VBA)"—so it reads senior rather than basic.',
      },
      {
        question: 'What accent color works best for accounting and finance resumes?',
        answer:
          'Classic Black (#000000) or Navy Blue (#1E3A8A). Finance hiring teams strongly prefer traditional, conservative formatting.',
      },
    ],
    relatedRoles: ['financial-analyst', 'project-manager', 'hr-manager', 'data-analyst'],
  },

  'sales-executive': {
    id: 'sales-executive',
    seoTitle: 'Sales Executive Resume Template (Free Quota & ARR ATS Example)',
    metaDescription:
      'Free Sales Executive & Account Executive resume template built around quota attainment, ARR closed, ACV, and Salesforce pipeline.',
    keywordsMeta: [
      'sales executive resume template',
      'account executive resume example',
      'b2b sales cv format free',
      'saas sales resume template',
      'ats sales resume',
    ],
    h1Subtitle:
      'Sales VPs skim straight for numbers: quota attainment, ARR generated, deal size, and rank on the floor.',
    recruiterReality:
      'A sales resume without numbers fails instantly. If you didn’t hit quota or grow a territory, hiring managers assume you missed target. Put your % quota attainment, annual ARR or revenue closed, average deal size (ACV), and sales cycle length right at the front of every job.',
    whatToInclude: [
      {
        title: 'Quota attainment percentages',
        detail:
          'State exact percentages ("142% of $900K quota") and how many consecutive quarters or years you hit target.',
      },
      {
        title: 'Average deal size & buyer persona',
        detail:
          'Closing $5K SMB deals over the phone is different from closing $120K enterprise contracts with CFOs. Name your ACV and buyer.',
      },
      {
        title: 'Self-sourced vs. inbound pipeline',
        detail:
          'Show what percentage of your pipeline you prospected yourself through cold outbound, Outreach, or LinkedIn.',
      },
      {
        title: 'Sales stack & methodology',
        detail:
          'Mention Salesforce, HubSpot, Gong, Outreach, SalesLoft, MEDDIC, or Challenger where relevant.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Responsible for closing B2B SaaS deals and managing Salesforce.',
        strong:
          'Closed $1.28M in net-new ARR (142% of $900K annual quota), ranking #2 out of 18 commercial Account Executives.',
        why: 'Gives exact revenue, quota %, and stack ranking—the three numbers sales leaders care about most.',
      },
      {
        weak: 'Prospected new leads through cold calls and emails.',
        strong:
          'Self-sourced 38% of closed-won pipeline through multi-touch outbound sequences in Outreach and LinkedIn Sales Navigator.',
        why: 'Proves outbound grit with a real pipeline contribution figure.',
      },
    ],
    commonMistakes: [
      'Writing fluffy lines like "hungry closer" or "people person" with zero revenue or quota figures underneath.',
      'Hiding missed or soft numbers behind vague phrasing—instead, share wins like "#1 in ramp speed" or "built $650K qualified pipeline in Q1."',
      'Sending a two-page wall of text; top sales reps pitch concisely on one sharp page.',
    ],
    howToCustomize: [
      {
        title: 'Lead your Summary with 3 headline stats',
        text: 'Years in B2B sales + deal size range + cumulative ARR or average quota attainment.',
      },
      {
        title: 'Put the dollar/percentage win first in each bullet',
        text: 'Start with "Closed $X...", "Ranked #X...", or "Exceeded quota by X%..." so skimmers see proof immediately.',
      },
      {
        title: 'Name the CRM and sales tools',
        text: 'Include Salesforce, HubSpot, Gong, ZoomInfo, or Apollo if mentioned in the job description.',
      },
      {
        title: 'Keep bullets punchy and crisp',
        text: 'Aim for 3–4 one-to-two-line bullets per role, then export directly to PDF.',
      },
    ],
    extraFaqs: [
      {
        question: 'What if I was an SDR/BDR moving into an Account Executive role?',
        answer:
          'Highlight meetings booked vs. quota, pipeline dollars generated from your demos, and any closing or discovery shadowing you handled.',
      },
      {
        question: 'Should Sales Executives keep their resume to one page?',
        answer:
          'Almost always yes—unless you have 10+ years of enterprise VP/Director leadership. Concise selling starts with your own resume.',
      },
      {
        question: 'Is it okay to share revenue numbers without breaking NDA?',
        answer:
          'Yes—use percentages ("135% of quota"), deal size ranges ("$30K–$90K ACV"), or personal bookings rather than confidential private company totals.',
      },
    ],
    relatedRoles: ['digital-marketer', 'customer-support', 'project-manager', 'hr-manager'],
  },

  'customer-support': {
    id: 'customer-support',
    seoTitle: 'Customer Support Resume Template (Free CSAT & Zendesk ATS Format)',
    metaDescription:
      'Free Customer Support & Technical Support resume template highlighting CSAT scores, ticket volume, SLA speed, and Zendesk/Intercom skills.',
    keywordsMeta: [
      'customer support resume template',
      'customer service cv example free',
      'technical support specialist resume',
      'zendesk support resume format',
      'ats customer service resume',
    ],
    h1Subtitle:
      'Prove you solve tricky customer problems fast and keep CSAT high—without sounding like a generic call-center script.',
    recruiterReality:
      'Support managers look for reliability under volume, clear written tone, and technical curiosity. Anyone can write "helped customers via email." Candidates who list their CSAT %, daily ticket volume, first-response time, and help-doc writing stand out immediately.',
    whatToInclude: [
      {
        title: 'CSAT & resolution metrics',
        detail:
          'Share your CSAT score (e.g., 97%–98%), first-contact resolution rate, and average daily tickets or chats handled.',
      },
      {
        title: 'Ticketing & debugging tools',
        detail:
          'Name Zendesk, Intercom, Freshdesk, Jira, Postman, Chrome DevTools, or Stripe dashboard if you handle SaaS/tech support.',
      },
      {
        title: 'Self-serve deflection & documentation',
        detail:
          'Writing help-center articles or macros that cut repeat tickets shows you improve the whole team, not just your own queue.',
      },
      {
        title: 'Escalation and bug reproduction',
        detail:
          'Support leads love reps who hand clean bug reports with logs and reproduction steps to engineering.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Answered customer support tickets and resolved complaints.',
        strong:
          'Resolved 50+ Tier 2 email and chat tickets daily in Zendesk while maintaining a 98.2% CSAT score and 14-minute first response.',
        why: 'Shows volume, channel, tool, quality, and speed in one clean line.',
      },
      {
        weak: 'Created help articles for users.',
        strong:
          'Authored 28 troubleshooting guides and macros that deflected 19% of repeat billing and SSO login tickets.',
        why: 'Connects documentation directly to lower ticket load.',
      },
    ],
    commonMistakes: [
      'Listing soft-skill clichés ("friendly, empathetic, patient") without pairing them with real CSAT or retention outcomes.',
      'Leaving out technical tools like Jira, SQL basics, API logs, or CRM systems when applying to SaaS support roles.',
      'Forgetting to mention onboarding or training newer support teammates.',
    ],
    howToCustomize: [
      {
        title: 'Match the support tier',
        text: 'For Tier 1/Retail, highlight volume, de-escalation, and speed; for Tier 2/SaaS, emphasize logs, API debugging, and Jira escalations.',
      },
      {
        title: 'Add your exact CSAT and ticket volume',
        text: 'Check your Zendesk/Intercom profile before writing so every number is accurate.',
      },
      {
        title: 'Use clean error-free writing',
        text: 'Support roles judge your writing quality immediately—run a spell check and keep every bullet parallel.',
      },
      {
        title: 'Test against the job post',
        text: 'Run our free ATS check to ensure required CRM or ticketing software names are included.',
      },
    ],
    extraFaqs: [
      {
        question: 'What if my previous employer didn’t track CSAT scores?',
        answer:
          'Use ticket volume per day, average handle/response time, QA audit scores, or how many new reps you trained.',
      },
      {
        question: 'Can I use this template for Customer Success Manager (CSM) roles?',
        answer:
          'Yes—shift the focus from ticket resolution to customer onboarding, account renewals, net revenue retention (NRR), and QBRs.',
      },
      {
        question: 'Should I include retail or food service experience?',
        answer:
          'If you are early in your career, yes—focus on high-volume rush handling, conflict de-escalation, and POS accuracy.',
      },
    ],
    relatedRoles: ['sales-executive', 'registered-nurse', 'fresh-graduate', 'teacher'],
  },

  'graphic-designer': {
    id: 'graphic-designer',
    seoTitle: 'Graphic Designer Resume Template (Free ATS Portfolio-Ready CV)',
    metaDescription:
      'Free Graphic Designer resume template that passes online ATS portals while linking straight to your portfolio. Includes Adobe & Figma bullet examples.',
    keywordsMeta: [
      'graphic designer resume template',
      'graphic design cv format free',
      'creative resume ats friendly',
      'adobe illustrator photoshop resume',
      'brand designer resume example',
    ],
    h1Subtitle:
      'Save your visual flair for your portfolio. Use an ATS-safe resume to actually reach the Creative Director’s inbox.',
    recruiterReality:
      'This catches many designers off guard: even design agencies and consumer brands use Workday, Greenhouse, or Lever to collect applications. Over-designed PDF resumes built in Illustrator often export as scrambled paths or unreadable text. Keep the resume ultra-clean, put your portfolio URL right at the top, and let your portfolio show your visual taste.',
    whatToInclude: [
      {
        title: 'Clickable portfolio URL in the header',
        detail:
          'Your portfolio link is the #1 click for a design lead. Put it clearly next to your email and location.',
      },
      {
        title: 'Design deliverables & business impact',
        detail:
          'Mention packaging, brand kits, social ad sets, or decks—and add CTR lifts, client count, or turnaround speedups.',
      },
      {
        title: 'Print vs. digital production fluency',
        detail:
          'Calling out pre-press specs, bleed/CMYK vendor proofs, or Figma responsive components shows you ship production-ready files.',
      },
      {
        title: 'Exact Adobe + Figma stack',
        detail:
          'Include Photoshop, Illustrator, InDesign, Figma, After Effects, and print/packaging prep cleanly in Skills.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Designed social media graphics and logos in Photoshop and Illustrator.',
        strong:
          'Created 120+ paid social creatives and brand guidelines in Figma and Photoshop for 14 DTC brands, boosting average ad CTR by 27%.',
        why: 'Shows volume, client scale, tools, and campaign performance.',
      },
      {
        weak: 'Worked on print materials and brochures for clients.',
        strong:
          'Prepared print pre-press mechanicals and vendor proofs for retail packaging and trade-show displays across 30+ launches with zero reprint defects.',
        why: 'Demonstrates real production discipline.',
      },
    ],
    commonMistakes: [
      'Exporting your resume as an outlined Illustrator image—to an ATS parser, an outlined PDF looks completely blank.',
      'Forgetting to check your portfolio link before applying (broken links or password-protected sites without the password included).',
      'Listing "Creativity" and "Eye for design" in Skills instead of actual tools and production deliverables.',
    ],
    howToCustomize: [
      {
        title: 'Put your portfolio domain first',
        text: 'Replace jessicadesigns.com in the Website field with your real Behance, Dribbble, or personal portfolio URL.',
      },
      {
        title: 'Pick a subtle accent color',
        text: 'Try Navy (#1E3A8A) or Slate (#334155) in the preview switcher above for crisp editorial contrast without breaking ATS parsing.',
      },
      {
        title: 'Tie visuals to outcomes',
        text: 'Add turnaround time reductions, conversion lifts, or brand consistency wins to your bullets.',
      },
      {
        title: 'Keep a separate visual CV only for direct emails',
        text: 'Use this clean PDF for every online job form, and save bespoke visual layouts strictly for direct studio intros.',
      },
    ],
    extraFaqs: [
      {
        question: 'Won’t a simple black-and-white resume look boring for a Graphic Designer?',
        answer:
          'Creative Directors judge your visual taste on your portfolio site, not on a 1-page HR form. A clean, well-spaced typographic resume actually reads as confident and senior—and passes ATS portals.',
      },
      {
        question: 'Should I include freelance work on my Graphic Designer resume?',
        answer:
          'Yes—group steady freelance work under a single "Freelance Brand & Graphic Designer" entry with client counts and notable deliverables.',
      },
      {
        question: 'What tools should every Graphic Designer list right now?',
        answer:
          'Adobe Photoshop, Illustrator, and InDesign plus Figma are standard across agencies and in-house teams; add After Effects or Premiere if you touch motion.',
      },
    ],
    relatedRoles: ['ui-ux-designer', 'digital-marketer', 'fresh-graduate', 'software-engineer'],
  },

  'hr-manager': {
    id: 'hr-manager',
    seoTitle: 'HR Manager Resume Template (Free People Ops & Recruiting ATS CV)',
    metaDescription:
      'Free HR Manager resume template built around hiring speed, onboarding retention, Workday/Greenhouse HRIS, and labor compliance.',
    keywordsMeta: [
      'hr manager resume template',
      'human resources cv example free',
      'hr generalist resume format',
      'people operations resume pdf',
      'ats hr resume',
    ],
    h1Subtitle:
      'Built for HR Directors and VPs of People who look for headcount scale, retention gains, HRIS expertise, and compliance rigor.',
    recruiterReality:
      'Ironically, HR leaders read more terrible resumes than anyone—so they notice lazy formatting instantly. They look for how large a workforce you supported, how many roles you hired, how you improved retention or onboarding, and which HRIS/ATS platforms you know.',
    whatToInclude: [
      {
        title: 'Company headcount & multi-state scope',
        detail:
          'Supporting 40 local employees is very different from supporting 250 hybrid staff across multiple states.',
      },
      {
        title: 'Recruiting & retention numbers',
        detail:
          'Include roles filled, time-to-fill drops, recruiting agency fees saved, or 6-month retention improvements.',
      },
      {
        title: 'HRIS & ATS software',
        detail:
          'Name Workday, BambooHR, Rippling, ADP, Gusto, Greenhouse, or Lever clearly.',
      },
      {
        title: 'Compliance & employee relations',
        detail:
          'Mention FMLA, ADA, multi-state labor audits, compensation bands, and structured performance reviews.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Managed hiring, onboarding, and employee relations for the company.',
        strong:
          'Redesigned 30-60-90 day onboarding in Workday and Greenhouse for a 220-person workforce, cutting new-hire ramp time by 14 days and lifting 6-month retention to 94%.',
        why: 'Adds workforce scale, specific tools, and measurable onboarding impact.',
      },
      {
        weak: 'Recruited candidates for different departments.',
        strong:
          'Filled 48 technical and GTM roles in 12 months through direct sourcing, saving $95K in third-party agency fees.',
        why: 'Proves recruiting volume and direct cost savings.',
      },
    ],
    commonMistakes: [
      'Using vague phrases like "championed company culture" without naming the concrete program, survey score, or retention lift.',
      'Hiding SHRM-CP, SHRM-SCP, or PHR certifications at the bottom instead of right next to your name.',
      'Omitting which HRIS/ATS tools you actually configured vs. just logged into.',
    ],
    howToCustomize: [
      {
        title: 'Put SHRM or PHR in your header',
        text: 'Place your active HR certification beside your name just like the demo template.',
      },
      {
        title: 'Specify whether you lean HRBP, Talent, or Generalist',
        text: 'Adjust your two-sentence summary to highlight either full-cycle HR operations, recruiting scale, or compliance & employee relations.',
      },
      {
        title: 'List exact platforms you’ve run',
        text: 'Swap in the exact payroll, HRIS, and ATS tools you used (e.g., Rippling, ADP Workforce Now, Lever).',
      },
      {
        title: 'Keep tone clear and direct',
        text: 'Avoid corporate jargon and stick to headcount numbers, savings, and policy outcomes.',
      },
    ],
    extraFaqs: [
      {
        question: 'Can an HR Generalist or People Ops Specialist use this template?',
        answer:
          'Yes—simply update the job title and summary to HR Generalist and highlight payroll, benefits administration, onboarding, and compliance support.',
      },
      {
        question: 'Should HR Managers include a two-page resume?',
        answer:
          'If you have 7+ years across multiple companies, two pages is fine; under 7 years, one tight page performs best.',
      },
      {
        question: 'How do I show confidential employee relations work safely?',
        answer:
          'Describe the process and scale without naming individuals—"Conducted 30+ internal investigations and coached 25 managers on compliant PIP documentation."',
      },
    ],
    relatedRoles: ['project-manager', 'accountant', 'customer-support', 'teacher'],
  },

  'mechanical-engineer': {
    id: 'mechanical-engineer',
    seoTitle: 'Mechanical Engineer Resume Template (Free CAD & DFM ATS Format)',
    metaDescription:
      'Free Mechanical Engineer resume template highlighting SolidWorks, GD&T, FEA, prototyping, and manufacturing cost savings. Edit and export PDF free.',
    keywordsMeta: [
      'mechanical engineer resume template',
      'cad design engineer cv example',
      'manufacturing engineer resume free',
      'solidworks mechanical resume format',
      'ats engineering resume',
    ],
    h1Subtitle:
      'Built for design, manufacturing, and test engineers who want their CAD, GD&T, and shop-floor cost reductions clearly visible.',
    recruiterReality:
      'Engineering managers want to know what physical hardware you actually designed, tested, or put into production. They scan fast for CAD tools (SolidWorks, Creo, NX, AutoCAD), GD&T standards, prototyping methods (CNC, sheet metal, injection molding), and measurable scrap or tooling savings.',
    whatToInclude: [
      {
        title: 'CAD, CAE, and PLM stack',
        detail:
          'List SolidWorks, AutoCAD, Creo, CATIA, ANSYS, or Windchill explicitly so manufacturing ATS filters match them.',
      },
      {
        title: 'Fabrication processes & standards',
        detail:
          'Mention ASME Y14.5 GD&T, sheet metal bending, injection molding, CNC machining, and tolerance stack-ups.',
      },
      {
        title: 'Tooling & scrap cost savings',
        detail:
          'Catching a defect in FEA before cutting steel or simplifying an assembly from 8 parts to 3 saves tens of thousands of dollars—put that in your bullets.',
      },
      {
        title: 'Testing & root cause methods',
        detail:
          'Mention test fixtures you built, 8D corrective actions, FMEA, or Lean Six Sigma belts.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Used SolidWorks to design mechanical parts and worked with manufacturing.',
        strong:
          'Designed 18 sheet-metal and injection-molded assemblies in SolidWorks with ASME Y14.5 GD&T drawings, cutting shop-floor assembly scrap by 35%.',
        why: 'Names materials, drawing standards, part count, and measurable quality improvement.',
      },
      {
        weak: 'Tested prototypes and ran simulations.',
        strong:
          'Ran thermal and structural FEA simulations ahead of production tooling, catching a bracket stress failure early and saving ~$65K in mold rework.',
        why: 'Shows practical engineering judgment and clear dollar value.',
      },
    ],
    commonMistakes: [
      'Listing "Mechanical Engineering" and "Problem Solving" in Skills instead of specific CAD software, manufacturing methods, and standards.',
      'Omitting whether your designs actually reached production vs. staying purely conceptual.',
      'Using dense engineering paragraphs instead of clean, readable single-line bullets.',
    ],
    howToCustomize: [
      {
        title: 'Mirror the exact CAD package asked for',
        text: 'If the role specifies Creo or NX alongside SolidWorks, highlight your transferable parametric CAD hours clearly.',
      },
      {
        title: 'Include hardware domain',
        text: 'Call out automotive, robotics, medical devices, HVAC, or consumer hardware right in your two-sentence summary.',
      },
      {
        title: 'Add FE/PE or Six Sigma credentials',
        text: 'Place EIT/FE, PE, or Six Sigma Green/Black Belt in your Skills or Education line.',
      },
      {
        title: 'Export a clean PDF without embedded CAD screenshots',
        text: 'Save images for an interview slide deck or portfolio link; keep the resume 100% parseable text.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a Mechanical Engineer put a portfolio link on their resume?',
        answer:
          'Yes—if you have a clean PDF/Notion showcase of personal or non-NDA hardware projects with photos, CAD renders, and test results. Never share proprietary employer drawings.',
      },
      {
        question: 'How do recent Mechanical Engineering grads customize this template?',
        answer:
          'Highlight Formula SAE, Baja, robotics, or senior capstone hardware builds as project entries using the exact same CAD and testing bullet style.',
      },
      {
        question: 'Is AutoCAD still worth listing alongside SolidWorks?',
        answer:
          'Yes, especially for MEP, HVAC, facility layout, and legacy manufacturing teams that still maintain 2D DWG drawings.',
      },
    ],
    relatedRoles: ['project-manager', 'software-engineer', 'fresh-graduate', 'data-analyst'],
  },

  'teacher': {
    id: 'teacher',
    seoTitle: 'Teacher Resume Template (Free K-12 & Educator ATS Format)',
    metaDescription:
      'Free Teacher resume template highlighting grade levels, subject certifications, student growth metrics, IEP support, and classroom management.',
    keywordsMeta: [
      'teacher resume template',
      'educator cv format free',
      'high school teacher resume example',
      'elementary teacher resume pdf',
      'ats teacher resume',
    ],
    h1Subtitle:
      'Built for principals and school district HR portals looking for your teaching license, grade/subject fit, and real student growth.',
    recruiterReality:
      'Principals review dozens of teaching resumes that all say "passionate educator dedicated to student success." What actually gets an interview call is seeing your exact state endorsement, grade levels and class sizes taught, IEP/504 experience, and measurable gains in reading, math, or state test pass rates.',
    whatToInclude: [
      {
        title: 'Active teaching license & endorsements',
        detail:
          'State your exact license level and subject/grade endorsements (e.g., Grades 6–12 Biology, ESL Endorsed) right in your summary or education.',
      },
      {
        title: 'Student proficiency or engagement gains',
        detail:
          'Show state exam pass rate increases, reading level growth, or homework completion improvements.',
      },
      {
        title: 'Differentiation & IEP/504 experience',
        detail:
          'Schools prioritize teachers comfortable adapting lessons for diverse learners, ELL students, and IEP goals.',
      },
      {
        title: 'School involvement & EdTech',
        detail:
          'Include clubs coached, department committees, Google Classroom, Canvas, or parent communication systems.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Taught high school science and made lesson plans for students.',
        strong:
          'Taught 5 daily sections of Biology and AP Environmental Science (155 students), raising state exam proficiency from 74% to 91% over two years.',
        why: 'Specifies subjects, student volume, and measurable learning outcomes.',
      },
      {
        weak: 'Managed classroom behavior and helped struggling students.',
        strong:
          'Implemented tiered lab guides and IEP/504 accommodations via Google Classroom, lifting quarterly assignment completion from 78% to 93%.',
        why: 'Shows specific instructional methods and tangible student improvement.',
      },
    ],
    commonMistakes: [
      'Leaving out grade levels and subjects taught in the headline or summary.',
      'Writing long teaching philosophy essays inside the resume instead of saving them for the cover letter.',
      'Forgetting to list LMS platforms (Canvas, Google Classroom, Schoology) or behavior frameworks (PBIS, restorative practices).',
    ],
    howToCustomize: [
      {
        title: 'Put M.Ed. or certification in the header/summary',
        text: 'Make sure principals spot your degree and active state teaching credential within 3 seconds.',
      },
      {
        title: 'Specify grade levels and class size',
        text: 'Include exact grades taught (e.g., 3rd Grade, 9th–12th Algebra) in each school role.',
      },
      {
        title: 'Highlight measurable growth',
        text: 'Even small wins—reading fluency jumps, AP pass rates, attendance gains—set your resume apart.',
      },
      {
        title: 'Run an ATS check for district keywords',
        text: 'District portals (Frontline/Applitrack) search for terms like "differentiated instruction," "formative assessment," and "IEP."',
      },
    ],
    extraFaqs: [
      {
        question: 'Can student teachers or first-year teachers use this template?',
        answer:
          'Yes—list your student teaching placement right under Work Experience with grade level, mentor school, subjects taught, and lesson units you led.',
      },
      {
        question: 'Should Teachers use a 1-page or 2-page resume?',
        answer:
          'One page for under 5–7 years of teaching; two pages is completely standard in K–12 education if you have 8+ years, leadership committees, and multiple endorsements.',
      },
      {
        question: 'Should I list extracurriculars I coached or advised?',
        answer:
          'Yes—principals love teachers willing to advise clubs, robotics, debate, or athletics. Include them as a concise bullet.',
      },
    ],
    relatedRoles: ['hr-manager', 'registered-nurse', 'customer-support', 'fresh-graduate'],
  },

  'financial-analyst': {
    id: 'financial-analyst',
    seoTitle: 'Financial Analyst Resume Template (Free FP&A & DCF ATS Format)',
    metaDescription:
      'Free Financial Analyst resume template built for FP&A, corporate finance, and valuation roles. Highlights 3-statement modeling, DCF, Excel, and SQL.',
    keywordsMeta: [
      'financial analyst resume template',
      'fpa analyst cv format free',
      'corporate finance resume example',
      'investment analyst resume pdf',
      'ats finance resume',
    ],
    h1Subtitle:
      'Designed for FP&A, corporate finance, and M&A hiring managers who screen for modeling rigor, unit size, and clean Excel/SQL automation.',
    recruiterReality:
      'Finance VPs and recruiting desks don’t want bright colors or vague summaries—they want crisp proof of the models you built, the size of the P&L or deals you supported, and whether you can turn raw ERP/SQL data into executive variance commentary without errors.',
    whatToInclude: [
      {
        title: 'Model types & business unit scale',
        detail:
          'Mention 3-statement operating models, DCF, LBO, headcount plans, and the revenue size ($50M–$500M) of the unit you forecasted.',
      },
      {
        title: 'Variance analysis & reporting automation',
        detail:
          'Show how you automated monthly close packs using Excel Power Query, VBA, SQL, or Power BI to cut prep days.',
      },
      {
        title: 'Deal size or portfolio scope',
        detail:
          'For M&A, banking, or credit roles, note deal values or loan portfolio volume.',
      },
      {
        title: 'Technical finance stack',
        detail:
          'List Excel, SQL, Power BI/Tableau, Adaptive Insights, Anaplan, NetSuite, or Bloomberg/FactSet cleanly.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Built financial models and prepared monthly budget reports.',
        strong:
          'Owned monthly P&L forecasting, headcount modeling, and budget-vs-actual variance packs for a $180M SaaS business unit.',
        why: 'Adds exact P&L ownership, business model, and dollar scale.',
      },
      {
        weak: 'Used Excel and Power BI for executive financial reporting.',
        strong:
          'Automated SQL-backed Power BI cash-flow dashboards, cutting monthly executive reporting prep from 5 days to 3.',
        why: 'Shows technical automation and clear time saved.',
      },
    ],
    commonMistakes: [
      'Using decorative color blocks or 2-column layouts—finance and banking strongly expect traditional, disciplined single-column formatting.',
      'Listing "Financial Modeling" in Skills without specifying DCF, 3-statement, SaaS cohorts, or budgeting in your Experience bullets.',
      'Putting typos or inconsistent date alignment on a finance resume—attention to detail is judged visually on the page itself.',
    ],
    howToCustomize: [
      {
        title: 'Use Classic Black or Navy',
        text: 'Keep #000000 or #1E3A8A selected in the live preview above for maximum credibility with finance leaders.',
      },
      {
        title: 'Tailor to FP&A vs. Investment/M&A',
        text: 'FP&A favors variance, SaaS/unit economics, and Anaplan/Adaptive; M&A favors DCF, comps, and transaction deal sheets.',
      },
      {
        title: 'Add CFA or FMVA progress if applicable',
        text: 'Include "CFA Level II Candidate" in Education or Skills if you are actively sitting for exams.',
      },
      {
        title: 'Check alignment and punctuation',
        text: 'Keep every date format consistent (e.g., May 2021 - Present) before exporting to PDF.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a Financial Analyst resume always be 1 page?',
        answer:
          'Yes for analysts with 0–7 years of experience. Finance and banking recruiters almost universally expect a sharp, single-page layout.',
      },
      {
        question: 'Is SQL expected for Financial Analyst roles now?',
        answer:
          'Increasingly yes in tech and mid-market FP&A. Even basic SQL alongside strong Excel and Power BI/Tableau gives you a huge edge.',
      },
      {
        question: 'Should I list specific deals without naming confidential clients?',
        answer:
          'Yes—describe anonymized deal scope like "Built DCF and LBO models for 6 mid-market software M&A processes ($25M–$120M EV)."',
      },
    ],
    relatedRoles: ['accountant', 'data-analyst', 'project-manager', 'software-engineer'],
  },

  'ui-ux-designer': {
    id: 'ui-ux-designer',
    seoTitle: 'UI/UX Designer Resume Template (Free Figma & Product ATS Format)',
    metaDescription:
      'Free UI/UX & Product Designer resume template highlighting usability testing, design systems, Figma handoff, and activation/retention lifts.',
    keywordsMeta: [
      'ui ux designer resume template',
      'product designer cv format free',
      'ux researcher resume example',
      'figma designer resume pdf',
      'ats ux designer resume',
    ],
    h1Subtitle:
      'Keep your resume ultra-readable for ATS systems and let your case-study portfolio do the visual talking.',
    recruiterReality:
      'Product design leads spend 15 seconds on your resume before deciding whether to click your portfolio link. They check if you’ve shipped real B2B or consumer flows with engineers, run real user research, maintained a Figma design system, and improved metrics like onboarding completion or retention.',
    whatToInclude: [
      {
        title: 'Portfolio URL front and center',
        detail:
          'Put your live portfolio link in the header. If case studies need a password, note it discreetly right below or on the cover/application form.',
      },
      {
        title: 'Product metrics your redesigns moved',
        detail:
          'Mention onboarding activation %, checkout drop-off reductions, support ticket drops, or engineering QA bug reductions.',
      },
      {
        title: 'Design system & accessibility ownership',
        detail:
          'Building reusable Figma component libraries with WCAG AA contrast tokens signals senior product maturity.',
      },
      {
        title: 'Research & handoff workflow',
        detail:
          'Note moderated interviews, usability tests, Hotjar/FullStory analysis, and daily collaboration with PMs and engineers.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Created wireframes and mockups in Figma for the mobile app.',
        strong:
          'Led 22 moderated usability tests and redesigned the 5-step onboarding flow in Figma, lifting Day-7 user retention by 25%.',
        why: 'Connects research directly to the redesign and a concrete retention gain.',
      },
      {
        weak: 'Helped build a design system for the team.',
        strong:
          'Built a 90-component Figma design system with WCAG AA tokens, cutting front-end UI QA bugs by 42% across 3 product squads.',
        why: 'Shows component scale, accessibility standards, and engineering speed impact.',
      },
    ],
    commonMistakes: [
      'Submitting a heavy multi-column Figma PDF export where text layers export out of order in Greenhouse or Lever.',
      'Describing only visual aesthetics ("made UI modern and clean") without mentioning user pain points or business metrics.',
      'Listing 20 UX buzzwords ("empathy, ideation, double diamond") instead of concrete shipped features.',
    ],
    howToCustomize: [
      {
        title: 'Link a working portfolio site',
        text: 'Swap amandarobinson.design with your live domain or Notion/Webflow case-study hub.',
      },
      {
        title: 'Pair every major redesign with a product metric',
        text: 'Ask your PM or check analytics for activation, completion rate, or support-ticket changes after launch.',
      },
      {
        title: 'Match B2B SaaS vs. Consumer Mobile cues',
        text: 'Highlight complex tables, workflows, and permissions for B2B; highlight onboarding, funnels, and iOS/Android patterns for consumer.',
      },
      {
        title: 'Keep your skills crisp and modern',
        text: 'Focus on Figma, Prototyping, Design Systems, User Research, Usability Testing, and WCAG Accessibility.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a UI/UX Designer make their resume in Figma?',
        answer:
          'You can, but Figma exports often produce messy multi-layer PDFs that break ATS parsers. Building the text resume in an ATS-safe single-column builder guarantees your application gets read, while your portfolio shows off your Figma craft.',
      },
      {
        question: 'What if I don’t know the exact conversion numbers from a past project?',
        answer:
          'Use usability test metrics ("task completion improved from 60% to 95% across 12 testers"), dev handoff speed, or QA bug reductions.',
      },
      {
        question: 'Should I list Sketch or Adobe XD if I mostly use Figma?',
        answer:
          'Keep Figma first. Mention Sketch only if a target company still explicitly lists it.',
      },
    ],
    relatedRoles: ['graphic-designer', 'software-engineer', 'digital-marketer', 'fresh-graduate'],
  },

  'fresh-graduate': {
    id: 'fresh-graduate',
    seoTitle: 'Fresh Graduate Resume Template (Free Fresher ATS Format)',
    metaDescription:
      'Free Fresh Graduate & Entry-Level resume template built around internships, real projects, coursework, and campus leadership. No sign-up, instant PDF.',
    keywordsMeta: [
      'fresh graduate resume template',
      'fresher resume format free',
      'entry level resume example',
      'college graduate cv template pdf',
      'no experience resume template',
    ],
    h1Subtitle:
      'No 5-year job history? No problem. Put your internships, shipped projects, and technical/leadership proof in the spotlight.',
    recruiterReality:
      'Entry-level recruiters know you don’t have five years of full-time work—they are scanning for raw initiative, real shipped projects, internships, and clear writing. What gets fresh grads rejected is padding half the page with vague soft skills ("fast learner, hardworking") instead of showing what they actually built or led.',
    whatToInclude: [
      {
        title: 'Internships & real projects first',
        detail:
          'Treat capstone apps, freelance gigs, or hackathons with real users like real work—describe the problem, tools used, and measurable outcome.',
      },
      {
        title: 'Relevant GPA & graduation date',
        detail:
          'Include your graduation month/year clearly so recruiters know you are available now, plus GPA if 3.4 or higher.',
      },
      {
        title: 'Campus clubs & leadership with numbers',
        detail:
          'Organizing a 200-person event or teaching 40 freshmen proves communication and ownership far better than writing "Leadership" in Skills.',
      },
      {
        title: 'GitHub, portfolio, or LinkedIn link',
        detail:
          'Give hiring managers one clean link where they can verify your work in 10 seconds.',
      },
    ],
    bulletUpgrades: [
      {
        weak: 'Built a web project in React during my college internship.',
        strong:
          'Built a customer analytics dashboard in React, TypeScript, and PostgreSQL used by 60+ internal reps, cutting report load time from 1.2s to 240ms.',
        why: 'Names exact technologies, real internal users, and measurable performance improvement.',
      },
      {
        weak: 'Member of the university coding club and helped organize events.',
        strong:
          'Led the 45-member University Coding Club and organized 5 campus hackathons with 220+ total participants.',
        why: 'Replaces passive membership with clear leadership and event scale.',
      },
    ],
    commonMistakes: [
      'Keeping an outdated "Objective: Seeking an entry-level opportunity to learn and grow" instead of a crisp 2-line Summary of skills and projects.',
      'Listing high school details after college graduation—unless you have zero college projects, drop high school.',
      'Adding "References available upon request" or Microsoft Word at the bottom.',
    ],
    howToCustomize: [
      {
        title: 'Swap in your degree and expected/completed date',
        text: 'Make sure your degree title, university, and graduation month/year are crystal clear.',
      },
      {
        title: 'Replace the demo entries with internships or 2–3 best projects',
        text: 'If you have no internship yet, put your top 2 academic or personal projects in the Experience block with clear role labels like "Project Lead" or "Solo Developer."',
      },
      {
        title: 'Cut fluff words from Skills',
        text: 'List real tools, languages, lab methods, or software—skip "Hardworking" or "Quick Learner."',
      },
      {
        title: 'Run the Resume Roast check',
        text: 'Before sending your first 20 applications, test your draft in our Resume Roast tool to catch any passive "helped with" phrasing.',
      },
    ],
    extraFaqs: [
      {
        question: 'Should a Fresh Graduate put Education above Experience?',
        answer:
          'If you have no internships yet, putting Education right below your Summary works great. If you completed 1–2 solid internships, leading with Experience looks stronger—just keep your graduation date clear.',
      },
      {
        question: 'Should a fresher resume ever be 2 pages?',
        answer:
          'Never—keep it strictly 1 clean page. Hiring managers expect entry-level resumes to fit comfortably on a single A4/Letter sheet.',
      },
      {
        question: 'What if my GPA is below 3.0?',
        answer:
          'Simply leave GPA off the resume (or list only your Major GPA if that is 3.3+). Focus all your space on internships, projects, and practical skills.',
      },
    ],
    relatedRoles: ['software-engineer', 'data-analyst', 'digital-marketer', 'ui-ux-designer'],
  },
};
