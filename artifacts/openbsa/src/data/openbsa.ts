export type Subject = {
  id: string;
  name: string;
  code: string;
  stage: string;
  tone: string;
  description: string;
  progress: number;
};

export const subjects: Subject[] = [
  { id: 'accounting-foundations', name: 'Accounting Foundations', code: 'ACC 101', stage: 'Year 1 · Core', tone: 'sage', description: 'Build the language of business from first principles.', progress: 72 },
  { id: 'financial-accounting-reporting', name: 'Financial Accounting & Reporting', code: 'ACC 102', stage: 'Year 1 · Core', tone: 'amber', description: 'Read the story a set of financial statements tells.', progress: 48 },
  { id: 'intermediate-accounting-i', name: 'Intermediate Accounting I', code: 'ACC 201', stage: 'Year 2 · Core', tone: 'blue', description: 'Move from the mechanics to the judgement behind reporting.', progress: 31 },
  { id: 'intermediate-accounting-ii', name: 'Intermediate Accounting II', code: 'ACC 202', stage: 'Year 2 · Core', tone: 'rose', description: 'Work through the edges where standards meet complexity.', progress: 18 },
  { id: 'intermediate-accounting-iii', name: 'Intermediate Accounting III', code: 'ACC 203', stage: 'Year 2 · Core', tone: 'violet', description: 'Practice the deeper decisions behind a credible report.', progress: 0 },
  { id: 'cost-accounting', name: 'Cost Accounting', code: 'ACC 204', stage: 'Year 2 · Core', tone: 'teal', description: 'See how costs move through a business and its decisions.', progress: 0 },
  { id: 'management-accounting', name: 'Management Accounting', code: 'ACC 205', stage: 'Year 2 · Core', tone: 'orange', description: 'Turn internal numbers into clear operating choices.', progress: 0 },
  { id: 'accounting-information-systems', name: 'Accounting Information Systems', code: 'ACC 206', stage: 'Year 2 · Core', tone: 'indigo', description: 'Understand the systems, controls, and data behind the ledger.', progress: 0 },
  { id: 'auditing', name: 'Auditing', code: 'ACC 301', stage: 'Year 3 · Core', tone: 'cyan', description: 'Follow evidence to a conclusion you can stand behind.', progress: 0 },
  { id: 'taxation', name: 'Taxation', code: 'ACC 302', stage: 'Year 3 · Core', tone: 'yellow', description: 'Keep a clear head as rules, rates, and responsibilities change.', progress: 0 },
  { id: 'advanced-financial-accounting', name: 'Advanced Financial Accounting', code: 'ACC 303', stage: 'Year 3 · Core', tone: 'emerald', description: 'Bring complex entities and transactions into focus.', progress: 0 },
  { id: 'financial-management', name: 'Financial Management', code: 'FIN 301', stage: 'Year 3 · Core', tone: 'sky', description: 'Balance risk, return, and the value of a decision.', progress: 0 },
  { id: 'regulatory-framework-business-transactions', name: 'Regulatory Framework for Business Transactions', code: 'LAW 301', stage: 'Year 3 · Core', tone: 'slate', description: 'Create a working map of the rules businesses operate within.', progress: 0 },
  { id: 'cpa-review', name: 'CPA Review', code: 'CPA 401', stage: 'Year 4 · Review', tone: 'gold', description: 'A focused home base for the final stretch.', progress: 0 },
];

export const recentActivity = [
  { title: 'Adjusted trial balance', subject: 'Accounting Foundations', meta: 'Completed topic', when: 'Today · 9:42 AM', icon: 'check' },
  { title: 'Cash flow classification', subject: 'Financial Accounting & Reporting', meta: 'Notes updated', when: 'Yesterday · 7:18 PM', icon: 'note' },
  { title: 'Revenue recognition', subject: 'Intermediate Accounting I', meta: 'Started topic', when: 'Mon · 6:04 PM', icon: 'play' },
];

export const updates = [
  { date: 'JAN 18', title: 'OpenBSA 0.1 is here', copy: 'A quiet first release: your home for building a steady accounting study rhythm.' },
  { date: 'JAN 22', title: 'Roadmap canvas next', copy: 'Version 0.2 will make your degree path visible, one milestone at a time.' },
];

export const slugFor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');