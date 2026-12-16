export type ServiceId = 'it' | 'cloud' | 'security' | 'devops' | 'web' | 'data' | 'consulting';

export interface Service {
  id: ServiceId;
  name: string;
  /** For narrow screens. */
  short: string;
  /** One line, used in lists. */
  line: string;
  headline: string;
  intro: string;
  problems: string[];
  includes: string[];
  steps: string[];
  uses: string[];
  /** Products and methods named on the services page. Remove any the team does not work with. */
  tools: string[];
}

// First the plan, last the daily care.
export const services: Service[] = [
  {
    id: 'consulting',
    name: 'IT Consulting',
    short: 'Consulting',
    line: 'A long list of problems, turned into a plan you can fund.',
    headline: 'A plan you can fund and finish',
    intro:
      'We work with your leadership to turn a backlog of technology problems into a sequence, with priorities, budgets and a realistic way to deliver it.',
    problems: [
      'Money goes to whatever broke last',
      'Vendor proposals are impossible to compare',
      'Everyone agrees on the problem, not the order',
    ],
    includes: [
      'IT strategy',
      'Digital transformation roadmaps',
      'System audits',
      'Vendor evaluation',
      'Technology budgeting',
      'Architecture advice',
      'IT due diligence for mergers',
      'A part-time technology lead',
    ],
    steps: [
      'Clarify the business goals',
      'Audit the current state',
      'Put the opportunities in order',
      'Build a phased roadmap',
      'Support the rollout',
    ],
    uses: ['Transformation planning', 'Investment reviews', 'Choosing a vendor', 'Modernising old systems'],
    tools: ['TOGAF', 'ITIL', 'PRINCE2', 'Agile', 'AWS Well-Architected'],
  },
  {
    id: 'cloud',
    name: 'Cloud Solutions',
    short: 'Cloud',
    line: 'Plan, move and run cloud systems sized to the work they do.',
    headline: 'Cloud sized to your workload',
    intro:
      'We plan, migrate and manage cloud systems around what your business really runs, so they are simpler to operate, safer to open up and cheaper to keep.',
    problems: [
      'The monthly bill climbs and nobody owns it',
      'A migration has been “in planning” for a year',
      'Backups exist on paper but have never been tested',
    ],
    includes: [
      'Cloud migration',
      'Cloud architecture',
      'Hybrid cloud',
      'Backup and disaster recovery',
      'Cost optimisation',
      'Managed cloud operations',
      'Cloud readiness assessment',
      'Multi-cloud setups',
    ],
    steps: [
      'Assess current workloads',
      'Design the target setup',
      'Move in planned waves',
      'Tighten security',
      'Tune cost and performance',
    ],
    uses: ['Moving applications to the cloud', 'Recovery planning', 'Mixed office and cloud setups', 'Cloud bill review'],
    tools: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Cloudflare', 'DigitalOcean'],
  },
  {
    id: 'web',
    name: 'Web & App Development',
    short: 'Web & apps',
    line: 'Websites, portals and mobile apps, hosted in the cloud from day one.',
    headline: 'Websites and apps that earn it',
    intro:
      'We design and build websites, customer portals, business apps and the connections between them, hosted in the cloud and simple for your team to keep updated.',
    problems: [
      'The website is slow or hard to update',
      'Staff retype the same data into three systems',
      'Customers cannot do anything on their own',
    ],
    includes: [
      'Cloud-hosted business websites',
      'Web applications and portals',
      'Mobile apps',
      'APIs and system integrations',
      'Online stores',
      'Care and updates after launch',
      'Modernising older software',
      'Screen and interface design',
    ],
    steps: [
      'Agree what the site or app must do',
      'Design the screens with you',
      'Build in short rounds you can see',
      'Test on real phones and browsers',
      'Launch, measure and improve',
    ],
    uses: ['A new company website', 'Customer and dealer portals', 'Internal business tools', 'Replacing an ageing app'],
    tools: ['React', 'Vue.js', 'Node.js', 'TypeScript', 'GraphQL'],
  },
  {
    id: 'devops',
    name: 'DevOps',
    short: 'DevOps',
    line: 'Automated builds, matching environments and calm releases.',
    headline: 'Release often, without nerves',
    intro:
      'We build the pipelines, environments and monitoring that let your developers release on an ordinary afternoon instead of a tense weekend.',
    problems: [
      'Releases are manual, slow and stressful',
      'Testing never quite matches production',
      'Users find the problem before you do',
    ],
    includes: [
      'Build and release pipelines',
      'Infrastructure as code',
      'Containers and Kubernetes',
      'Monitoring and alerting',
      'Release automation',
      'Environment management',
      'GitOps workflows',
      'Security checks in the pipeline',
    ],
    steps: [
      'Review how you release today',
      'Make environments match',
      'Automate build and deployment',
      'Add monitoring',
      'Adjust the release rhythm',
    ],
    uses: ['Automated deployments', 'Moving to containers', 'Production monitoring', 'Repeatable server setup'],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions'],
  },
  {
    id: 'data',
    name: 'Data Analytics',
    short: 'Data',
    line: 'One trusted set of numbers, in front of the people who decide.',
    headline: 'Numbers everyone can trust',
    intro:
      'We collect, clean and connect the data already inside your business, then put it in front of the people who make decisions with it.',
    problems: [
      'Five spreadsheets give five answers',
      'Reports are out of date when they arrive',
      'Forecasts are mostly guesswork',
    ],
    includes: [
      'Business dashboards',
      'Data warehousing',
      'Automated data pipelines',
      'Automated reporting',
      'Forecasting models',
      'KPI design',
      'Data governance',
      'Database design and care',
    ],
    steps: [
      'Audit the data you already hold',
      'Design a model that fits the business',
      'Automate the collection',
      'Launch the first dashboards',
      'Refine as priorities change',
    ],
    uses: ['Management dashboards', 'Sales and demand forecasts', 'Operations reporting', 'Customer analysis'],
    tools: ['Power BI', 'Tableau', 'PostgreSQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Apache Spark', 'Kafka'],
  },
  {
    id: 'security',
    name: 'Cyber Security',
    short: 'Security',
    line: 'Find the gaps, close them, and know what to do if one opens.',
    headline: 'Security from the first drawing',
    intro:
      'We find the gaps before someone else does, then put practical layers of protection around your people, data and systems, with a plan for the bad day.',
    problems: [
      'Nobody can say where the real gaps are',
      'Former staff may still have access',
      'There is no written plan for an incident',
    ],
    includes: [
      'Security assessment',
      'Vulnerability management',
      'Device and network security',
      'Identity and access control',
      'Incident response planning',
      'Staff awareness training',
      'Penetration testing for web, mobile and networks',
      'Security event monitoring (SIEM)',
    ],
    steps: [
      'Assess current exposure',
      'Rank the risks that matter',
      'Put layered controls in place',
      'Write and rehearse the response plan',
      'Review on a fixed schedule',
    ],
    uses: ['Security health check', 'Access clean-up', 'Protecting laptops and servers', 'Preparing for an audit'],
    tools: ['CrowdStrike', 'Splunk', 'Nessus', 'Palo Alto', 'Metasploit'],
  },
  {
    id: 'it',
    name: 'Managed IT Services',
    short: 'IT support',
    line: 'Networks, devices and a helpdesk that people can actually reach.',
    headline: 'IT that stays out of the way',
    intro:
      'We look after the networks, laptops and daily support your business runs on, so a printer or a password never holds up a working day.',
    problems: [
      'The same faults come back every few weeks',
      'Every new laptop is set up a little differently',
      'Support requests vanish into a group chat',
    ],
    includes: [
      'Managed IT support',
      'Helpdesk',
      'Network setup and monitoring',
      'Laptop and device care',
      'Software installation',
      'Planned maintenance',
      'Email and account setup',
      'Backup checks',
    ],
    steps: [
      'Map what you have today',
      'Fix the faults that keep returning',
      'Agree how support requests are handled',
      'Watch systems continuously',
      'Review performance together',
    ],
    uses: ['New office setup', 'Hybrid and remote teams', 'Unreliable networks', 'Yearly maintenance planning'],
    tools: ['Microsoft 365', 'Google Workspace', 'Windows', 'macOS', 'Linux'],
  },
];

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s])) as Record<ServiceId, Service>;

export interface Problem {
  id: string;
  label: string;
  start: ServiceId;
  also: ServiceId[];
  advice: string;
}

// The question on the home page: pick a problem, see where we would start.
export const problems: Problem[] = [
  {
    id: 'bill',
    label: 'Our cloud bill keeps climbing',
    start: 'cloud',
    also: ['devops', 'consulting'],
    advice: 'Start with a cost review. We match what you pay for to what you run, then give every item on the bill an owner.',
  },
  {
    id: 'website',
    label: 'Our website holds us back',
    start: 'web',
    also: ['cloud', 'security'],
    advice: 'Start with what visitors need to do. We rebuild around that, host it in the cloud and keep it easy to update.',
  },
  {
    id: 'release',
    label: 'Releases are slow and risky',
    start: 'devops',
    also: ['cloud', 'web'],
    advice: 'Start by walking through your last release. The steps done by hand are usually the first to automate.',
  },
  {
    id: 'reports',
    label: 'Nobody trusts the reports',
    start: 'data',
    also: ['it', 'consulting'],
    advice: 'Start with one number people argue about. We trace it to its source, fix it there and build outward.',
  },
  {
    id: 'faults',
    label: 'The same faults keep coming back',
    start: 'it',
    also: ['security', 'cloud'],
    advice: 'Start with a map of what you have. Faults that return usually have one cause, not ten.',
  },
  {
    id: 'exposed',
    label: 'We don’t know how exposed we are',
    start: 'security',
    also: ['it', 'cloud'],
    advice: 'Start with an assessment. You get a ranked list of gaps in plain words, with the urgent ones first.',
  },
  {
    id: 'plan',
    label: 'We have problems but no plan',
    start: 'consulting',
    also: ['it', 'data'],
    advice: 'Start with an audit and one long conversation. You leave with an order of work and a budget for it.',
  },
];
