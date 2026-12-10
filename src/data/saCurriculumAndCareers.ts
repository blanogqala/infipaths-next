export const SA_PROVINCES = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'North West',
  'Northern Cape',
  'Western Cape',
] as const;

export const SA_SUBJECTS_GET = [
  'English Home Language',
  'English First Additional Language',
  'IsiZulu',
  'IsiXhosa',
  'Afrikaans',
  'Sesotho',
  'Mathematics',
  'Natural Sciences',
  'Social Sciences',
  'Economic and Management Sciences',
  'Technology',
  'Creative Arts',
  'Life Orientation',
] as const;

export const SA_SUBJECTS_FET = [
  'English Home Language',
  'English First Additional Language',
  'IsiZulu',
  'IsiXhosa',
  'Afrikaans',
  'Sesotho',
  'Mathematics',
  'Mathematical Literacy',
  'Physical Sciences',
  'Life Sciences',
  'Accounting',
  'Business Studies',
  'Economics',
  'Information Technology',
  'Computer Applications Technology',
  'Engineering Graphics and Design',
  'Geography',
  'History',
  'Agricultural Sciences',
  'Visual Arts',
  'Consumer Studies',
  'Tourism',
  'Life Orientation',
] as const;

export const CAREER_CATEGORIES = [
  'Technology & Computing',
  'Engineering',
  'Healthcare',
  'Business & Entrepreneurship',
  'Finance',
  'Education',
  'Law & Public Service',
  'Creative Industries',
  'Science & Research',
  'Agriculture & Environment',
  'Trades & Technical Careers',
  'Media & Communication',
] as const;

export type CareerCategory = (typeof CAREER_CATEGORIES)[number];

export interface CareerProfile {
  id: string;
  title: string;
  category: CareerCategory;
  shortSummary: string;
  whatTheyDo: string;
  dailyResponsibilities: string[];
  usefulSkills: string[];
  recommendedSubjects: string[];
  qualificationPathways: string[];
  possibleInstitutions: string[];
  studyDuration: string;
  careerProgression: string[];
  workingEnvironments: string[];
  challengesAndRealities: string[];
  relatedCareers: string[];
  interestTags: string[];
  strengthTags: string[];
  workEnvType: 'office-tech' | 'lab-field' | 'people-service' | 'studio-creative' | 'workshop-site';
  problemSolvingWeight: number;
  creativePracticalWeight: number;
  peopleSystemsWeight: number;
  sourceNote: string;
}

export const CAREERS_LIBRARY: CareerProfile[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    category: 'Technology & Computing',
    shortSummary: 'Design, build, test, and maintain web, mobile, and enterprise software systems.',
    whatTheyDo:
      'Software developers translate human and business needs into reliable applications, APIs, and digital tools used across banking, healthcare, education, and logistics.',
    dailyResponsibilities: [
      'Write, review, and debug application code in languages such as TypeScript, Python, Java, or C#.',
      'Collaborate with designers, product leads, and teammates to plan features.',
      'Test software behaviour, fix bugs, and document technical decisions.',
      'Continuously learn new tools, cloud services, and security practices.',
    ],
    usefulSkills: ['Logical problem-solving', 'Programming', 'Debugging', 'Team collaboration', 'Clear written communication'],
    recommendedSubjects: ['Mathematics', 'Information Technology', 'Physical Sciences', 'English Home/FAL'],
    qualificationPathways: [
      'BSc Computer Science / BSc IT',
      'National Diploma / BEngTech in Software Development (University of Technology)',
      'TVET NC(V) Information Technology & Computer Science + NQF Level 5/6 coding learnership',
      'Accredited software engineering bootcamps combined with portfolio projects',
    ],
    possibleInstitutions: [
      'University of Cape Town (UCT)',
      'University of Pretoria (UP)',
      'University of the Witwatersrand (Wits)',
      'Tshwane University of Technology (TUT)',
      'Cape Peninsula University of Technology (CPUT)',
      'Public TVET Colleges (e.g., False Bay, Tshwane North)',
    ],
    studyDuration: 'Typically 3–4 years for a degree or diploma; 1–3 years for TVET/learnership routes.',
    careerProgression: ['Junior Developer', 'Intermediate Software Engineer', 'Senior Engineer / Tech Lead', 'Software Architect or Engineering Manager'],
    workingEnvironments: ['Tech teams and software studios', 'Banks, retail, and telecoms', 'Remote or hybrid offices', 'Independent freelancing'],
    challengesAndRealities: [
      'Requires patience when troubleshooting stubborn bugs or unclear requirements.',
      'Technology evolves quickly, requiring ongoing self-directed learning.',
      'Long hours at a screen require healthy posture and focus habits.',
    ],
    relatedCareers: ['data-scientist', 'ux-ui-designer', 'cybersecurity-analyst'],
    interestTags: ['Coding & Software', 'Puzzles & Logic', 'Building Things'],
    strengthTags: ['Analytical Thinking', 'Persistence', 'Attention to Detail'],
    workEnvType: 'office-tech',
    problemSolvingWeight: 5,
    creativePracticalWeight: 3,
    peopleSystemsWeight: 2,
    sourceNote: 'Illustrative South African pathway summary — verify current institutional prospectuses and APS rules before applying.',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Technology & Computing',
    shortSummary: 'Turn raw datasets into clear patterns, forecasts, and practical decisions.',
    whatTheyDo:
      'Data scientists clean complex data, run statistical models, and build visual dashboards to help hospitals, municipalities, banks, and shops solve real problems.',
    dailyResponsibilities: [
      'Clean and prepare messy spreadsheets and database records.',
      'Analyse trends using Python, R, SQL, and statistics.',
      'Present findings visually so non-technical teams can act on them.',
      'Validate models carefully to prevent unfair or inaccurate predictions.',
    ],
    usefulSkills: ['Statistics & numeracy', 'Data visualisation', 'Critical thinking', 'SQL / Python', 'Storytelling with numbers'],
    recommendedSubjects: ['Mathematics', 'Information Technology', 'Physical Sciences', 'Economics'],
    qualificationPathways: [
      'BSc Data Science / BSc Mathematical Statistics / BCom Informatics',
      'National Diploma in Mathematical Sciences or Business Intelligence',
      'Bridging Science/Commerce Extended Curriculum Programmes (ECP)',
    ],
    possibleInstitutions: [
      'Stellenbosch University',
      'University of Pretoria (UP)',
      'University of Johannesburg (UJ)',
      'North-West University (NWU)',
      'Durban University of Technology (DUT)',
    ],
    studyDuration: 'Typically 3–4 years undergraduate (often followed by Honours for specialised data roles).',
    careerProgression: ['Junior Data Analyst', 'Data Scientist', 'Lead Analytics Specialist', 'Head of Data'],
    workingEnvironments: ['Financial institutions', 'Healthcare and public research', 'E-commerce and telecoms', 'Hybrid team offices'],
    challengesAndRealities: [
      'Much of the job involves cleaning incomplete or inconsistent records before any modelling starts.',
      'Requires strong mathematical foundations and ethical care with personal data.',
    ],
    relatedCareers: ['software-developer', 'financial-analyst', 'actuarial-analyst'],
    interestTags: ['Numbers & Patterns', 'Coding & Software', 'Research & Investigation'],
    strengthTags: ['Analytical Thinking', 'Curiosity', 'Pattern Recognition'],
    workEnvType: 'office-tech',
    problemSolvingWeight: 5,
    creativePracticalWeight: 2,
    peopleSystemsWeight: 2,
    sourceNote: 'Illustrative South African pathway summary — verify current institutional prospectuses before applying.',
  },
  {
    id: 'civil-engineer',
    title: 'Civil Engineer',
    category: 'Engineering',
    shortSummary: 'Plan, design, and oversee bridges, clean water systems, roads, and safe buildings.',
    whatTheyDo:
      'Civil engineers shape essential infrastructure across South Africa—from stormwater drainage and rural bridges to green energy foundations and public housing.',
    dailyResponsibilities: [
      'Use engineering drawings (CAD) and structural calculations to design safe structures.',
      'Inspect construction sites to verify materials, safety, and soil conditions.',
      'Estimate project quantities, budgets, and timelines with contractors.',
      'Ensure projects comply with municipal and environmental standards.',
    ],
    usefulSkills: ['Spatial reasoning', 'Applied mathematics & physics', 'Technical drawing', 'Project coordination', 'Safety awareness'],
    recommendedSubjects: ['Mathematics', 'Physical Sciences', 'Engineering Graphics and Design', 'Geography'],
    qualificationPathways: [
      'BEng / BSc(Eng) Civil Engineering (ECSA-accredited)',
      'BEngTech / National Diploma in Civil Engineering (University of Technology)',
      'TVET Civil Engineering & Building Construction (N1–N6 / NC(V)) leading to artisan or technician roles',
    ],
    possibleInstitutions: [
      'University of Cape Town (UCT)',
      'University of Pretoria (UP)',
      'University of KwaZulu-Natal (UKZN)',
      'Tshwane University of Technology (TUT)',
      'Nelson Mandela University (NMU)',
      'Public TVET Engineering Campuses',
    ],
    studyDuration: '4 years for BEng; 3 years for BEngTech/Diploma plus workplace experiential training.',
    careerProgression: ['Candidate Engineer / Technician', 'Registered Professional Engineer (Pr Eng / Pr Tech Eng)', 'Project Engineer', 'Infrastructure Director'],
    workingEnvironments: ['Engineering consultancies', 'Outdoor construction sites', 'Municipalities & state entities', 'Mining & water boards'],
    challengesAndRealities: [
      'Site visits can involve early mornings, dust, heat, and strict safety compliance.',
      'High responsibility for public safety and strict deadlines.',
    ],
    relatedCareers: ['electrical-artisan', 'architectural-technologist', 'environmental-scientist'],
    interestTags: ['Building Things', 'Science & Nature', 'Practical Hands-On Work'],
    strengthTags: ['Spatial Vision', 'Analytical Thinking', 'Leadership'],
    workEnvType: 'workshop-site',
    problemSolvingWeight: 5,
    creativePracticalWeight: 4,
    peopleSystemsWeight: 3,
    sourceNote: 'Illustrative South African pathway summary — verify ECSA accreditation and university admission rules.',
  },
  {
    id: 'registered-nurse',
    title: 'Registered Nurse & Healthcare Practitioner',
    category: 'Healthcare',
    shortSummary: 'Deliver compassionate clinical care, health education, and community clinic support.',
    whatTheyDo:
      'Registered nurses assess patients, administer treatments, support families, and keep clinics and hospital wards running with clinical precision and empathy.',
    dailyResponsibilities: [
      'Monitor patient vital signs, symptoms, and medication schedules.',
      'Collaborate with doctors, pharmacists, and community health workers.',
      'Educate patients and families on recovery, nutrition, and preventative health.',
      'Maintain accurate patient records in busy ward or clinic settings.',
    ],
    usefulSkills: ['Empathy & active listening', 'Calm under pressure', 'Scientific observation', 'Clear communication', 'Teamwork'],
    recommendedSubjects: ['Life Sciences', 'Mathematics or Mathematical Literacy', 'English Home/FAL', 'Physical Sciences (helpful)'],
    qualificationPathways: [
      'Bachelor of Nursing (BNurs) at a university',
      'Diploma in Nursing at an accredited Nursing College (SANC-registered)',
      'Higher Certificate in Auxiliary Nursing as a stepping-stone pathway',
    ],
    possibleInstitutions: [
      'University of the Western Cape (UWC)',
      'University of KwaZulu-Natal (UKZN)',
      'University of Limpopo',
      'Provincial Public Nursing Colleges (e.g., Gauteng, Western Cape, KZN Colleges of Nursing)',
    ],
    studyDuration: '4 years for Bachelor of Nursing; 3 years for Diploma in Nursing (including clinical hours).',
    careerProgression: ['Community Service Nurse', 'Professional Nurse', 'Clinical Specialist (Midwifery, Primary Health, ICU)', 'Nursing Unit Manager'],
    workingEnvironments: ['Public & private hospitals', 'Community clinics', 'Schools and occupational health centres', 'NGOs'],
    challengesAndRealities: [
      'Shift work (nights, weekends, public holidays) and emotionally demanding days.',
      'Standing for long periods while staying attentive to detail.',
    ],
    relatedCareers: ['pharmacist', 'physiotherapist', 'social-worker'],
    interestTags: ['Helping People', 'Health & Biology', 'Community Impact'],
    strengthTags: ['Empathy', 'Calm Under Pressure', 'Attention to Detail'],
    workEnvType: 'people-service',
    problemSolvingWeight: 3,
    creativePracticalWeight: 3,
    peopleSystemsWeight: 5,
    sourceNote: 'Illustrative South African pathway summary — verify SANC-accredited nursing college and university intake requirements.',
  },
  {
    id: 'graphic-designer',
    title: 'Graphic & Brand Designer',
    category: 'Creative Industries',
    shortSummary: 'Craft visual identities, posters, digital interfaces, and storytelling assets.',
    whatTheyDo:
      'Graphic and brand designers combine typography, colour, layout, and illustration to help organisations communicate clearly across print and digital media.',
    dailyResponsibilities: [
      'Interpret client or community briefs into visual concepts and moodboards.',
      'Design logos, social graphics, packaging, and digital layouts.',
      'Prepare print-ready artwork and responsive web assets.',
      'Present creative choices clearly and incorporate constructive feedback.',
    ],
    usefulSkills: ['Visual composition', 'Typography & colour sense', 'Creative storytelling', 'Design software', 'Receiving feedback'],
    recommendedSubjects: ['Visual Arts', 'Design', 'Information Technology or CAT', 'English Home/FAL'],
    qualificationPathways: [
      'BA / BDes in Graphic Design or Visual Communication',
      'National Diploma in Graphic Design (University of Technology)',
      'TVET Art & Design / Multimedia learnerships + curated portfolio',
    ],
    possibleInstitutions: [
      'Cape Peninsula University of Technology (CPUT)',
      'University of Johannesburg (UJ)',
      'Durban University of Technology (DUT)',
      'Vega / Inscape / Accredited Design Colleges',
      'Public TVET Media & Design Programmes',
    ],
    studyDuration: 'Typically 3 years for a degree/diploma; 1–2 years for certificates and portfolio tracks.',
    careerProgression: ['Junior Designer', 'Mid-Weight Brand Designer', 'Art Director', 'Creative Director or Studio Founder'],
    workingEnvironments: ['Design & advertising studios', 'In-house brand teams', 'Publishing & EdTech', 'Freelance studio'],
    challengesAndRealities: [
      'Revisions and tight client deadlines require resilience and time management.',
      'A strong portfolio of real projects matters just as much as formal marks.',
    ],
    relatedCareers: ['ux-ui-designer', 'digital-content-producer', 'entrepreneur'],
    interestTags: ['Art & Design', 'Storytelling & Media', 'Building Things'],
    strengthTags: ['Creativity', 'Visual Eye', 'Communication'],
    workEnvType: 'studio-creative',
    problemSolvingWeight: 3,
    creativePracticalWeight: 5,
    peopleSystemsWeight: 3,
    sourceNote: 'Illustrative South African pathway summary — many design programmes require a creative portfolio alongside school results.',
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur & Small Business Founder',
    category: 'Business & Entrepreneurship',
    shortSummary: 'Spot local needs, design viable products or services, and build sustainable ventures.',
    whatTheyDo:
      'Entrepreneurs identify everyday problems in communities or industries, test practical solutions, manage cash flow, and grow teams that create jobs.',
    dailyResponsibilities: [
      'Talk with customers to understand what they genuinely need and value.',
      'Track income, costs, pricing, and cash flow carefully.',
      'Market products or services online and through local networks.',
      'Solve daily operational surprises and coordinate suppliers.',
    ],
    usefulSkills: ['Initiative & adaptability', 'Basic financial literacy', 'Persuasive pitching', 'Customer empathy', 'Resilience'],
    recommendedSubjects: ['Business Studies', 'Accounting', 'Economics', 'Mathematics or Mathematical Literacy'],
    qualificationPathways: [
      'BCom Entrepreneurship / Business Management',
      'National Diploma in Small Business Management / Marketing',
      'TVET Business Management (N4–N6) + NYDA / SEDA youth enterprise incubators',
      'Starting a micro-venture alongside vocational trade or tech skills',
    ],
    possibleInstitutions: [
      'University of Pretoria (UP)',
      'University of Johannesburg (UJ)',
      'University of the Free State (UFS)',
      'Public TVET Colleges (Business Studies N4–N6)',
      'Youth Entrepreneurship Incubators',
    ],
    studyDuration: 'Flexible — from short incubator programmes to 3-year BCom/Diploma studies.',
    careerProgression: ['Side-Hustle / Micro-Enterprise', 'Registered SME Founder', 'Multi-Site Business Owner', 'Venture Builder / Mentor'],
    workingEnvironments: ['Community markets & retail spaces', 'Co-working hubs', 'Workshops & home studios', 'Digital storefronts'],
    challengesAndRealities: [
      'Income can be irregular in the first 1–2 years; discipline with budgets is essential.',
      'Wearing many hats—sales, bookkeeping, and customer support—requires strong organisation.',
    ],
    relatedCareers: ['financial-analyst', 'graphic-designer', 'agribusiness-manager'],
    interestTags: ['Business & Leadership', 'Building Things', 'Community Impact'],
    strengthTags: ['Initiative', 'Communication', 'Resilience'],
    workEnvType: 'people-service',
    problemSolvingWeight: 4,
    creativePracticalWeight: 4,
    peopleSystemsWeight: 4,
    sourceNote: 'Illustrative South African pathway summary — combine practical experience with financial management skills.',
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst & Chartered Accounting Pathway',
    category: 'Finance',
    shortSummary: 'Analyse budgets, investments, and financial health to guide smart decisions.',
    whatTheyDo:
      'Financial analysts and accountants evaluate cash flows, prepare financial statements, assess risk, and help companies, schools, and public agencies use money wisely.',
    dailyResponsibilities: [
      'Review monthly budgets, expenses, and revenue forecasts.',
      'Build spreadsheet models to compare business scenarios.',
      'Prepare clear reports explaining financial risks and savings opportunities.',
      'Ensure records follow South African tax and accounting rules.',
    ],
    usefulSkills: ['Numerical accuracy', 'Spreadsheet modelling', 'Ethical judgement', 'Analytical reading', 'Attention to detail'],
    recommendedSubjects: ['Mathematics', 'Accounting', 'Economics', 'English Home/FAL'],
    qualificationPathways: [
      'BCom Accounting / Financial Sciences (SAICA-accredited CA(SA) stream)',
      'BCom Finance / Economics / Risk Management',
      'National Diploma in Accounting or Internal Auditing (University of Technology)',
      'TVET Financial Management (N4–N6) + FASSET learnerships',
    ],
    possibleInstitutions: [
      'University of Johannesburg (UJ)',
      'University of Cape Town (UCT)',
      'University of KwaZulu-Natal (UKZN)',
      'North-West University (NWU)',
      'Walter Sisulu University (WSU)',
    ],
    studyDuration: '3–4 years undergraduate; CA(SA) includes CTA Honours plus 3-year SAICA articles.',
    careerProgression: ['Trainee Accountant / Junior Analyst', 'Financial Analyst / Qualified Accountant', 'Financial Manager', 'Chief Financial Officer'],
    workingEnvironments: ['Accounting & audit firms', 'Banks and insurers', 'Corporate finance departments', 'Public sector treasury'],
    challengesAndRealities: [
      'Month-end and audit seasons come with strict deadlines and detailed checks.',
      'Requires consistent study habits, especially for Mathematics and Accounting.',
    ],
    relatedCareers: ['entrepreneur', 'data-scientist', 'commercial-attorney'],
    interestTags: ['Numbers & Patterns', 'Business & Leadership'],
    strengthTags: ['Attention to Detail', 'Analytical Thinking', 'Integrity'],
    workEnvType: 'office-tech',
    problemSolvingWeight: 5,
    creativePracticalWeight: 2,
    peopleSystemsWeight: 3,
    sourceNote: 'Illustrative South African pathway summary — verify SAICA / SAIPA / CIMA pathway requirements directly.',
  },
  {
    id: 'high-school-educator',
    title: 'High School Educator (STEM & Languages)',
    category: 'Education',
    shortSummary: 'Inspire and guide learners through classroom teaching, mentoring, and subject mastery.',
    whatTheyDo:
      'Educators design engaging lessons, spot when a learner is stuck, build supportive classrooms, and prepare young people for matric and life beyond school.',
    dailyResponsibilities: [
      'Plan structured, interactive lessons aligned to CAPS learning outcomes.',
      'Assess assignments and give encouraging, actionable feedback.',
      'Support learners during extra-curricular clubs or study sessions.',
      'Collaborate with fellow teachers and families to support learner wellbeing.',
    ],
    usefulSkills: ['Patience & empathy', 'Public speaking', 'Subject mastery', 'Lesson planning', 'Conflict resolution'],
    recommendedSubjects: ['English Home/FAL', 'Two or more teaching specialisations (e.g., Mathematics, Physical Sciences, History, Accounting)'],
    qualificationPathways: [
      'Bachelor of Education (BEd — Senior & FET Phase)',
      'Subject Bachelor Degree (e.g., BSc or BA) + Postgraduate Certificate in Education (PGCE)',
    ],
    possibleInstitutions: [
      'University of Pretoria (UP)',
      'University of the Witwatersrand (Wits)',
      'University of KwaZulu-Natal (UKZN)',
      'UNISA',
      'Sol Plaatje University (SPU)',
    ],
    studyDuration: '4 years for BEd; 3 years undergrad + 1 year PGCE (includes teaching practice).',
    careerProgression: ['Newly Qualified Teacher', 'Senior Teacher / Subject Head', 'Head of Department (HOD)', 'Deputy Principal / Principal'],
    workingEnvironments: ['Public & independent high schools', 'Online tutoring platforms', 'Curriculum NGOs', 'Community learning centres'],
    challengesAndRealities: [
      'Large class sizes and marking workloads require good pacing and boundaries.',
      'Deeply rewarding when learners grasp difficult ideas and gain confidence.',
    ],
    relatedCareers: ['registered-nurse', 'social-worker', 'journalist-communicator'],
    interestTags: ['Helping People', 'Community Impact', 'Storytelling & Media'],
    strengthTags: ['Empathy', 'Communication', 'Leadership'],
    workEnvType: 'people-service',
    problemSolvingWeight: 3,
    creativePracticalWeight: 3,
    peopleSystemsWeight: 5,
    sourceNote: 'Illustrative South African pathway summary — look into Funza Lushaka bursary criteria for priority teaching subjects.',
  },
  {
    id: 'legal-public-service',
    title: 'Legal Practitioner & Public Policy Specialist',
    category: 'Law & Public Service',
    shortSummary: 'Advocate for fairness, interpret constitutional law, and shape public policy.',
    whatTheyDo:
      'Attorneys, advocates, and public policy analysts research legislation, represent clients, draft agreements, and strengthen justice and municipal governance.',
    dailyResponsibilities: [
      'Read statutes, case law, and policy documents closely.',
      'Interview clients or community stakeholders to gather accurate facts.',
      'Draft contracts, legal opinions, or policy recommendations.',
      'Present structured, evidence-backed arguments clearly.',
    ],
    usefulSkills: ['Critical reading & writing', 'Logical debate', 'Research rigour', 'Ethics', 'Public speaking'],
    recommendedSubjects: ['English Home/FAL', 'History', 'Economics or Business Studies', 'Mathematics or Mathematical Literacy'],
    qualificationPathways: [
      'LLB (Bachelor of Laws — 4 years)',
      'BA Law or BCom Law (3 years) followed by 2-year LLB',
      'BA Public Administration / Political Studies for policy & governance roles',
    ],
    possibleInstitutions: [
      'University of the Witwatersrand (Wits)',
      'University of Fort Hare (UFH)',
      'University of the Western Cape (UWC)',
      'University of Pretoria (UP)',
      'University of Limpopo',
    ],
    studyDuration: '4 years for direct LLB; 5 years for BA/BCom Law + LLB, plus Practical Vocational Training (articles/pupillage).',
    careerProgression: ['Candidate Attorney', 'Admitted Attorney / Advocate', 'Senior Associate / State Counsel', 'Partner / Magistrate / Policy Director'],
    workingEnvironments: ['Law firms & Legal Aid clinics', 'Courts & tribunals', 'Government departments & NGOs', 'Corporate legal teams'],
    challengesAndRealities: [
      'Heavy reading and precise writing demands strong language stamina.',
      'Candidate attorney stipends can be modest before admission.',
    ],
    relatedCareers: ['journalist-communicator', 'financial-analyst', 'high-school-educator'],
    interestTags: ['Law & Justice', 'Helping People', 'Research & Investigation'],
    strengthTags: ['Communication', 'Analytical Thinking', 'Integrity'],
    workEnvType: 'people-service',
    problemSolvingWeight: 4,
    creativePracticalWeight: 2,
    peopleSystemsWeight: 5,
    sourceNote: 'Illustrative South African pathway summary — verify Legal Practice Council (LPC) admission steps.',
  },
  {
    id: 'biomedical-scientist',
    title: 'Biomedical & Environmental Researcher',
    category: 'Science & Research',
    shortSummary: 'Investigate diseases, genetics, ecosystems, and climate resilience in labs and field sites.',
    whatTheyDo:
      'Scientists conduct experiments, test water and soil quality, analyse biological samples, and contribute evidence for public health and conservation.',
    dailyResponsibilities: [
      'Run laboratory tests using microscopes, assays, and calibrated instruments.',
      'Record observations carefully in lab notebooks and statistical tools.',
      'Read scientific journals and collaborate with research teams.',
      'Follow strict laboratory biosafety and ethical protocols.',
    ],
    usefulSkills: ['Scientific method', 'Precision & patience', 'Laboratory technique', 'Data analysis', 'Technical writing'],
    recommendedSubjects: ['Life Sciences', 'Physical Sciences', 'Mathematics', 'English Home/FAL'],
    qualificationPathways: [
      'BSc in Biological Sciences / Biochemistry / Microbiology / Environmental Science',
      'BHSc in Medical Laboratory Science (HPCSA-registered)',
      'National Diploma in Biotechnology or Analytical Chemistry (University of Technology)',
    ],
    possibleInstitutions: [
      'Stellenbosch University',
      'University of Cape Town (UCT)',
      'University of KwaZulu-Natal (UKZN)',
      'Rhodes University',
      'Cape Peninsula University of Technology (CPUT)',
    ],
    studyDuration: '3–4 years undergraduate; research scientist tracks often continue to Honours/MSc.',
    careerProgression: ['Lab Technician / Research Assistant', 'Medical Scientist / Researcher', 'Senior Principal Investigator', 'Lab Director'],
    workingEnvironments: ['Diagnostic & university labs', 'Nature reserves & field stations', 'Water utilities', 'Pharmaceutical companies'],
    challengesAndRealities: [
      'Experiments often take multiple trials before producing clear answers.',
      'Research careers often require postgraduate study (Honours or Masters).',
    ],
    relatedCareers: ['registered-nurse', 'agribusiness-manager', 'data-scientist'],
    interestTags: ['Science & Nature', 'Health & Biology', 'Research & Investigation'],
    strengthTags: ['Curiosity', 'Attention to Detail', 'Persistence'],
    workEnvType: 'lab-field',
    problemSolvingWeight: 5,
    creativePracticalWeight: 3,
    peopleSystemsWeight: 2,
    sourceNote: 'Illustrative South African pathway summary — check HPCSA registration requirements for clinical lab roles.',
  },
  {
    id: 'agribusiness-manager',
    title: 'Agricultural Scientist & Agribusiness Specialist',
    category: 'Agriculture & Environment',
    shortSummary: 'Combine soil science, water-wise farming, and food supply chains for sustainable harvests.',
    whatTheyDo:
      'Agricultural specialists improve crop yields, manage livestock health, adopt climate-smart irrigation, and connect farms to local and export markets.',
    dailyResponsibilities: [
      'Assess soil nutrition, crop health, and water-efficient irrigation schedules.',
      'Plan seasonal planting budgets, equipment upkeep, and harvest logistics.',
      'Work alongside farm teams, agronomists, and food buyers.',
      'Adopt sustainable soil conservation and climate-resilient practices.',
    ],
    usefulSkills: ['Applied biology & soil sense', 'Planning & logistics', 'Practical problem-solving', 'Financial budgeting', 'Team leadership'],
    recommendedSubjects: ['Agricultural Sciences', 'Life Sciences', 'Mathematics or Mathematical Literacy', 'Business Studies'],
    qualificationPathways: [
      'BSc Agric / BAgric in Agronomy, Soil Science, or Agricultural Economics',
      'National Diploma in Agriculture (Agricultural Colleges & Universities of Technology)',
      'TVET Primary Agriculture (NC(V)) + AgriSETA learnerships',
    ],
    possibleInstitutions: [
      'University of the Free State (UFS)',
      'University of Limpopo',
      'Stellenbosch University',
      'Cedara / Elsenburg / Grootfontein Agricultural Colleges',
      'Tshwane University of Technology (TUT)',
    ],
    studyDuration: '3 years for Diploma/BAgric; 4 years for BSc Agric.',
    careerProgression: ['Junior Agronomist / Farm Supervisor', 'Farm or Supply Chain Manager', 'Agricultural Consultant', 'Agribusiness Founder'],
    workingEnvironments: ['Farms, orchards & greenhouses', 'Agricultural co-ops & food processors', 'Rural extension services', 'Soil labs'],
    challengesAndRealities: [
      'Weather variability (droughts, frost, hail) demands smart planning and adaptability.',
      'Early mornings and hands-on outdoor work in rural or peri-urban areas.',
    ],
    relatedCareers: ['biomedical-scientist', 'civil-engineer', 'entrepreneur'],
    interestTags: ['Science & Nature', 'Practical Hands-On Work', 'Business & Leadership'],
    strengthTags: ['Persistence', 'Practical Judgement', 'Leadership'],
    workEnvType: 'lab-field',
    problemSolvingWeight: 4,
    creativePracticalWeight: 4,
    peopleSystemsWeight: 3,
    sourceNote: 'Illustrative South African pathway summary — explore provincial agricultural colleges and AgriSETA pathways.',
  },
  {
    id: 'electrical-artisan',
    title: 'Electrical & Renewable Energy Artisan',
    category: 'Trades & Technical Careers',
    shortSummary: 'Install, test, and maintain electrical wiring, solar PV microgrids, and industrial motors.',
    whatTheyDo:
      'Qualified electricians and solar technicians keep homes, clinics, factories, and renewable energy systems safe, wired to code, and running reliably.',
    dailyResponsibilities: [
      'Read circuit diagrams and install safe electrical distribution boards and solar inverters.',
      'Test voltage, earthing, and fault protection using diagnostic meters.',
      'Troubleshoot outages and repair motors, panels, or cabling.',
      'Follow strict occupational health and SANS wiring safety regulations.',
    ],
    usefulSkills: ['Hands-on precision', 'Circuit reasoning', 'Safety discipline', 'Troubleshooting', 'Customer communication'],
    recommendedSubjects: ['Mathematics', 'Physical Sciences or Technical Sciences', 'Electrical Technology', 'Engineering Graphics and Design'],
    qualificationPathways: [
      'TVET NC(V) Electrical Infrastructure Construction or N1–N3 Engineering Studies',
      'Accredited Apprenticeship / Learnership leading to QCTO Trade Test (Red Seal Artisan)',
      'Solar PV / Renewable Energy installer short qualifications',
    ],
    possibleInstitutions: [
      'Public TVET Colleges nationwide (e.g., Ekurhuleni East, Northlink, Umfolozi, Orbit)',
      'MERSETA / EWSETA accredited trade test centres',
      'Technical High Schools + Apprenticeship employers',
    ],
    studyDuration: 'Typically 3–4 years combining TVET theory and workplace apprenticeship before the Trade Test.',
    careerProgression: ['Apprentice Electrician', 'Qualified Red Seal Artisan', 'Master Installation Electrician / Solar Specialist', 'Electrical Contractor'],
    workingEnvironments: ['Residential & commercial buildings', 'Solar & wind installations', 'Factories & mines', 'Own contracting business'],
    challengesAndRealities: [
      'Strict zero-shortcut safety rules—working with electricity demands focus.',
      'Physical work (ladders, rooftops, confined spaces) in varying weather.',
    ],
    relatedCareers: ['civil-engineer', 'entrepreneur', 'software-developer'],
    interestTags: ['Practical Hands-On Work', 'Building Things', 'Puzzles & Logic'],
    strengthTags: ['Practical Judgement', 'Attention to Detail', 'Persistence'],
    workEnvType: 'workshop-site',
    problemSolvingWeight: 4,
    creativePracticalWeight: 5,
    peopleSystemsWeight: 2,
    sourceNote: 'Illustrative South African pathway summary — Red Seal artisans are in consistent demand across infrastructure and solar.',
  },
  {
    id: 'journalist-communicator',
    title: 'Digital Journalist & Communication Specialist',
    category: 'Media & Communication',
    shortSummary: 'Investigate stories, verify facts, and communicate clearly across audio, video, and print.',
    whatTheyDo:
      'Journalists and communicators interview people, fact-check public information, produce podcasts or articles, and help communities stay informed.',
    dailyResponsibilities: [
      'Research topics, verify sources, and conduct respectful interviews.',
      'Write crisp articles, scripts, or public information campaigns.',
      'Edit audio, video, or social explainers for diverse audiences.',
      'Uphold media ethics, accuracy, and balanced reporting.',
    ],
    usefulSkills: ['Interviewing & listening', 'Clear writing', 'Fact-checking', 'Audio/video storytelling', 'Deadline focus'],
    recommendedSubjects: ['English Home/FAL', 'Additional South African Languages', 'History', 'CAT or Visual Arts'],
    qualificationPathways: [
      'BA Journalism / Media Studies / Communication Science',
      'National Diploma in Journalism or Public Relations (University of Technology)',
      'Community radio / digital media internships & portfolio building',
    ],
    possibleInstitutions: [
      'Rhodes University',
      'University of Johannesburg (UJ)',
      'Cape Peninsula University of Technology (CPUT)',
      'Tshwane University of Technology (TUT)',
      'UNISA',
    ],
    studyDuration: 'Typically 3 years for BA or National Diploma.',
    careerProgression: ['Junior Reporter / Content Coordinator', 'Senior Journalist / Producer', 'Communications Manager', 'Editor or Media Strategist'],
    workingEnvironments: ['Newsrooms & community radio', 'NGO & public communications teams', 'Podcast & video studios', 'Remote digital media'],
    challengesAndRealities: [
      'Fast news cycles and fact-checking pressure require calm accuracy.',
      'Building a strong writing/audio portfolio early opens many doors.',
    ],
    relatedCareers: ['graphic-designer', 'legal-public-service', 'high-school-educator'],
    interestTags: ['Storytelling & Media', 'Helping People', 'Research & Investigation'],
    strengthTags: ['Communication', 'Curiosity', 'Empathy'],
    workEnvType: 'studio-creative',
    problemSolvingWeight: 3,
    creativePracticalWeight: 4,
    peopleSystemsWeight: 4,
    sourceNote: 'Illustrative South African pathway summary — multilingual communication skills are a major asset in South Africa.',
  },
];

export interface DiagnosticQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SUBJECT_DIAGNOSTICS: Record<string, DiagnosticQuestion[]> = {
  Mathematics: [
    {
      id: 'math-1',
      topic: 'Algebraic Equations & Factorisation',
      question: 'If 3x - 7 = 2x + 5, what is the value of x?',
      options: ['x = 2', 'x = 12', 'x = -2', 'x = 6'],
      correctIndex: 1,
      explanation: 'Subtract 2x from both sides to get x - 7 = 5, then add 7 to both sides: x = 12.',
    },
    {
      id: 'math-2',
      topic: 'Percentages & Ratios',
      question: 'A textbook marked at R240 is discounted by 15%. What is the new price?',
      options: ['R204', 'R225', 'R196', 'R216'],
      correctIndex: 0,
      explanation: '10% of 240 is 24 and 5% is 12, so 15% = R36. R240 - R36 = R204.',
    },
    {
      id: 'math-3',
      topic: 'Functions & Straight-Line Graphs',
      question: 'What is the gradient (slope) of the line y = -2x + 6?',
      options: ['6', '-2', '2', '-6'],
      correctIndex: 1,
      explanation: 'In y = mx + c, m is the gradient. Here m = -2.',
    },
    {
      id: 'math-4',
      topic: 'Exponents & Laws of Indices',
      question: 'Simplify (2³ × 2⁴) ÷ 2²:',
      options: ['2⁵', '2¹⁰', '2⁶', '2⁹'],
      correctIndex: 0,
      explanation: 'Add exponents when multiplying (3 + 4 = 7) and subtract when dividing (7 - 2 = 5), giving 2⁵ = 32.',
    },
  ],
  'Physical Sciences': [
    {
      id: 'phys-1',
      topic: 'Kinematics & Motion',
      question: 'A car travels 150 km in 2 hours. What is its average speed?',
      options: ['50 km/h', '75 km/h', '100 km/h', '300 km/h'],
      correctIndex: 1,
      explanation: 'Average speed = distance ÷ time = 150 km ÷ 2 h = 75 km/h.',
    },
    {
      id: 'phys-2',
      topic: 'Electricity & Ohm’s Law',
      question: 'Using V = I × R, if current I = 2 A and resistance R = 6 Ω, what is potential difference V?',
      options: ['3 V', '8 V', '12 V', '0.33 V'],
      correctIndex: 2,
      explanation: 'V = 2 A × 6 Ω = 12 V.',
    },
    {
      id: 'phys-3',
      topic: 'Chemical Reactions & Balancing',
      question: 'In a balanced chemical equation, which quantity must always be equal on both sides?',
      options: ['Number of molecules', 'Number of atoms of each element', 'Volume of gases', 'Colour of reactants'],
      correctIndex: 1,
      explanation: 'Conservation of mass means the number of atoms of each element is conserved.',
    },
  ],
  'Life Sciences': [
    {
      id: 'bio-1',
      topic: 'Cell Structure & Function',
      question: 'Which organelle is primarily responsible for cellular respiration (releasing energy as ATP)?',
      options: ['Chloroplast', 'Mitochondrion', 'Vacuole', 'Ribosome'],
      correctIndex: 1,
      explanation: 'Mitochondria convert glucose and oxygen into usable cellular energy (ATP).',
    },
    {
      id: 'bio-2',
      topic: 'Photosynthesis & Plant Systems',
      question: 'Which gas is taken in by green plants during photosynthesis?',
      options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Methane'],
      correctIndex: 2,
      explanation: 'Plants absorb CO₂ and water using light energy to make glucose and release oxygen.',
    },
    {
      id: 'bio-3',
      topic: 'Human Systems & Homeostasis',
      question: 'Which hormone helps lower high blood glucose levels after a meal?',
      options: ['Adrenaline', 'Insulin', 'Thyroxin', 'Glucagon'],
      correctIndex: 1,
      explanation: 'Insulin signals liver and muscle cells to absorb glucose from the bloodstream.',
    },
  ],
  Accounting: [
    {
      id: 'acc-1',
      topic: 'Accounting Equation',
      question: 'If Assets = R85 000 and Liabilities = R32 000, what is Owner’s Equity?',
      options: ['R117 000', 'R53 000', 'R32 000', 'R85 000'],
      correctIndex: 1,
      explanation: 'Owner’s Equity = Assets - Liabilities = R85 000 - R32 000 = R53 000.',
    },
    {
      id: 'acc-2',
      topic: 'Journals & Source Documents',
      question: 'Which journal records cash received from customers for services or sales?',
      options: ['Cash Payments Journal (CPJ)', 'Cash Receipts Journal (CRJ)', 'Debtors Journal (DJ)', 'Creditors Journal (CJ)'],
      correctIndex: 1,
      explanation: 'All incoming cash transactions are recorded in the Cash Receipts Journal (CRJ).',
    },
    {
      id: 'acc-3',
      topic: 'Income Statement Basics',
      question: 'Gross Profit is calculated as:',
      options: ['Sales minus Operating Expenses', 'Sales minus Cost of Sales', 'Net Profit plus Tax', 'Assets minus Liabilities'],
      correctIndex: 1,
      explanation: 'Gross Profit = Sales - Cost of Sales before deducting operating expenses.',
    },
  ],
  'English Home Language': [
    {
      id: 'eng-1',
      topic: 'Comprehension & Inference',
      question: 'When a passage uses the phrase "against all odds", what tone is the writer conveying?',
      options: ['Indifference', 'Determination despite difficulty', 'Sarcasm', 'Confusion'],
      correctIndex: 1,
      explanation: '"Against all odds" highlights resilience and achievement despite major obstacles.',
    },
    {
      id: 'eng-2',
      topic: 'Active vs Passive Voice',
      question: 'Which sentence is written in the active voice?',
      options: [
        'The science project was built by Lerato.',
        'Lerato built the solar science project.',
        'The project had been completed yesterday.',
        'A prize was awarded to the team.',
      ],
      correctIndex: 1,
      explanation: 'In active voice, the subject ("Lerato") performs the action ("built").',
    },
    {
      id: 'eng-3',
      topic: 'Paragraph Coherence',
      question: 'What is the main role of a topic sentence in an essay paragraph?',
      options: [
        'To list every reference',
        'To state the central idea of the paragraph clearly',
        'To replace the conclusion',
        'To add decorative adjectives',
      ],
      correctIndex: 1,
      explanation: 'A strong topic sentence introduces the main point that the supporting sentences explain.',
    },
  ],
};

export interface CareerMission {
  id: string;
  title: string;
  category: string;
  difficulty: 'Starter' | 'Intermediate';
  estimatedMinutes: number;
  summary: string;
  instructions: string;
  skillsExplored: string[];
  relatedCareerIds: string[];
}

export const CAREER_MISSIONS: CareerMission[] = [
  {
    id: 'mission-software-dev',
    title: 'Build a Youth Community Noticeboard Card',
    category: 'Technology & Computing',
    difficulty: 'Starter',
    estimatedMinutes: 15,
    summary: 'Edit real HTML & CSS to design a clean digital noticeboard card for a school coding club.',
    instructions:
      'Customise the HTML markup and CSS accent colour on the left, then inspect the live preview and pass all 3 design & accessibility checks.',
    skillsExplored: ['HTML & CSS Structure', 'Visual Debugging', 'Digital Product Thinking'],
    relatedCareerIds: ['software-developer', 'graphic-designer'],
  },
  {
    id: 'mission-data-scientist',
    title: 'Investigate School Library Borrowing Trends',
    category: 'Technology & Computing',
    difficulty: 'Starter',
    estimatedMinutes: 15,
    summary: 'Explore a Grade 8–12 reading dataset, spot weekly patterns, and recommend which books to restock.',
    instructions:
      'Inspect the borrowing table and chart below, filter by grade, and answer the 3 analytical questions based on the real numbers.',
    skillsExplored: ['Data Literacy', 'Pattern Recognition', 'Evidence-Based Decisions'],
    relatedCareerIds: ['data-scientist', 'financial-analyst'],
  },
  {
    id: 'mission-graphic-designer',
    title: 'Craft a Local Youth Brand Identity',
    category: 'Creative Industries',
    difficulty: 'Starter',
    estimatedMinutes: 12,
    summary: 'Choose a cohesive palette, typography pairing, and tagline for a South African community initiative.',
    instructions:
      'Select an initiative focus, pick a legible colour & font pairing, write a crisp tagline, and review the live poster mockup.',
    skillsExplored: ['Brand Storytelling', 'Typography & Contrast', 'Creative Direction'],
    relatedCareerIds: ['graphic-designer', 'journalist-communicator'],
  },
  {
    id: 'mission-entrepreneur',
    title: 'Launch & Balance a School Tuckshop Micro-Venture',
    category: 'Business & Entrepreneurship',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    summary: 'Craft a clear 3-part pitch and balance a R1,500 starter budget without running out of cash.',
    instructions:
      'Allocate your R1,500 startup capital across stock, marketing, and reserve, set your unit price, and write a concise customer pitch.',
    skillsExplored: ['Startup Budgeting', 'Pricing Strategy', 'Value Proposition Pitching'],
    relatedCareerIds: ['entrepreneur', 'agribusiness-manager'],
  },
  {
    id: 'mission-financial-analyst',
    title: 'Balance a First-Year Student Monthly Budget',
    category: 'Finance',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    summary: 'Analyse spending categories, identify leaks, and reach a 15% emergency savings target.',
    instructions:
      'Adjust the monthly spending sliders for a R4,200 student allowance until expenses are sustainable and emergency savings reach at least R630/month.',
    skillsExplored: ['Cash Flow Analysis', 'Cost Prioritisation', 'Savings Planning'],
    relatedCareerIds: ['financial-analyst', 'entrepreneur'],
  },
];

export interface OpportunityRecord {
  id: string;
  title: string;
  provider: string;
  oppType:
    | 'University'
    | 'TVET College'
    | 'Bursary'
    | 'Scholarship'
    | 'Learnership'
    | 'Apprenticeship'
    | 'Internship'
    | 'Skills Programme';
  province: string;
  targetGrades: number[];
  careerCategories: CareerCategory[];
  qualificationFocus: string;
  requirementsSummary: string;
  closingWindow: string;
  isDemonstrationRecord: boolean;
  officialGuidanceNote: string;
}

export const OPPORTUNITIES_DIRECTORY: OpportunityRecord[] = [
  {
    id: 'opp-nsfas-demo',
    title: 'NSFAS Student Funding Pathway (Reference Guide)',
    provider: 'National Student Financial Aid Scheme (SA)',
    oppType: 'Bursary',
    province: 'National',
    targetGrades: [11, 12],
    careerCategories: ['Technology & Computing', 'Engineering', 'Healthcare', 'Education', 'Finance', 'Law & Public Service', 'Science & Research'],
    qualificationFocus: 'Public University Degrees & Public TVET College Qualifications',
    requirementsSummary: 'Illustrative summary: South African citizens meeting household income criteria with academic admission to a public university or TVET college.',
    closingWindow: 'Typical window: Late-year application cycle (verify exact dates on official NSFAS portal)',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration summary only — always confirm live opening/closing dates directly at nsfas.org.za.',
  },
  {
    id: 'opp-funza-demo',
    title: 'Funza Lushaka Teaching Bursary Pathway (Reference Guide)',
    provider: 'Department of Basic Education',
    oppType: 'Bursary',
    province: 'National',
    targetGrades: [11, 12],
    careerCategories: ['Education', 'Science & Research'],
    qualificationFocus: 'BEd or PGCE in priority subjects (Mathematics, Physical Sciences, Technology, Languages)',
    requirementsSummary: 'Illustrative summary: Strong academic performance in priority teaching subjects and commitment to teach in a public school after graduation.',
    closingWindow: 'Typical window: Annual cycle (verify exact dates on official DBE portal)',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration summary only — confirm current priority subjects and dates on official government channels.',
  },
  {
    id: 'opp-uct-sci-demo',
    title: 'Public Research University — BSc Computer Science & Data Science',
    provider: 'University of Cape Town (Example Public University)',
    oppType: 'University',
    province: 'Western Cape',
    targetGrades: [10, 11, 12],
    careerCategories: ['Technology & Computing', 'Science & Research'],
    qualificationFocus: '3-Year Bachelor of Science (Computer Science / Data Science)',
    requirementsSummary: 'Illustrative guide: Requires NSC Bachelor’s pass with strong Mathematics and Physical Sciences or Information Technology.',
    closingWindow: 'Typical application window: April – July prior to study year',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration guidance — check the official UCT Undergraduate Prospectus for exact annual APS & subject cutoffs.',
  },
  {
    id: 'opp-up-eng-demo',
    title: 'Public University — BEng Civil & Electrical Engineering',
    provider: 'University of Pretoria (Example Public University)',
    oppType: 'University',
    province: 'Gauteng',
    targetGrades: [10, 11, 12],
    careerCategories: ['Engineering', 'Trades & Technical Careers'],
    qualificationFocus: '4-Year ECSA-Accredited Bachelor of Engineering',
    requirementsSummary: 'Illustrative guide: NSC Bachelor’s pass with strong Mathematics, Physical Sciences, and English.',
    closingWindow: 'Typical application window: April – June prior to study year',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration guidance — verify official Faculty of Engineering admission rules directly with UP.',
  },
  {
    id: 'opp-tvet-elec-demo',
    title: 'Public TVET College — NC(V) & N1–N6 Electrical & Solar Engineering',
    provider: 'Public TVET Engineering Campuses (Example)',
    oppType: 'TVET College',
    province: 'National',
    targetGrades: [9, 10, 11, 12],
    careerCategories: ['Trades & Technical Careers', 'Engineering'],
    qualificationFocus: 'National Certificate (Vocational) Level 2–4 & NATED N1–N6',
    requirementsSummary: 'Illustrative guide: Accessible from Grade 9 pass (NC(V) Level 2) or Grade 12 (N4+). Great pathway to Red Seal Trade Tests.',
    closingWindow: 'Typical intakes: January & July trimester/semester registrations',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration guidance — contact your nearest public TVET college campus for exact intake dates.',
  },
  {
    id: 'opp-merseta-app-demo',
    title: 'SETA Artisan Apprenticeship Track (Electrical & Mechanical)',
    provider: 'Demo Manufacturing & Energy Partner (Illustrative)',
    oppType: 'Apprenticeship',
    province: 'KwaZulu-Natal',
    targetGrades: [11, 12],
    careerCategories: ['Trades & Technical Careers', 'Engineering'],
    qualificationFocus: 'QCTO Occupational Trade Qualification + Workplace Practical Hours',
    requirementsSummary: 'Illustrative demo record: Grade 12 or TVET N2/NC(V) Level 4 with Mathematics and Physical/Technical Science.',
    closingWindow: 'Demo Window: Rolling quarterly demonstration intake',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Clearly labelled demonstration opportunity — verify active SETA calls via official SETA or YES Youth channels.',
  },
  {
    id: 'opp-fasset-learnership-demo',
    title: 'Junior Financial & Bookkeeping Learnership (Demo Record)',
    provider: 'Demo Gauteng Accounting Practice',
    oppType: 'Learnership',
    province: 'Gauteng',
    targetGrades: [12],
    careerCategories: ['Finance', 'Business & Entrepreneurship'],
    qualificationFocus: 'NQF Level 4/5 Bookkeeping & Payroll Learnership',
    requirementsSummary: 'Illustrative demo record: Matric with Accounting or Mathematics/Mathematical Literacy and strong work ethic.',
    closingWindow: 'Demo Window: Q3 Demonstration Cycle',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Clearly labelled demonstration record for practicing opportunity tracking.',
  },
  {
    id: 'opp-youth-tech-skills-demo',
    title: 'Youth Digital Skills & Web Coding Programme (Demo Record)',
    provider: 'Demo Youth Digital Hub (Eastern Cape)',
    oppType: 'Skills Programme',
    province: 'Eastern Cape',
    targetGrades: [8, 9, 10, 11, 12],
    careerCategories: ['Technology & Computing', 'Creative Industries', 'Media & Communication'],
    qualificationFocus: 'After-school Web Design, Data Literacy & Digital Portfolio Bootcamp',
    requirementsSummary: 'Illustrative demo record: Open to high school learners curious about software, design, or digital storytelling.',
    closingWindow: 'Demo Window: School Term 2 & Term 3 Cohorts',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Clearly labelled demonstration record — check local community libraries and youth hubs for real local cohorts.',
  },
  {
    id: 'opp-health-nursing-demo',
    title: 'Provincial Nursing College Diploma Pathway (Reference Guide)',
    provider: 'Public Provincial Colleges of Nursing',
    oppType: 'Scholarship',
    province: 'National',
    targetGrades: [11, 12],
    careerCategories: ['Healthcare'],
    qualificationFocus: '3-Year Diploma in Nursing (SANC Accredited)',
    requirementsSummary: 'Illustrative guide: NSC with Life Sciences, English, and Mathematics or Mathematical Literacy.',
    closingWindow: 'Typical window: Mid-year provincial Department of Health intake',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Demonstration guidance — confirm live intakes with your provincial Department of Health.',
  },
  {
    id: 'opp-agri-internship-demo',
    title: 'Climate-Smart Agribusiness Youth Internship (Demo Record)',
    provider: 'Demo Limpopo Agri-Coop',
    oppType: 'Internship',
    province: 'Limpopo',
    targetGrades: [11, 12],
    careerCategories: ['Agriculture & Environment', 'Business & Entrepreneurship'],
    qualificationFocus: 'Holiday & post-matric agribusiness, irrigation & crop monitoring placement',
    requirementsSummary: 'Illustrative demo record: Interest in Agricultural Sciences, Life Sciences, or community food systems.',
    closingWindow: 'Demo Window: Spring Cohort',
    isDemonstrationRecord: true,
    officialGuidanceNote: 'Clearly labelled demonstration record for testing application status tracking.',
  },
];

export interface DiscoveryInput {
  interests: string[];
  strengths: string[];
  favouriteSubjects: string[];
  problemSolvingPref: number; // 1-5
  creativePracticalPref: number; // 1-5
  peopleSystemsPref: number; // 1-5
  workEnvironment: string;
  ambitions: string;
}

export interface CareerMatchExplanation {
  career: CareerProfile;
  tier: 'Strong Match' | 'Worth Exploring' | 'Unexpected Possibility';
  score: number;
  reasons: string[];
  contributingInterests: string[];
  usefulSkills: string[];
  relevantSubjects: string[];
  nextSteps: string[];
}

export function evaluateDiscoveryMatches(input: DiscoveryInput): {
  strongMatches: CareerMatchExplanation[];
  worthExploring: CareerMatchExplanation[];
  unexpectedPossibilities: CareerMatchExplanation[];
} {
  const scored = CAREERS_LIBRARY.map((career) => {
    let score = 0;
    const reasons: string[] = [];
    const matchingInterests = career.interestTags.filter((t) => input.interests.includes(t));
    const matchingStrengths = career.strengthTags.filter((s) => input.strengths.includes(s));
    const matchingSubjects = career.recommendedSubjects.filter((sub) =>
      input.favouriteSubjects.some((fav) => sub.toLowerCase().includes(fav.toLowerCase().split(' ')[0]))
    );

    score += matchingInterests.length * 18;
    score += matchingStrengths.length * 14;
    score += matchingSubjects.length * 15;

    const psDiff = Math.abs(career.problemSolvingWeight - input.problemSolvingPref);
    const cpDiff = Math.abs(career.creativePracticalWeight - input.creativePracticalPref);
    const ppDiff = Math.abs(career.peopleSystemsWeight - input.peopleSystemsPref);
    score += Math.max(0, 15 - (psDiff + cpDiff + ppDiff) * 2);

    if (input.workEnvironment && career.workEnvType === input.workEnvironment) {
      score += 12;
      reasons.push(`Fits your preferred working environment.`);
    }
    if (matchingInterests.length > 0) {
      reasons.push(`Connects with your interest in ${matchingInterests.join(', ')}.`);
    }
    if (matchingStrengths.length > 0) {
      reasons.push(`Uses your strengths in ${matchingStrengths.join(', ')}.`);
    }
    if (matchingSubjects.length > 0) {
      reasons.push(`Builds on subjects you enjoy such as ${matchingSubjects.slice(0, 2).join(' and ')}.`);
    }
    if (reasons.length === 0) {
      reasons.push(`Broadens your horizon across ${career.category} using transferable skills.`);
    }

    return {
      career,
      score,
      reasons,
      contributingInterests: matchingInterests.length > 0 ? matchingInterests : career.interestTags.slice(0, 2),
      usefulSkills: career.usefulSkills.slice(0, 4),
      relevantSubjects: career.recommendedSubjects,
      nextSteps: [
        `Open the full ${career.title} profile to check daily realities and study routes.`,
        `Try a related activity in Career Mission Lab or add it to your Future Roadmap.`,
      ],
    };
  }).sort((a, b) => b.score - a.score);

  const strongMatches: CareerMatchExplanation[] = scored.slice(0, 3).map((item) => ({
    ...item,
    tier: 'Strong Match',
  }));
  const worthExploring: CareerMatchExplanation[] = scored.slice(3, 6).map((item) => ({
    ...item,
    tier: 'Worth Exploring',
  }));
  // Unexpected possibilities: pick interesting diverse categories from middle/lower-middle
  const unexpectedPool = scored.slice(6).filter((s) => s.career.category !== strongMatches[0]?.career.category);
  const unexpectedPossibilities: CareerMatchExplanation[] = (unexpectedPool.length >= 2 ? unexpectedPool : scored.slice(6))
    .slice(0, 2)
    .map((item) => ({
      ...item,
      tier: 'Unexpected Possibility',
      reasons: [
        `An unexpected cross-over option in ${item.career.category} where your curiosity and transferable strengths still apply.`,
        ...item.reasons.slice(0, 1),
      ],
    }));

  return { strongMatches, worthExploring, unexpectedPossibilities };
}

// Clearly labelled Demonstration Accounts (strictly separate from real Firebase accounts)
export interface DemoDataset {
  profile: {
    uid: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'learner' | 'educator';
    grade: number | null;
    schoolName: string;
    schoolCode: string;
    province: string;
    ageGroup: string;
    subjects: string[];
    academicGoals: string;
    interests: string[];
    favouriteActivities: string[];
    strengths: string[];
    workEnvironment: string;
    careerInterests: string[];
    ambitions: string;
    shareAcademicSummaryWithSchool: boolean;
    onboardingCompleted: boolean;
  };
  results: Array<{
    id: string;
    grade: number;
    year: number;
    term: number;
    subject: string;
    markObtained: number;
    maxMark: number;
    percentage: number;
    source: 'manual' | 'report_extract';
    notes?: string;
  }>;
  improvementPlans: Array<{
    id: string;
    subject: string;
    reason: string;
    objective: string;
    weeklySessions: number;
    revisionActivities: string[];
    resources: string[];
    targetDate: string;
    tasks: Array<{ id: string; title: string; completed: boolean }>;
  }>;
  missionAttempts: Array<{
    id: string;
    missionId: string;
    missionTitle: string;
    category: string;
    skillsExplored: string[];
    enjoyed: string;
    learned: string;
    difficult: string;
    exploreFurther: string;
    artifactSummary: string;
  }>;
  roadmaps: Array<{
    id: string;
    careerGoal: string;
    careerId: string;
    grade: number;
    academicGoals: string;
    subjectPlanning: string[];
    skillsToDevelop: string[];
    qualificationsToExplore: string[];
    institutionsToResearch: string[];
    fundingNotes: string;
    planBPathways: string[];
    tasks: Array<{ id: string; title: string; targetDate: string; phase: string; completed: boolean }>;
  }>;
  savedOpportunities: Array<{
    id: string;
    opportunityId: string;
    title: string;
    oppType: string;
    status: 'saved' | 'researching' | 'applying' | 'submitted';
    notes: string;
  }>;
  savedCareers: Array<{
    id: string;
    careerId: string;
    title: string;
    category: string;
  }>;
  portfolioProjects: Array<{
    id: string;
    title: string;
    description: string;
    skillsDemonstrated: string[];
    projectDate: string;
    attachmentName: string;
    evidenceType: 'project' | 'mission' | 'certificate' | 'volunteer';
    verifiedByTeacher: boolean;
  }>;
}

export const DEMO_LEARNER_GRADE_11: DemoDataset = {
  profile: {
    uid: 'demo-thabo-g11',
    email: 'demo.thabo@example.za',
    firstName: 'Thabo',
    lastName: 'Mokoena (Demo)',
    role: 'learner',
    grade: 11,
    schoolName: 'Batho Pele Secondary School (Demo)',
    schoolCode: 'BPS-GP-01',
    province: 'Gauteng',
    ageGroup: '16–17',
    subjects: [
      'English Home Language',
      'IsiZulu',
      'Mathematics',
      'Physical Sciences',
      'Information Technology',
      'Accounting',
      'Life Orientation',
    ],
    academicGoals: 'Strengthen Mathematics above 65% and build a coding portfolio before Grade 12.',
    interests: ['Coding & Software', 'Numbers & Patterns', 'Building Things'],
    favouriteActivities: ['Solving logic puzzles', 'Building small websites', 'Helping classmates with IT'],
    strengths: ['Analytical Thinking', 'Persistence', 'Attention to Detail'],
    workEnvironment: 'office-tech',
    careerInterests: ['Software Developer', 'Data Scientist', 'Electrical & Renewable Energy Artisan'],
    ambitions: 'Build affordable EdTech and community solar monitoring tools in South Africa.',
    shareAcademicSummaryWithSchool: true,
    onboardingCompleted: true,
  },
  results: [
    { id: 'r1', grade: 11, year: 2026, term: 1, subject: 'Mathematics', markObtained: 44, maxMark: 100, percentage: 44, source: 'manual', notes: 'Term 1 algebra test' },
    { id: 'r2', grade: 11, year: 2026, term: 2, subject: 'Mathematics', markObtained: 51, maxMark: 100, percentage: 51, source: 'manual', notes: 'Improved functions section' },
    { id: 'r3', grade: 11, year: 2026, term: 3, subject: 'Mathematics', markObtained: 58, maxMark: 100, percentage: 58, source: 'manual', notes: 'Consistent weekly practice' },
    { id: 'r4', grade: 11, year: 2026, term: 1, subject: 'Physical Sciences', markObtained: 55, maxMark: 100, percentage: 55, source: 'manual' },
    { id: 'r5', grade: 11, year: 2026, term: 2, subject: 'Physical Sciences', markObtained: 52, maxMark: 100, percentage: 52, source: 'manual' },
    { id: 'r6', grade: 11, year: 2026, term: 3, subject: 'Physical Sciences', markObtained: 49, maxMark: 100, percentage: 49, source: 'manual', notes: 'Needs focus on electricity circuits' },
    { id: 'r7', grade: 11, year: 2026, term: 1, subject: 'Information Technology', markObtained: 74, maxMark: 100, percentage: 74, source: 'manual' },
    { id: 'r8', grade: 11, year: 2026, term: 2, subject: 'Information Technology', markObtained: 78, maxMark: 100, percentage: 78, source: 'manual' },
    { id: 'r9', grade: 11, year: 2026, term: 3, subject: 'Information Technology', markObtained: 82, maxMark: 100, percentage: 82, source: 'manual' },
    { id: 'r10', grade: 11, year: 2026, term: 1, subject: 'English Home Language', markObtained: 68, maxMark: 100, percentage: 68, source: 'manual' },
    { id: 'r11', grade: 11, year: 2026, term: 2, subject: 'English Home Language', markObtained: 70, maxMark: 100, percentage: 70, source: 'manual' },
    { id: 'r12', grade: 11, year: 2026, term: 3, subject: 'English Home Language', markObtained: 72, maxMark: 100, percentage: 72, source: 'manual' },
  ],
  improvementPlans: [
    {
      id: 'plan-phys',
      subject: 'Physical Sciences',
      reason: 'Recent decline from 55% in Term 1 to 49% in Term 3 (electricity & stoichiometry focus).',
      objective: 'Build confidence with circuit diagrams and conservation of mass calculations.',
      weeklySessions: 3,
      revisionActivities: ['Complete 5 Ohm’s Law problems twice weekly', 'Review past paper memo steps', 'Summarise key formulas on index cards'],
      resources: ['Department of Basic Education Mind the Gap Guide', 'Siyavula Grade 11 Physical Sciences'],
      targetDate: '2026-11-15',
      tasks: [
        { id: 't1', title: 'Complete Physical Sciences diagnostic quiz', completed: true },
        { id: 't2', title: 'Work through 10 series & parallel circuit questions', completed: false },
        { id: 't3', title: 'Ask teacher for afternoon study feedback', completed: false },
      ],
    },
  ],
  missionAttempts: [
    {
      id: 'm1',
      missionId: 'mission-software-dev',
      missionTitle: 'Build a Youth Community Noticeboard Card',
      category: 'Technology & Computing',
      skillsExplored: ['HTML & CSS Structure', 'Visual Debugging', 'Digital Product Thinking'],
      enjoyed: 'Yes, really enjoyed it',
      learned: 'Learned how semantic HTML tags and CSS spacing make information easy to scan on mobile.',
      difficult: 'Picking high-contrast text colours over a tinted card.',
      exploreFurther: 'Yes',
      artifactSummary: 'Built a responsive coding club noticeboard component with crimson accent header.',
    },
  ],
  roadmaps: [
    {
      id: 'road-1',
      careerGoal: 'Become a Software Developer',
      careerId: 'software-developer',
      grade: 11,
      academicGoals: 'Keep IT above 75%, lift Mathematics into the 60s, and strengthen Physical Sciences.',
      subjectPlanning: ['Mathematics', 'Information Technology', 'Physical Sciences', 'English Home Language'],
      skillsToDevelop: ['HTML/CSS & JavaScript basics', 'Problem decomposition', 'Public speaking for team demos'],
      qualificationsToExplore: ['BSc Computer Science', 'National Diploma in Software Development (TUT/CPUT)', 'TVET NC(V) IT & Computer Science'],
      institutionsToResearch: ['University of Pretoria', 'Tshwane University of Technology', 'University of Johannesburg'],
      fundingNotes: 'Research NSFAS eligibility and corporate ICT bursary windows early in Grade 12 Term 1.',
      planBPathways: [
        'BEngTech or National Diploma at a University of Technology (if BSc admission points are tight)',
        'Extended Curriculum Programme (ECP) in Science/IT for structured first-year academic support',
        'Accredited NQF Level 5 Software Learnership paired with an open-source portfolio',
      ],
      tasks: [
        { id: 'rt1', title: 'Complete 2 Career Mission Lab challenges', targetDate: '2026-09-30', phase: 'Explore & Experience', completed: true },
        { id: 'rt2', title: 'Take Mathematics & Physical Sciences diagnostic quizzes', targetDate: '2026-10-15', phase: 'Academic Foundation', completed: false },
        { id: 'rt3', title: 'Shortlist 3 universities & 1 TVET/Diploma backup option', targetDate: '2026-11-01', phase: 'Next-Year Planning', completed: false },
      ],
    },
  ],
  savedOpportunities: [
    {
      id: 'so1',
      opportunityId: 'opp-nsfas-demo',
      title: 'NSFAS Student Funding Pathway (Reference Guide)',
      oppType: 'Bursary',
      status: 'researching',
      notes: 'Check household documentation checklist before Grade 12.',
    },
  ],
  savedCareers: [
    { id: 'sc1', careerId: 'software-developer', title: 'Software Developer', category: 'Technology & Computing' },
    { id: 'sc2', careerId: 'data-scientist', title: 'Data Scientist', category: 'Technology & Computing' },
  ],
  portfolioProjects: [
    {
      id: 'pp1',
      title: 'School Coding Club Event Poster & Webpage',
      description: 'Designed and coded a mobile-friendly noticeboard card for Friday afternoon peer coding sessions.',
      skillsDemonstrated: ['HTML & CSS Structure', 'Visual Debugging'],
      projectDate: '2026-08-18',
      attachmentName: 'coding-club-card.html',
      evidenceType: 'project',
      verifiedByTeacher: false,
    },
    {
      id: 'pp2',
      title: 'Community Homework Helper Volunteer',
      description: 'Assisted Grade 8 learners with basic numeracy and computer literacy twice a month at the local library.',
      skillsDemonstrated: ['Peer Mentoring', 'Communication'],
      projectDate: '2026-09-05',
      attachmentName: 'library-volunteer-log.pdf',
      evidenceType: 'volunteer',
      verifiedByTeacher: true,
    },
  ],
};

export const DEMO_LEARNER_GRADE_9: DemoDataset = {
  ...DEMO_LEARNER_GRADE_11,
  profile: {
    ...DEMO_LEARNER_GRADE_11.profile,
    uid: 'demo-lerato-g9',
    email: 'demo.lerato@example.za',
    firstName: 'Lerato',
    lastName: 'Ndlovu (Demo)',
    grade: 9,
    ageGroup: '14–15',
    subjects: ['English First Additional Language', 'IsiZulu', 'Mathematics', 'Natural Sciences', 'Social Sciences', 'Economic and Management Sciences', 'Technology', 'Life Orientation'],
    academicGoals: 'Choose the right Grade 10 FET subjects for Healthcare or Science.',
    interests: ['Health & Biology', 'Helping People', 'Science & Nature'],
    strengths: ['Empathy', 'Curiosity', 'Calm Under Pressure'],
    workEnvironment: 'people-service',
    careerInterests: ['Registered Nurse & Healthcare Practitioner', 'Biomedical & Environmental Researcher'],
    ambitions: 'Serve rural and township clinics with accessible healthcare.',
  },
  results: [
    { id: 'g9-1', grade: 9, year: 2026, term: 1, subject: 'Natural Sciences', markObtained: 68, maxMark: 100, percentage: 68, source: 'manual' },
    { id: 'g9-2', grade: 9, year: 2026, term: 2, subject: 'Natural Sciences', markObtained: 73, maxMark: 100, percentage: 73, source: 'manual' },
    { id: 'g9-3', grade: 9, year: 2026, term: 1, subject: 'Mathematics', markObtained: 54, maxMark: 100, percentage: 54, source: 'manual' },
    { id: 'g9-4', grade: 9, year: 2026, term: 2, subject: 'Mathematics', markObtained: 59, maxMark: 100, percentage: 59, source: 'manual' },
  ],
  roadmaps: [
    {
      id: 'road-g9',
      careerGoal: 'Healthcare & Nursing Pathway',
      careerId: 'registered-nurse',
      grade: 9,
      academicGoals: 'Prepare confidently for Grade 10 FET subject selection.',
      subjectPlanning: ['Life Sciences (Grade 10 Choice)', 'Mathematics or Mathematical Literacy', 'Physical Sciences (Recommended)', 'English FAL'],
      skillsToDevelop: ['Active listening', 'Scientific observation', 'Time management'],
      qualificationsToExplore: ['Bachelor of Nursing', 'Diploma in Nursing (Public Nursing College)'],
      institutionsToResearch: ['University of KwaZulu-Natal', 'Provincial Nursing Colleges'],
      fundingNotes: 'Explore provincial health bursaries and NSFAS.',
      planBPathways: [
        'Higher Certificate in Auxiliary Nursing leading to Diploma in Nursing',
        'Community Health Worker / Emergency Care Technician training',
      ],
      tasks: [
        { id: 'g9t1', title: 'Confirm Grade 10 FET subject package (Life Sciences + Maths)', targetDate: '2026-10-20', phase: 'Grade 10 Subject Planning', completed: false },
        { id: 'g9t2', title: 'Compare Registered Nurse vs Biomedical Scientist profiles', targetDate: '2026-11-05', phase: 'Career Exploration', completed: true },
      ],
    },
  ],
};

export const DEMO_SCHOOL_SUMMARIES = [
  {
    uid: 'demo-thabo-g11',
    firstName: 'Thabo (Demo)',
    grade: 11,
    schoolName: 'Batho Pele Secondary School (Demo)',
    schoolCode: 'BPS-GP-01',
    consentGiven: true,
    supportRequested: true,
    supportTopic: 'Physical Sciences electricity circuits & stoichiometry revision',
    averageBand: '60–69% (Improving)',
    subjectsNeedingAttention: ['Physical Sciences'],
    completedMissionsCount: 2,
    careerInterests: ['Software Developer', 'Data Scientist'],
    roadmapGoal: 'Become a Software Developer',
  },
  {
    uid: 'demo-lerato-g9',
    firstName: 'Lerato (Demo)',
    grade: 9,
    schoolName: 'Batho Pele Secondary School (Demo)',
    schoolCode: 'BPS-GP-01',
    consentGiven: true,
    supportRequested: true,
    supportTopic: 'Grade 10 FET subject choice guidance for Healthcare',
    averageBand: '60–69%',
    subjectsNeedingAttention: ['Mathematics'],
    completedMissionsCount: 1,
    careerInterests: ['Registered Nurse & Healthcare Practitioner'],
    roadmapGoal: 'Healthcare & Nursing Pathway',
  },
  {
    uid: 'demo-sipho-g12',
    firstName: 'Sipho (Demo)',
    grade: 12,
    schoolName: 'Batho Pele Secondary School (Demo)',
    schoolCode: 'BPS-GP-01',
    consentGiven: true,
    supportRequested: false,
    supportTopic: '',
    averageBand: '70–79%',
    subjectsNeedingAttention: [],
    completedMissionsCount: 3,
    careerInterests: ['Civil Engineer', 'Electrical & Renewable Energy Artisan'],
    roadmapGoal: 'Civil & Renewable Infrastructure',
  },
  {
    uid: 'demo-anele-g10',
    firstName: 'Anele (Demo)',
    grade: 10,
    schoolName: 'Batho Pele Secondary School (Demo)',
    schoolCode: 'BPS-GP-01',
    consentGiven: true,
    supportRequested: false,
    supportTopic: '',
    averageBand: '50–59%',
    subjectsNeedingAttention: ['Accounting'],
    completedMissionsCount: 1,
    careerInterests: ['Entrepreneur & Small Business Founder', 'Graphic & Brand Designer'],
    roadmapGoal: 'Creative Youth Entrepreneurship',
  },
];

export const DEMO_SCHOOL_RESOURCES = [
  {
    id: 'sr-demo-1',
    educatorUid: 'demo-educator',
    educatorName: 'Ms. N. Dlamini (Life Orientation)',
    schoolCode: 'BPS-GP-01',
    title: 'Grade 9 FET Subject Choice Evening Guide (Demo)',
    category: 'Subject Planning',
    targetGrades: ['Grade 9'],
    description: 'Checklist explaining how Mathematics vs Mathematical Literacy, Physical Sciences, and Life Sciences relate to university, University of Technology, and TVET pathways.',
  },
  {
    id: 'sr-demo-2',
    educatorUid: 'demo-educator',
    educatorName: 'Ms. N. Dlamini (Life Orientation)',
    schoolCode: 'BPS-GP-01',
    title: 'After-School Maths & Science Peer Clinic Schedule (Demo)',
    category: 'Academic Support',
    targetGrades: ['Grade 10', 'Grade 11', 'Grade 12'],
    description: 'Tuesdays & Thursdays 14:30–15:30 in Room 14. Bring past paper questions or your InfiPaths diagnostic quiz summary.',
  },
];
