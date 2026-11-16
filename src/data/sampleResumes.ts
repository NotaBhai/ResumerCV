import { demoResume } from '@/data/demoResume';

export const sampleResumes = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Senior engineering demo with quantified impact and a clean ATS layout.",
    keywords: ["TypeScript", "React", "Node.js", "AWS", "System Design", "CI/CD"],
    // Flagship professional demo — shared with the Resume Builder default state.
    data: demoResume
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Numbers-focused format highlighting SQL and Python.",
    keywords: ["SQL", "Python", "Tableau", "Excel"],
    data: {
      basics: { name: 'Jane Smith', objective: 'Detail-oriented Data Analyst adept at interpreting complex data sets to drive business decisions.', email: 'jane.smith@example.com', phone: '(555) 987-6543', website: 'linkedin.com/in/janesmith', location: 'New York, NY' },
      experience: [
        { company: 'Data Inc', position: 'Data Analyst', date: '2021 - Present', description: '- Created Tableau dashboards reducing reporting time by 15 hours/week.\n- Wrote complex SQL queries to extract insights.' }
      ],
      education: [
        { school: 'Tech Institute', degree: 'B.S. Data Science', date: 'May 2020', gpa: '3.9' }
      ],
      skills: ['SQL', 'Python', 'Tableau', 'Power BI', 'Excel', 'Pandas', 'A/B Testing', 'Data Visualization', 'ETL'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "digital-marketer",
    title: "Digital Marketer",
    description: "Highlights ROI and SEO/SEM skills.",
    keywords: ["SEO", "SEM", "Google Analytics", "Content Strategy"],
    data: {
      basics: { name: 'Alice Johnson', objective: 'Results-driven Digital Marketer with a proven track record in SEO and paid acquisition.', email: 'alice.j@example.com', phone: '(555) 222-3333', website: 'alicejohnson.com', location: 'Austin, TX' },
      experience: [
        { company: 'Growth LLC', position: 'Digital Marketing Manager', date: '2019 - Present', description: '- Increased organic traffic by 150% through SEO strategy.\n- Managed $50k monthly ad spend with 3x ROAS.' }
      ],
      education: [
        { school: 'Marketing University', degree: 'B.A. Marketing', date: 'May 2018', gpa: '3.7' }
      ],
      skills: ['SEO', 'SEM', 'Google Analytics', 'Content Strategy', 'Paid Ads', 'Email Marketing', 'A/B Testing', 'Copywriting'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "project-manager",
    title: "Project Manager",
    description: "Focuses on leadership, Agile, and delivery.",
    keywords: ["Agile", "Scrum", "JIRA", "Risk Management"],
    data: {
      basics: { name: 'Robert Brown', objective: 'Certified Scrum Master and Project Manager experienced in leading cross-functional teams to deliver enterprise software.', email: 'robert.b@example.com', phone: '(555) 444-5555', website: 'linkedin.com/in/robertb', location: 'Chicago, IL' },
      experience: [
        { company: 'BuildIt', position: 'IT Project Manager', date: '2018 - Present', description: '- Led a team of 15 to deliver a $2M software project on time.\n- Implemented Agile methodologies improving delivery speed by 20%.' }
      ],
      education: [
        { school: 'Business School', degree: 'B.S. Business Administration', date: 'May 2017', gpa: '3.6' }
      ],
      skills: ['Agile', 'Scrum', 'JIRA', 'Risk Management', 'Stakeholder Management', 'Roadmapping', 'Budgeting', 'Kanban'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "registered-nurse",
    title: "Registered Nurse",
    description: "Clinical focus with patient care metrics.",
    keywords: ["Patient Care", "BLS", "ACLS", "EMR"],
    data: {
      basics: { name: 'Emily Davis, RN', objective: 'Compassionate Registered Nurse with 4 years of ER experience dedicated to providing top-tier patient care.', email: 'emily.rn@example.com', phone: '(555) 666-7777', website: '', location: 'Miami, FL' },
      experience: [
        { company: 'City Hospital', position: 'ER Nurse', date: '2020 - Present', description: '- Provided direct patient care in a 40-bed emergency department.\n- Maintained 100% compliance with Epic EMR documentation.' }
      ],
      education: [
        { school: 'State Nursing College', degree: 'BSN (Bachelor of Science in Nursing)', date: 'May 2020', gpa: '3.8' }
      ],
      skills: ['Patient Care', 'BLS', 'ACLS', 'EMR (Epic)', 'Triage', 'Medication Administration', 'IV Therapy', 'Patient Education'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "accountant",
    title: "Accountant",
    description: "Financial reporting and reconciliation focus.",
    keywords: ["GAAP", "Reconciliation", "Tax Preparation", "QuickBooks"],
    data: {
      basics: { name: 'Michael Wilson', objective: 'Certified Public Accountant skilled in financial reporting, corporate tax, and streamlining month-end close processes.', email: 'm.wilson@example.com', phone: '(555) 888-9999', website: 'linkedin.com/in/mwilsoncpa', location: 'Seattle, WA' },
      experience: [
        { company: 'Finance Corp', position: 'Senior Accountant', date: '2017 - Present', description: '- Managed month-end close process for 5 corporate entities.\n- Reduced tax liabilities by 12% through strategic deductions.' }
      ],
      education: [
        { school: 'Accounting Univ', degree: 'M.S. Accounting', date: 'May 2016', gpa: '3.9' }
      ],
      skills: ['GAAP', 'Reconciliation', 'Tax Preparation', 'QuickBooks', 'Financial Reporting', 'Excel', 'Audit Support', 'Accounts Payable'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    description: "B2B sales, CRM, and quota achievement.",
    keywords: ["B2B Sales", "Salesforce", "Lead Generation", "Closing"],
    data: {
      basics: { name: 'Sarah Miller', objective: 'Top-performing Sales Executive with a history of exceeding quotas in the B2B SaaS space.', email: 'sarah.m@example.com', phone: '(555) 111-2222', website: 'linkedin.com/in/sarahm', location: 'Boston, MA' },
      experience: [
        { company: 'SaaS Inc', position: 'Account Executive', date: '2021 - Present', description: '- Exceeded annual sales quota by 140%, generating $1.2M in new ARR.\n- Managed full sales cycle from prospecting to closing using Salesforce.' }
      ],
      education: [
        { school: 'Sales Academy', degree: 'B.A. Communications', date: 'May 2019', gpa: '3.5' }
      ],
      skills: ['B2B Sales', 'Salesforce', 'Lead Generation', 'Closing', 'Negotiation', 'Account Management', 'Cold Outreach', 'Forecasting'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "customer-support",
    title: "Customer Support",
    description: "Zendesk, CSAT, and ticket resolution.",
    keywords: ["Zendesk", "CSAT", "Troubleshooting", "Communication"],
    data: {
      basics: { name: 'David Lee', objective: 'Empathetic Customer Support Specialist focused on delivering 5-star user experiences and resolving technical issues.', email: 'david.lee@example.com', phone: '(555) 333-4444', website: '', location: 'Denver, CO' },
      experience: [
        { company: 'HelpDesk Co', position: 'Tier 2 Support Specialist', date: '2022 - Present', description: '- Resolved 50+ technical support tickets daily maintaining a 98% CSAT score.\n- Drafted 20+ articles for the internal knowledge base.' }
      ],
      education: [
        { school: 'Community College', degree: 'A.A. Business Administration', date: 'May 2021', gpa: '3.4' }
      ],
      skills: ['Zendesk', 'CSAT', 'Troubleshooting', 'Communication', 'Ticketing', 'Knowledge Base', 'CRM', 'Live Chat'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    description: "Adobe Creative Suite and branding.",
    keywords: ["Photoshop", "Illustrator", "Branding", "UI/UX"],
    data: {
      basics: { name: 'Jessica Taylor', objective: 'Creative Graphic Designer specializing in brand identity, print media, and UI mockups.', email: 'jess.taylor@example.com', phone: '(555) 555-6666', website: 'jessicadesigns.com', location: 'Los Angeles, CA' },
      experience: [
        { company: 'Creative Agency', position: 'Lead Designer', date: '2019 - Present', description: '- Designed branding materials for 30+ clients resulting in 95% client retention.\n- Created high-converting UI mockups in Figma.' }
      ],
      education: [
        { school: 'Design Institute', degree: 'B.F.A. Graphic Design', date: 'May 2018', gpa: '3.8' }
      ],
      skills: ['Photoshop', 'Illustrator', 'Branding', 'UI/UX', 'Figma', 'InDesign', 'Typography', 'Wireframing'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "hr-manager",
    title: "HR Manager",
    description: "Recruitment, onboarding, and employee relations.",
    keywords: ["Recruiting", "Onboarding", "Employee Relations", "Workday"],
    data: {
      basics: { name: 'James Anderson', objective: 'Strategic HR Manager experienced in talent acquisition, employee relations, and organizational development.', email: 'james.hr@example.com', phone: '(555) 777-8888', website: 'linkedin.com/in/jamesa', location: 'Atlanta, GA' },
      experience: [
        { company: 'PeopleFirst', position: 'Human Resources Manager', date: '2018 - Present', description: '- Streamlined onboarding process, reducing ramp-up time by 2 weeks.\n- Handled employee relations and conducted performance reviews for 200+ staff.' }
      ],
      education: [
        { school: 'HR University', degree: 'M.S. Human Resources', date: 'May 2017', gpa: '3.7' }
      ],
      skills: ['Recruiting', 'Onboarding', 'Employee Relations', 'Workday', 'Performance Management', 'Compensation', 'HRIS', 'Compliance'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "mechanical-engineer",
    title: "Mechanical Engineer",
    description: "CAD, manufacturing, and QA.",
    keywords: ["SolidWorks", "AutoCAD", "Manufacturing", "QA"],
    data: {
      basics: { name: 'William Thomas', objective: 'Detail-oriented Mechanical Engineer with expertise in CAD design and lean manufacturing processes.', email: 'william.t@example.com', phone: '(555) 999-0000', website: '', location: 'Detroit, MI' },
      experience: [
        { company: 'AutoWorks', position: 'Design Engineer', date: '2020 - Present', description: '- Designed 15+ automotive components using SolidWorks.\n- Collaborated with manufacturing team to reduce defect rate by 5%.' }
      ],
      education: [
        { school: 'Engineering Institute', degree: 'B.S. Mechanical Engineering', date: 'May 2019', gpa: '3.6' }
      ],
      skills: ['SolidWorks', 'AutoCAD', 'Manufacturing', 'QA', 'Lean', 'GD&T', 'FEA', 'Six Sigma'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Curriculum development and classroom management.",
    keywords: ["Lesson Planning", "Classroom Management", "EdTech", "Curriculum"],
    data: {
      basics: { name: 'Patricia Martinez', objective: 'Dedicated High School Science Teacher with a passion for integrating EdTech into engaging STEM curriculums.', email: 'patricia.m@example.com', phone: '(555) 234-5678', website: '', location: 'Phoenix, AZ' },
      experience: [
        { company: 'Public Schools', position: 'Science Teacher', date: '2017 - Present', description: '- Developed engaging STEM curriculum for 150+ students annually.\n- Integrated EdTech tools (Google Classroom) to improve student participation.' }
      ],
      education: [
        { school: 'College of Education', degree: 'B.A. Secondary Education', date: 'May 2016', gpa: '3.9' }
      ],
      skills: ['Lesson Planning', 'Classroom Management', 'EdTech', 'Curriculum', 'STEM', 'Google Classroom', 'Assessment', 'Differentiated Instruction'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    description: "Financial modeling, forecasting, and Excel.",
    keywords: ["Financial Modeling", "Forecasting", "Excel", "Valuation"],
    data: {
      basics: { name: 'Christopher Garcia', objective: 'Analytical Financial Analyst highly skilled in DCF modeling, forecasting, and variance analysis.', email: 'chris.g@example.com', phone: '(555) 345-6789', website: 'linkedin.com/in/chrisg', location: 'Charlotte, NC' },
      experience: [
        { company: 'Investment Bank', position: 'Financial Analyst', date: '2021 - Present', description: '- Built complex DCF models to value M&A targets.\n- Prepared monthly variance analysis reports for the executive team.' }
      ],
      education: [
        { school: 'Finance University', degree: 'B.S. Finance', date: 'May 2020', gpa: '3.8' }
      ],
      skills: ['Financial Modeling', 'Forecasting', 'Excel', 'Valuation', 'DCF', 'Variance Analysis', 'VBA', 'Power BI'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    description: "Wireframing, prototyping, and user research.",
    keywords: ["Figma", "Prototyping", "User Research", "Wireframing"],
    data: {
      basics: { name: 'Amanda Robinson', objective: 'User-centric UI/UX Designer dedicated to crafting intuitive and beautiful digital experiences.', email: 'amanda.r@example.com', phone: '(555) 456-7890', website: 'amandarobinson.design', location: 'Portland, OR' },
      experience: [
        { company: 'AppDev Co', position: 'Product Designer', date: '2020 - Present', description: '- Conducted user research to redesign core app flow, increasing retention by 25%.\n- Created interactive prototypes in Figma for developer handoff.' }
      ],
      education: [
        { school: 'Design University', degree: 'B.F.A. Interaction Design', date: 'May 2019', gpa: '3.7' }
      ],
      skills: ['Figma', 'Prototyping', 'User Research', 'Wireframing', 'Usability Testing', 'Design Systems', 'Sketch', 'Accessibility'],
      settings: { color: '#000000' }
    }
  },
  {
    id: "fresh-graduate",
    title: "Fresh Graduate",
    description: "Focuses on education, projects, and internships.",
    keywords: ["Internship", "Projects", "Leadership", "Research"],
    data: {
      basics: { name: 'Daniel Clark', objective: 'Highly motivated Computer Science graduate actively seeking junior developer roles. Strong foundation in full-stack web development.', email: 'daniel.c@example.com', phone: '(555) 567-8901', website: 'github.com/danielclark', location: 'Columbus, OH' },
      experience: [
        { company: 'University Coding Club', position: 'Club President', date: '2022 - 2023', description: '- Organized 5 hackathons with 200+ attendees.\n- Led workshops on React and Node.js for underclassmen.' },
        { company: 'Tech Startup', position: 'Software Engineering Intern', date: 'Summer 2022', description: '- Built a full-stack weather dashboard using React and Node.js.\n- Wrote unit tests in Jest achieving 80% coverage.' }
      ],
      education: [
        { school: 'State University', degree: 'B.S. Computer Science', date: 'May 2023', gpa: '3.8' }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Git', 'Jest', 'HTML/CSS', 'SQL'],
      settings: { color: '#000000' }
    }
  }
];