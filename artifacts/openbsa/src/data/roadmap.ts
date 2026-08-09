export type RoadmapTopic = {
  id: string;
  title: string;
};

export type RoadmapSubject = {
  id: string;
  title: string;
  description: string;
  topics: RoadmapTopic[];
};

export type RoadmapTrack = {
  id: string;
  title: string;
  description: string;
  subjects: RoadmapSubject[];
};

const topic = (subjectId: string, title: string): RoadmapTopic => ({
  id: `${subjectId}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
  title,
});

const subject = (
  id: string,
  title: string,
  description: string,
  topics: string[],
): RoadmapSubject => ({
  id,
  title,
  description,
  topics: topics.map((title) => topic(id, title)),
});

export const roadmapTracks: RoadmapTrack[] = [
  {
    id: 'accounting-foundations',
    title: 'Accounting Foundations',
    description: 'Build the fundamental accounting knowledge needed before progressing into more advanced topics.',
    subjects: [
      subject('fundamentals-of-accounting', 'Fundamentals of Accounting', 'Learn the language and rhythm of the accounting cycle from first principles.', [
        'Accounting and the role of accounting',
        'Accounting equation',
        'Assets, liabilities, and equity',
        'Debits and credits',
        'Chart of accounts',
        'Journal entries',
        'Ledger accounts',
        'Trial balance',
        'Adjusting entries',
        'Basic financial statements',
        'Accounting cycle',
      ]),
      subject('financial-accounting', 'Financial Accounting', 'Understand how everyday transactions become useful financial information.', [
        'Cash and cash equivalents',
        'Receivables',
        'Inventory',
        'Property, plant and equipment',
        'Current liabilities',
        "Owner's equity",
        'Revenue and expenses',
        'Basic financial statement analysis',
      ]),
      subject('business-mathematics', 'Business Mathematics', 'Build the practical quantitative fluency used in accounting and business decisions.', [
        'Percentages and ratios',
        'Markup, markdown, and discounts',
        'Simple and compound interest',
        'Present and future value',
        'Business problem solving',
      ]),
      subject('economics', 'Economics', 'Connect accounting information with the markets and choices that shape a business.', [
        'Economic principles',
        'Supply and demand',
        'Market structures',
        'Inflation and interest rates',
        'Business cycles',
      ]),
      subject('business-commercial-law', 'Business/Commercial Law', 'Create a working map of the rules businesses operate within.', [
        'Sources of business law',
        'Contracts and obligations',
        'Agency and partnerships',
        'Corporations and business organizations',
        'Negotiable instruments',
      ]),
    ],
  },
  {
    id: 'core-accounting',
    title: 'Core Accounting',
    description: 'Develop the core accounting knowledge expected from a BSA-level learner.',
    subjects: [
      subject('intermediate-accounting', 'Intermediate Accounting', 'Move from accounting mechanics to the judgement behind credible reporting.', [
        'Financial reporting framework',
        'Cash',
        'Receivables',
        'Inventory',
        'Property, plant and equipment',
        'Intangible assets',
        'Liabilities',
        'Equity',
        'Revenue recognition',
        'Financial instruments',
        'Financial statement presentation',
      ]),
      subject('cost-accounting', 'Cost Accounting', 'See how costs move through a business and inform operating decisions.', [
        'Cost concepts',
        'Job order costing',
        'Process costing',
        'Activity-based costing',
        'Cost-volume-profit analysis',
        'Budgeting',
        'Standard costing',
      ]),
      subject('management-accounting', 'Management Accounting', 'Turn internal numbers into clear choices for managers and teams.', [
        'Management decision-making',
        'Relevant costs',
        'Budgeting',
        'Variance analysis',
        'Performance measurement',
      ]),
      subject('taxation', 'Taxation', 'Build a clear, grounded view of rules, responsibilities, and compliance.', [
        'Basic taxation concepts',
        'Philippine taxation framework',
        'Income taxation fundamentals',
        'Business taxation fundamentals',
        'Tax compliance concepts',
      ]),
      subject('accounting-information-systems', 'Accounting Information Systems', 'Understand the systems, controls, and data behind the ledger.', [
        'Accounting information systems fundamentals',
        'Transaction cycles',
        'Internal controls',
        'Databases',
        'Accounting technology',
        'Systems documentation',
      ]),
    ],
  },
  {
    id: 'advanced-accounting',
    title: 'Advanced Accounting',
    description: 'Develop higher-level accounting, auditing, taxation, and financial management knowledge.',
    subjects: [
      subject('advanced-financial-accounting', 'Advanced Financial Accounting', 'Bring complex entities and transactions into focus.', [
        'Business combinations',
        'Consolidated financial statements',
        'Partnerships',
        'Foreign currency transactions',
        'Advanced financial reporting',
        'Complex financial instruments',
      ]),
      subject('auditing-and-assurance', 'Auditing and Assurance', 'Follow evidence from risk and planning to a conclusion you can stand behind.', [
        'Audit concepts',
        'Audit planning',
        'Risk assessment',
        'Internal controls',
        'Audit evidence',
        'Substantive procedures',
        'Audit documentation',
        'Audit reports',
      ]),
      subject('government-accounting', 'Government Accounting', 'Understand public-sector reporting, budgets, and accounting processes.', [
        'Government accounting concepts',
        'Government financial reporting',
        'Budget concepts',
        'Government accounting processes',
      ]),
      subject('advanced-taxation', 'Advanced Taxation', 'Explore higher-level tax decisions while keeping compliance in view.', [
        'Advanced income taxation',
        'Corporate taxation',
        'Tax planning concepts',
        'Tax compliance',
        'Philippine tax updates',
      ]),
      subject('financial-management', 'Financial Management', 'Balance risk, return, and the value of a financial decision.', [
        'Financial analysis',
        'Time value of money',
        'Capital budgeting',
        'Working capital management',
        'Financing decisions',
        'Risk and return',
      ]),
      subject('accounting-research', 'Accounting Research', 'Learn to frame, investigate, and communicate an accounting question.', [
        'Research fundamentals',
        'Accounting research methods',
        'Literature review',
        'Research design',
        'Data analysis',
        'Academic writing',
      ]),
    ],
  },
  {
    id: 'professional-preparation',
    title: 'Professional Preparation',
    description: 'Prepare for professional accounting practice and CPA-oriented study without replacing a review program.',
    subjects: [
      subject('advanced-auditing', 'Advanced Auditing', 'Extend audit thinking into specialized engagements and professional judgement.', [
        'Advanced audit procedures',
        'Audit risk',
        'Specialized audits',
        'Assurance engagements',
        'Professional judgment',
      ]),
      subject('advanced-accounting-topics', 'Advanced Accounting Topics', 'Work through complex accounting problems and integrated reporting cases.', [
        'Complex accounting problems',
        'Advanced financial reporting',
        'Integrated accounting cases',
      ]),
      subject('professional-ethics', 'Professional Ethics', 'Practice the values and responsibilities that make accounting work trustworthy.', [
        'Professional values',
        'Ethical decision-making',
        'Independence',
        'Professional responsibilities',
        'Philippine accountancy profession',
      ]),
      subject('cpa-board-exam-preparation', 'CPA/Board Exam Preparation', 'A future-ready structure for CPA review planning, not a complete CPA review course.', [
        'Review scope mapping',
        'Study plan structure',
        'Subject-area prioritization',
        'Practice rhythm',
      ]),
      subject('professional-practice', 'Professional Practice', 'Build the communication and documentation habits used in accounting workplaces.', [
        'Client communication',
        'Professional documentation',
        'Accounting workpapers',
        'Professional conduct',
        'Workplace readiness',
      ]),
    ],
  },
  {
    id: 'career-practical-skills',
    title: 'Career & Practical Skills',
    description: 'A separate practical track that bridges accounting knowledge with workplace and career skills.',
    subjects: [
      subject('excel-for-accounting', 'Excel for Accounting', 'Turn spreadsheet fundamentals into reliable accounting workflows.', [
        'Spreadsheet fundamentals',
        'Accounting formulas',
        'Data organization',
        'Financial reports',
        'Pivot tables',
        'Basic automation',
      ]),
      subject('bookkeeping', 'Bookkeeping', 'Practice the repeatable workflow that keeps a small business ledger dependable.', [
        'Bookkeeping workflow',
        'Source documents',
        'Recording transactions',
        'Bank reconciliation',
        'Accounts receivable',
        'Accounts payable',
        'Month-end procedures',
        'Financial reporting',
      ]),
      subject('quickbooks-online', 'QuickBooks Online', 'Map familiar accounting tasks to a widely used cloud bookkeeping system.', [
        'Company setup',
        'Chart of accounts',
        'Customers',
        'Vendors',
        'Invoices',
        'Bills',
        'Bank feeds',
        'Bank reconciliation',
        'Reports',
        'Month-end workflow',
      ]),
      subject('xero', 'Xero', 'Build confidence moving core bookkeeping workflows into Xero.', [
        'Organization setup',
        'Chart of accounts',
        'Contacts',
        'Invoices',
        'Bills',
        'Bank reconciliation',
        'Reports',
        'Month-end workflow',
      ]),
      subject('payroll-fundamentals', 'Payroll Fundamentals', 'Understand the records and checks that support a clean payroll process.', [
        'Payroll concepts',
        'Employee records',
        'Payroll calculations',
        'Payroll journal entries',
        'Payroll reconciliation',
      ]),
      subject('financial-reporting', 'Financial Reporting', 'Present financial information in a way that supports real decisions.', [
        'Income statement',
        'Balance sheet',
        'Cash flow statement',
        'Financial statement analysis',
        'Management reports',
      ]),
      subject('month-end-close', 'Month-End Close', 'Create a calm, repeatable close process from reconciliation to review.', [
        'Reconciliation',
        'Adjusting entries',
        'Accruals',
        'Prepayments',
        'Review procedures',
        'Closing checklist',
      ]),
      subject('client-communication', 'Client Communication', 'Explain accounting work clearly and keep clients moving with you.', [
        'Professional email',
        'Client onboarding',
        'Asking for missing documents',
        'Explaining accounting information',
        'Client updates',
      ]),
      subject('virtual-bookkeeping', 'Virtual Bookkeeping', 'Set up dependable remote workflows for files, communication, and quality.', [
        'Remote bookkeeping workflow',
        'File organization',
        'Client portals',
        'Communication workflow',
        'Time management',
        'Quality control',
      ]),
      subject('ai-for-accounting', 'AI for Accounting', 'Use emerging tools thoughtfully while protecting judgement, privacy, and trust.', [
        'AI fundamentals',
        'AI-assisted bookkeeping',
        'Prompting for accounting tasks',
        'Research assistance',
        'Data analysis assistance',
        'AI limitations',
        'Privacy and confidentiality',
        'Human review and verification',
      ]),
    ],
  },
];