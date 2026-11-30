export const person = {
  name: 'Khushbu Kumari Jha',
  email: 'jhakhushbukumari69@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khushbu-kumari-jha-93b2223a3/',
  resume: '/evidence/khushbu-kumari-jha-resume.pdf',
}

export const editions = [
  { id: 'atelier', name: 'Atelier', description: 'Emerald & champagne · Editorial', url: '/' },
  { id: 'signal', name: 'Signal', description: 'Jade & lavender · Analytical', url: '/signal/' },
  { id: 'studio', name: 'Studio', description: 'Forest & rose · Cinematic', url: '/studio/' },
]

export const navigation = [
  ['home', 'Home'], ['about', 'About Me'], ['education', 'Education'],
  ['skills', 'Skills'], ['projects', 'Projects'], ['research', 'Research'],
  ['certifications', 'Certifications'], ['achievements', 'Achievements'],
  ['profiles', 'Professional Profiles'], ['contact', 'Contact'],
]

export const hero = [
  {
    name: 'Introduction', first: 'Turning insights', emphasis: 'into impact.',
    description: 'I’m Khushbu Kumari Jha, an MBA student at Lovely Professional University. I’m building a career in business analytics and financial analysis, drawing on a nursing background and hands-on quantitative research.',
    cta: 'Explore my work', target: '#projects', label: 'EXPLORE',
  },
  {
    name: 'Research', first: 'Asking questions.', emphasis: 'Testing answers.',
    description: 'I use research methods, financial ratios and data visualisation to make findings easier to interpret and act on.',
    cta: 'View research', target: '#research', label: 'OPEN RESEARCH',
  },
  {
    name: 'Applied work', first: 'From analysis', emphasis: 'to action.',
    description: 'My academic work spans a customer-facing eyewear sales project and a team study of banking asset quality across selected Indian states.',
    cta: 'Explore my work', target: '#projects', label: 'VIEW PROJECT',
  },
]

export const education = [
  { title: 'Master of Business Administration (MBA)', institution: 'Lovely Professional University', location: 'Phagwara, Punjab', dates: 'Pursuing · Expected May 2028', result: 'In progress', note: 'Coursework includes Business Analytics, Statistics, Strategic Management, Marketing, Financial Accounting, Operations and Supply Chain Management, and Organisational Behaviour & HR Management.' },
  { title: 'Bachelor of Science', institution: 'Akash Institute of Medical Sciences', location: 'Bangalore, India', dates: 'Jan 2022 – Dec 2025', result: '75%', note: 'Academic foundation in nursing, with experience in quantitative research and community health outreach.' },
  { title: 'Board of Intermediate, Andhra Pradesh', institution: 'Sri Chaitanya Junior College', location: 'Vijayawada, Andhra Pradesh', dates: 'Jun 2019 – May 2021', result: '96%' },
  { title: 'Board of Secondary School Education', institution: 'Sri Vani High School', location: 'Tadipatri, Andhra Pradesh', dates: 'Jun 2018 – May 2019', result: '10/10 CGPA' },
]

export const skills = [
  { name: 'Data & visualisation', items: ['Microsoft Excel', 'Power BI', 'Tableau', 'SQL', 'Python', 'Data interpretation'], description: 'Organising data, finding patterns and communicating results through visual reporting.' },
  { name: 'Research & finance', items: ['SPSS 20.0', 'Research methodology', 'Financial ratio analysis', 'Peer benchmarking', 'Statistical interpretation'], description: 'Framing research objectives, comparing financial performance and interpreting statistical evidence.' },
  { name: 'Marketing & strategy', items: ['Digital marketing', 'Marketing analytics', 'AI-enhanced campaign strategy', 'Customer engagement'], description: 'Connecting audience insights, campaign fundamentals and practical customer follow-up.' },
  { name: 'Professional strengths', items: ['Business communication', 'Problem solving', 'Teamwork', 'Coordination', 'Adaptability', 'Quick learning', 'Positive attitude'], description: 'Working with teams, coordinating activities and communicating clearly with customers and participants.' },
]

export const projects = [
  {
    id: 'eyewear', name: 'VM Elementals', title: 'VM Elementals — Edu Revolution',
    type: 'Revenue generation · MGNM500', date: '24 August – 15 October 2026',
    summary: 'A practical sales project for an eyewear concept offering everyday frames at student-friendly prices to students and young professionals.',
    image: '/art/eyewear.webp', imageAlt: 'Illustrative photograph of tortoiseshell eyeglasses on sculptural blocks', caption: 'Illustrative product photograph',
    metrics: [['₹12,950', 'Individual sales revenue'], ['20', 'Customer transactions']],
    details: [
      ['Objective', 'Plan and run a small revenue-generation activity and maintain an individual sales record.'],
      ['Method & tools', 'The team agreed roles, planned stock sourcing, reached out to buyers, followed up and reconciled sales. The register records customer payments via PhonePe / UPI.'],
      ['Individual contribution', 'Documented individual sales and tracked customer transactions. The project involved explaining the product, following up with customers and handling payments.'],
      ['Outcome & learning', 'The 20 entries total ₹12,950 in individual sales. The report leaves units, supplier cost and net result blank. The work developed selling, customer communication and reconciliation skills.'],
    ],
    evidence: [
      { href: '/evidence/vm-elementals-redacted.pdf', label: 'Project report · redacted' },
    ],
    images: [{ src: '/evidence/vm-sales-summary.webp', label: 'Sales results from the project report' }],
    gap: 'The supplied appendices contain receipt placeholders. Add redacted supporting proof when available.',
  },
  {
    id: 'banking', name: 'Banking Asset Quality', title: 'Banking Asset Quality & Sectoral Credit Growth',
    type: 'Team study · Research Methodology', date: 'FY 2021–22, FY 2023–24 and FY 2024–25',
    summary: 'A study of how dominant lending sectors and financial indicators relate to banking asset quality and stability across ten selected Indian states.',
    image: '/evidence/banking-dashboard.webp', imageAlt: 'Banking report dashboard showing regional asset quality and credit data', caption: 'Dashboard from the team report',
    metrics: [['0.973', 'Model R²'], ['21', 'Regression observations']],
    details: [
      ['Research questions', 'How do dominant credit sectors and Gross NPA patterns vary across states and years? Which financial indicators are associated with the Stability Score?'],
      ['Dataset & tools', 'The team used descriptive statistics, spreadsheet charts, a dashboard, correlation and multiple linear regression. The model used 21 visible observations. State, year, dominant credit sector and risk level were descriptive variables.'],
      ['Correlation & model', 'Stability Score correlated with Regional Profitability Index (r = 0.978), Gross NPA (r = −0.961), loan recovery (r = 0.952) and Credit-Deposit Ratio (r = 0.856). In the multiple regression, the Profitability Index was significant (B = 0.0577, p = 0.001). Gross NPA (p = 0.368), Credit-Deposit Ratio (p = 0.230) and loan recovery (p = 0.204) were above the 5% threshold.'],
      ['Individual contribution', 'The team’s work-allocation page credits me with the research objectives and recent developments in banking.'],
      ['Findings & learning', 'The report describes lower Gross NPA ranges (6.1–7.0% to 3.2–3.9%) and higher recovery ranges (40.4–43.0% to 50.3–53.9%) between the first and last reported periods. The small regression sample and correlations among predictors limit causal interpretation.'],
    ],
    evidence: [
      { href: '/evidence/banking-analysis.pdf', label: 'Correlation & regression report' },
      { href: '/evidence/banking-descriptive.pdf', label: 'Descriptive analysis report' },
    ],
    images: [
      { src: '/evidence/banking-dashboard.webp', label: 'Original banking dashboard' },
      { src: '/evidence/banking-regression.webp', label: 'Original regression coefficients table' },
      { src: '/evidence/banking-correlation.webp', label: 'Original correlation matrix' },
    ],
    gap: 'A separate presentation file can be added here.',
  },
]

export const finance = [
  { label: 'Revenue', unit: '₹ crore', values: [4665.86, 5593.74, 5415.38], max: 6000 },
  { label: 'Net profit (PAT)', unit: '₹ crore', values: [275.53, 433.21, 343.88], max: 500 },
  { label: 'Operating profit', unit: '₹ crore, rounded', values: [522, 786, 711], max: 850 },
  { label: 'Current ratio', unit: '×', values: [1.31, 1.43, 1.29], max: 1.6 },
  { label: 'Quick ratio', unit: '×', values: [0.10, 0.06, 0.06], max: 0.12 },
  { label: 'Operating margin', unit: '%', values: [11, 14, 13], max: 16 },
  { label: 'Net margin', unit: '%', values: [5.91, 7.74, 6.35], max: 8.5 },
  { label: 'Return on equity', unit: '%', values: [10.03, 16.98, 12.14], max: 18 },
  { label: 'Debt-to-equity', unit: '×', values: [0.65, 0.59, 0.69], max: 0.8 },
  { label: 'Return on assets', unit: '%', values: [4.94, 6.73, 5.03], max: 7.5 },
]

export const certificates = [
  { id: 'power-bi', name: 'Power BI Essential Training', issuer: 'LinkedIn Learning', date: '30 November 2026', skills: 'Business intelligence · Microsoft Power BI', proof: '' },
  { id: 'tableau', name: 'Tableau Essential Training 2026', issuer: 'LinkedIn Learning', date: '30 November 2026', skills: 'Tableau · Data visualisation · Data management', proof: '' },
  { id: 'ey', name: 'AI for Career Readiness', issuer: 'Ernst & Young Associates LLP (EY)', date: '27 November 2026', skills: 'Artificial intelligence · Career readiness · 2-hour eLearning programme', proof: 'https://drive.google.com/drive/folders/1IkEEIoYGLnvNDi0Z97AguYEN71FAVKsl' },
  { id: 'debate-den', name: 'Debate Den 2.0 — Certificate of Participation', issuer: 'Mission Power Skills', date: '27 November 2026', skills: 'Critical thinking · Communication · Public speaking', proof: '' },
  { id: 'python', name: 'Introduction to Python: Learn How to Program Today with Python by Pearson', issuer: 'LinkedIn Learning', date: '20 November 2026', skills: 'Python programming', proof: 'https://drive.google.com/file/d/1Q9CZjjOU_YXlpHdSeIfw5n1ndMrsJPH6/view' },
  { id: 'marketing', name: 'Marketing Analytics Foundations', issuer: 'LinkedIn Learning', date: '7 September 2026', skills: 'Marketing analytics', proof: 'https://drive.google.com/file/d/15WuLD-EI3cHOwgh1ojLJ5mVibF8Qqysc/view' },
  { id: 'excel', name: 'Excel: Managing and Analyzing Data', issuer: 'LinkedIn Learning', date: '20 November 2026', skills: 'Data analysis · Data management · Microsoft Excel', proof: 'https://drive.google.com/drive/folders/1nGS-ypVi0So9u85jtVt0O1pVrH2Cq8fo' },
  { id: 'digital', name: 'Digital Marketing: Foundations, Funnels, and AI-Enhanced Campaign Strategy by Adobe', issuer: 'LinkedIn Learning', date: '21 November 2026', skills: 'Digital marketing · Adobe Firefly · Generative AI for marketing', proof: 'https://drive.google.com/file/d/17XYlROB5jv0E4Oq1WohzhnRDUJ4tPkke/view' },
  { id: 'dca', name: 'Diploma in Computer Applications (DCA)', issuer: 'Vision Tech Computers', date: '', skills: 'Computer applications', proof: '' },
]

export const achievements = [
  { id: 'community', title: 'Community health outreach', type: 'Volunteering', text: 'Volunteered at health and community outreach camps during undergraduate studies, assisting with participant coordination and camp operations.' },
  { id: 'event', title: 'College event hosting & coordination', type: 'Leadership', text: 'Hosted and coordinated a college event at Akash Institute of Nursing, managing stage flow and audience engagement.' },
  { id: 'cgpa', title: 'Class X academic excellence', type: 'Academic recognition', text: 'Secured the highest CGPA in Class X at Sri Vani High School. The résumé records a CGPA of 10/10.' },
  { id: 'olympiad', title: 'Olympiad gold medal', type: 'Competition recognition', text: 'Awarded a gold medal for top performance in an Olympiad examination, as recorded in the résumé. The event name and date can be added with the certificate.' },
]
