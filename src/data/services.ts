export type ServiceId = 'web' | 'it' | 'cloud' | 'security' | 'data' | 'devops' | 'consulting';

export interface Service {
  id: ServiceId;
  name: string;
  /** What it means for the customer, in one plain sentence. */
  line: string;
  intro: string;
  signs: string[];
  includes: string[];
  steps: string[];
  /** Products and methods named on the services page. Remove any the team does not work with. */
  tools: string[];
}

// The order here is the order on the home page, the services page and the footer.
export const services: Service[] = [
  {
    id: 'web',
    name: 'Websites & Apps',
    line: 'A website or app your customers find easy to use.',
    intro:
      'We design and build websites, online stores, customer portals and mobile apps. We also host them in the cloud and keep them up to date.',
    signs: [
      'Your website is slow, old or hard to change',
      'Customers have to call you for simple things',
      'Your staff type the same details into several systems',
    ],
    includes: [
      'Business websites',
      'Online stores',
      'Mobile apps',
      'Customer and dealer portals',
      'Cloud hosting',
      'Updates and care after launch',
    ],
    steps: ['Agree what it must do', 'Design the screens with you', 'Build it in short rounds', 'Test on real phones', 'Launch and improve'],
    tools: ['React', 'Vue.js', 'Node.js', 'TypeScript', 'GraphQL'],
  },
  {
    id: 'it',
    name: 'IT Support',
    line: 'Someone to call when a laptop, email or the internet stops working.',
    intro:
      'We look after the computers, network, email and everyday questions in your office, so a printer or a password never holds up the day.',
    signs: [
      'The same problems come back every few weeks',
      'Nobody in the office is sure who to ask for help',
      'Every new laptop is set up differently',
    ],
    includes: [
      'A helpdesk for your staff',
      'Laptop and device care',
      'Wi-Fi and network setup',
      'Email and account setup',
      'Software installation',
      'Planned maintenance',
    ],
    steps: ['List what you have today', 'Fix the problems that keep returning', 'Agree how your staff ask for help', 'Keep watch', 'Review it together'],
    tools: ['Microsoft 365', 'Google Workspace', 'Windows', 'macOS', 'Linux'],
  },
  {
    id: 'cloud',
    name: 'Cloud Solutions',
    line: 'Your files and software online, so your team can work from anywhere.',
    intro:
      'We move your files, software and servers to the cloud, then look after them. Your team can work from anywhere, and you pay only for what you use.',
    signs: [
      'Your files live on one computer in the office',
      'The cloud bill grows and nobody knows why',
      'You have backups, but nobody has tested them',
    ],
    includes: [
      'Moving to the cloud',
      'Cloud setup and daily care',
      'Backup and recovery',
      'Lower cloud bills',
      'Office and cloud working together',
      'A check before you move',
    ],
    steps: ['Look at what you run now', 'Plan the new setup', 'Move it in small stages', 'Make it secure', 'Keep the cost in check'],
    tools: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Cloudflare', 'DigitalOcean'],
  },
  {
    id: 'security',
    name: 'Cyber Security',
    line: 'Protection from hackers, scams and lost data.',
    intro:
      'We find the weak spots before someone else does, close them, and show your team how to stay safe. If something does go wrong, you have a plan.',
    signs: [
      'You are not sure how safe your data is',
      'People who have left may still have a login',
      'Nobody knows what to do if you are hacked',
    ],
    includes: [
      'Security check-up',
      'Protection for laptops and networks',
      'Passwords and access control',
      'Staff training',
      'Penetration testing',
      'A written emergency plan',
    ],
    steps: ['Check where you stand', 'Put the risks in order', 'Fix the urgent ones first', 'Write and practise the plan', 'Check again regularly'],
    tools: ['CrowdStrike', 'Splunk', 'Nessus', 'Palo Alto', 'Metasploit'],
  },
  {
    id: 'data',
    name: 'Data Analytics',
    line: 'Your sales, stock and costs in one clear report.',
    intro:
      'We bring together the numbers already inside your business and turn them into simple reports, so you can see what is happening and decide faster.',
    signs: [
      'Five spreadsheets give five different answers',
      'Reports arrive too late to be useful',
      'Planning for next month is mostly guesswork',
    ],
    includes: [
      'Business dashboards',
      'Automatic reports',
      'Sales and demand forecasts',
      'One place for all your data',
      'Cleaning up old records',
      'Database design and care',
    ],
    steps: ['See what data you have', 'Agree the numbers that matter', 'Collect them automatically', 'Share the first dashboard', 'Improve it as you use it'],
    tools: ['Power BI', 'Tableau', 'PostgreSQL', 'MongoDB', 'Snowflake', 'BigQuery', 'Apache Spark', 'Kafka'],
  },
  {
    id: 'devops',
    name: 'DevOps',
    line: 'Faster, safer updates for the software you run.',
    intro:
      'If you have your own software, we make it simple to update. Testing and release happen automatically, so your developers can improve it often without breaking it.',
    signs: [
      'Every update is slow and stressful',
      'It works in testing, then fails for customers',
      'Customers notice problems before you do',
    ],
    includes: [
      'Automatic testing and release',
      'Monitoring and alerts',
      'Matching test and live systems',
      'Containers and Kubernetes',
      'Servers set up by code',
      'Security checks on every update',
    ],
    steps: ['Watch how you release today', 'Make test and live match', 'Automate the manual steps', 'Add alerts', 'Release little and often'],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions'],
  },
  {
    id: 'consulting',
    name: 'IT Consulting',
    line: 'Honest advice on what to buy, what to fix and what to leave alone.',
    intro:
      'Not sure where to begin? We look at what you have, listen to what you need and give you a clear plan with costs. What you do with it is up to you.',
    signs: [
      'You have many problems and no plan',
      'You cannot compare the quotes you are getting',
      'You spend on whatever broke last',
    ],
    includes: [
      'A review of your current IT',
      'A step-by-step plan',
      'Budget planning',
      'Help choosing a vendor',
      'Advice on new systems',
      'A part-time technology lead',
    ],
    steps: ['Understand your goals', 'Review what you have', 'Put the work in order', 'Agree the plan and budget', 'Help you carry it out'],
    tools: ['TOGAF', 'ITIL', 'PRINCE2', 'Agile', 'AWS Well-Architected'],
  },
];
