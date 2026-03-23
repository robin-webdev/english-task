import type { Phase, RoleKey, RoleMeta, SubRole } from '../types/rollout'

export const roles: Record<RoleKey, RoleMeta> = {
  teachers: {
    label: 'Teachers',
    description: 'Teaching delivery, grading workflow, and classroom execution.',
    accent: '#6f55a4',
  },
  students: {
    label: 'Students',
    description: 'Daily learning, collaboration, submissions, and communication.',
    accent: '#e28a3f',
  },
  management: {
    label: 'Management',
    description: 'Monitoring, planning, reporting, and governance decisions.',
    accent: '#37578f',
  },
  administration: {
    label: 'Administration',
    description: 'Registration, contracts, payments, and institutional records.',
    accent: '#b14d4b',
  },
}

export const phases: Phase[] = [
  {
    key: 'phase1',
    title: 'Phase 1',
    subtitle: 'Foundation and Core Feature Deployment',
    objective: 'Stabilize the basic LMS experience so each user group can complete essential daily work in one place.',
    justification:
      'This phase prioritizes operational continuity. It establishes scheduling, attendance, registration, payment, and progress reporting before more advanced automation is introduced.',
    readinessNote: 'AI assesses user readiness before unlocking Phase 2.',
    metrics: ['Attendance capture', 'Submission flow', 'Registration completion', 'Initial reporting accuracy'],
    roles: [
      {
        key: 'teachers',
        label: 'Teachers',
        summary: 'Core teaching controls and classroom administration.',
        color: '#6f55a4',
        items: ['Lecture Scheduler', 'Smart Grading', 'Smart Attendance', 'Content Upload'],
      },
      {
        key: 'students',
        label: 'Students',
        summary: 'Basic study access and progress visibility.',
        color: '#e28a3f',
        items: [
          'Timetable with Notifications',
          'Course Material Access and Task Submission',
          'Progress Report Monitor',
          'Group Collaboration',
        ],
      },
      {
        key: 'management',
        label: 'Management',
        summary: 'Planning and control over institutional performance.',
        color: '#37578f',
        items: [
          'Smart Scheduler',
          'Task and KPI Monitoring',
          'Report Generation',
          'Student Progress Monitor and User Role Permissions',
        ],
      },
      {
        key: 'administration',
        label: 'Administration',
        summary: 'Enrollment and financial operations.',
        color: '#b14d4b',
        items: [
          'Student Registration',
          'Contract Generation',
          'Course Adjustment',
          'Fee Submissions and Payment Portal',
        ],
      },
    ],
  },
  {
    key: 'phase2',
    title: 'Phase 2',
    subtitle: 'AI-Assisted Feature Integration',
    objective: 'Add automation and assistive intelligence after the core platform is trusted by users.',
    justification:
      'Once the basic workflow is stable, AI features can reduce manual effort, improve responsiveness, and support better reporting without disrupting essential operations.',
    readinessNote: 'Phase 2 depends on adoption data, consistent usage, and successful role onboarding from Phase 1.',
    metrics: ['Automation adoption', 'Response speed', 'Reporting quality', 'Instructor time saved'],
    roles: [
      {
        key: 'teachers',
        label: 'Teachers',
        summary: 'AI support for content and classroom management.',
        color: '#6f55a4',
        items: [
          'Automatic Content Creation',
          'AI-Generated Learning Activities',
          'Breakout Room Monitoring',
          'Online Lecture Recording and Delivery',
        ],
      },
      {
        key: 'students',
        label: 'Students',
        summary: 'Personalized guidance and richer collaboration.',
        color: '#e28a3f',
        items: [
          'Game-Based Learning Collaboration',
          'AI-Curated Research and Trend Updates',
          '24/7 AI Course Chatbot',
          'Presentation and Content Creation Tool',
        ],
      },
      {
        key: 'management',
        label: 'Management',
        summary: 'Data-assisted oversight across departments.',
        color: '#37578f',
        items: [
          'Visualised Reporting and AI-Based Forecasting',
          'Intra-Institutional Documentation Management',
        ],
      },
      {
        key: 'administration',
        label: 'Administration',
        summary: 'Migration and process automation for back-office work.',
        color: '#b14d4b',
        items: [
          'Legacy File Integration',
          'Automated Admissions Document Management',
          'Agent Management Dashboard',
        ],
      },
    ],
  },
  {
    key: 'phase3',
    title: 'Phase 3',
    subtitle: 'Advanced Capabilities and Global Connectivity',
    objective: 'Expand the platform into a mature academic ecosystem with international reach and advanced intelligence.',
    justification:
      'This phase moves beyond internal efficiency. It supports academic quality, external partnerships, wider student access, and globally connected learning services.',
    readinessNote: 'Phase 3 is justified when the institution is ready to scale collaboration, analytics, and international visibility.',
    metrics: ['Global engagement', 'Academic integrity coverage', 'Partnership activity', 'Cross-campus usage'],
    roles: [
      {
        key: 'teachers',
        label: 'Teachers',
        summary: 'Integrity, discovery, and performance insight tools.',
        color: '#6f55a4',
        items: [
          'Automatic Plagiarism Detection',
          'Digital Library Access',
          'Global Conference Discovery',
          'Real-Time Student Performance Monitoring',
        ],
      },
      {
        key: 'students',
        label: 'Students',
        summary: 'International access and broader academic opportunity.',
        color: '#e28a3f',
        items: [
          'Global Student Network',
          'Erasmus+ and BIP Programme Access',
          'Global Internship Directory',
          'Digital Library and Language Learning',
        ],
      },
      {
        key: 'management',
        label: 'Management',
        summary: 'Cross-institution planning and feedback systems.',
        color: '#37578f',
        items: [
          'Educational Project Management',
          'Inter-HEI Curriculum Development',
          'Stakeholder Feedback Collection',
        ],
      },
      {
        key: 'administration',
        label: 'Administration',
        summary: 'Policy control and advanced administrative oversight.',
        color: '#b14d4b',
        items: [
          'Departmental Profile Management',
          'Employee Certificate Generation',
          'Leave and Overtime Management',
          'AI-Powered Payment Overdue Detection',
        ],
      },
    ],
  },
]

export const subRoles: SubRole[] = [
  {
    title: 'Erasmus Coordinators',
    detail:
      'Manage BIPs, staff week tools, group proposal submission, and international project funding workflows.',
  },
  {
    title: 'HR Personnel',
    detail:
      'Handle automated profile management, tax calculations, tools, performance metrics, and dashboards.',
  },
  {
    title: 'Facilities and Maintenance',
    detail:
      'Use an interactive campus map, geo-pinned maintenance issue tracking, and auto-clearing service flow.',
  },
]

export const compliancePillars = ['GDPR Compliance', 'AI Ethics Guidelines', 'Continuous Feature Updates']

export const summaryStats = [
  { value: '3', label: 'Phases' },
  { value: '4', label: 'Primary roles' },
  { value: '1', label: 'Compliance layer' },
]
