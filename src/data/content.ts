export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'IT Lab' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export type Skill = [name: string, about: string];
export const skillGroups: { id: string; name: string; skills: Skill[] }[] = [
  {
    id: 'support',
    name: 'IT Support',
    skills: [
      [
        'Windows Troubleshooting',
        'Finding and fixing problems with Windows startup, settings, drivers and applications.',
      ],
      [
        'Hardware & Software Installation',
        'Setting up devices and applications so they are ready to use.',
      ],
      ['POS System Installation', 'Installing and configuring point-of-sale systems for shops.'],
      ['Printer Configuration', 'Setting up receipt and sticker printers and their drivers.'],
      ['Remote Technical Support', 'Helping users solve problems without being on site.'],
      ['System Maintenance', 'Keeping computers updated, clean and reliable.'],
    ],
  },
  {
    id: 'network',
    name: 'Networking',
    skills: [
      ['TCP/IP', 'Addressing and transport that lets devices talk to each other.'],
      ['DNS', 'Resolving names into IP addresses.'],
      ['DHCP', 'Handing out IP settings to devices automatically.'],
      ['VLAN', 'Splitting one switched network into separate logical networks.'],
      ['STP', 'Preventing loops between switches.'],
      ['EIGRP', 'Dynamic routing between Cisco routers.'],
      ['Cisco Packet Tracer', 'Designing and testing networks in simulation.'],
      ['Network Troubleshooting', 'Tracing connectivity faults layer by layer.'],
    ],
  },
  {
    id: 'sysadmin',
    name: 'System Admin',
    skills: [
      ['Windows Server', 'Installing and configuring server roles.'],
      ['Active Directory', 'Managing users, groups and computers in a domain.'],
      ['Linux Fundamentals', 'Working with the shell, files and permissions.'],
      ['IIS', 'Hosting websites on Windows Server.'],
      ['VMware', 'Running and managing virtual machines.'],
      ['AWS Fundamentals', 'Core cloud services, including Windows Server instances.'],
    ],
  },
  {
    id: 'dev',
    name: 'Development',
    skills: [
      ['C#', 'Desktop applications with Windows Forms.'],
      ['C++', 'Programming fundamentals and problem solving.'],
      ['Java', 'Object-oriented programming.'],
      ['JavaScript', 'Interactive behaviour for the web.'],
      ['TypeScript', 'JavaScript with static types.'],
      ['PHP', 'Server-side web scripting.'],
      ['Dart', 'The language behind Flutter apps.'],
      ['Flutter', 'Cross-platform app interfaces.'],
      ['React.js', 'Component-based web interfaces.'],
    ],
  },
  {
    id: 'data',
    name: 'Database',
    skills: [
      ['SQL Server', 'Relational data for Windows applications.'],
      ['MySQL', 'Relational data for web projects.'],
      ['Database Design', 'Planning tables, keys and relationships.'],
      ['SQL Queries', 'Reading and changing data precisely.'],
      ['Database Normalization', 'Organising tables to reduce duplicated data.'],
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    skills: [
      ['Git & GitHub', 'Version control and code hosting.'],
      ['Visual Studio', 'C# and C++ development.'],
      ['VS Code', 'Everyday code editing.'],
      ['Postman', 'Testing APIs.'],
      ['Figma', 'Interface design.'],
      ['XAMPP', 'Local PHP and MySQL server.'],
    ],
  },
];

export const jobs = [
  {
    role: 'Technical Support',
    place: '2025 - Present',
    duties: [
      'Install and configure POS systems.',
      'Provide technical support to customers.',
      'Troubleshoot hardware and software issues.',
      'Configure receipt and sticker printers.',
      'Assist with network and connectivity problems.',
      'Investigate software issues and report bugs.',
      'Coordinate with development teams to resolve technical problems.',
      'Guide customers through system usage and troubleshooting.',
    ],
  },
  {
    role: 'IT Support & Customer Service',
    place: '2021 - 2022',
    duties: [
      'Assisted customers with POS installation, configuration, and troubleshooting.',
      'Tested system functionality and identified errors.',
      'Reported technical issues to the development team.',
      'Worked with developers to verify solutions and system reliability.',
      'Supported customers and managed day-to-day service needs.',
    ],
  },
];

export type Project = {
  id: 'shop' | 'swaply' | 'lab' | 'web';
  name: string;
  stack: string[];
  summary: string;
  details: string[];
  github?: string;
  image?: string; // add a real repository URL to show the GitHub link
};
export const projects: Project[] = [
  {
    id: 'shop',
    name: 'Smart Cafe Management System',
    stack: ['Laravel', 'Blade', 'PHP', 'Database'],
    summary:
      'Draft: a cafe management web application based on the repository structure. Detailed features will be confirmed from the project README and screenshots.',
    details: [
      'Cafe-oriented web application',
      'Laravel and Blade structure',
      'API, database, and application folders',
      'Repository description pending',
    ],
    github: 'https://github.com/ulvibol1100-max/smart-cafe-management-system',
    image: './projects/smart-cafe.png',
  },
  {
    id: 'swaply',
    name: 'Triply',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Draft: a Next.js web application whose repository includes travel/country-related data. Specific features and purpose should be confirmed from the live app or README.',
    details: [
      'Next.js application structure',
      'TypeScript components',
      'Country-related data',
      'Feature details pending',
    ],
    github: 'https://github.com/ulvibol1100-max/Triply',
    image: './projects/triply.png',
  },
  {
    id: 'lab',
    name: 'School Management System',
    stack: ['JavaScript', 'HTML', 'CSS'],
    summary:
      'Draft: a browser-based school management interface. Detailed modules and workflows should be confirmed from the README or screenshots.',
    details: [
      'HTML, CSS, and JavaScript structure',
      'School management assets and data',
      'Browser-based interface',
      'Feature details pending',
    ],
    github: 'https://github.com/ulvibol1100-max/School-Management-System',
    image: './projects/school-management.png',
  },
  {
    id: 'web',
    name: 'Portfolio ULVIBOL',
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'A personal portfolio implementation published in a public repository, with a live Vercel deployment.',
    details: [
      'Personal portfolio website',
      'HTML, CSS, and JavaScript',
      'Public live deployment',
      'Previous portfolio implementation',
    ],
    github: 'https://github.com/ulvibol1100-max/Portfolio_ULVIBOL',
    image: './projects/portfolio-ulvibol.png',
  },
];

export type LabKind = 'server' | 'dc' | 'web' | 'vm' | 'cloud' | 'net';
export const labItems: {
  id: LabKind;
  name: string;
  device: string;
  text: string;
  points: string[];
}[] = [
  {
    id: 'server',
    name: 'Windows Server',
    device: 'Rack server',
    text: 'Windows Server configuration.',
    points: ['Server installation', 'Roles and features', 'System maintenance'],
  },
  {
    id: 'dc',
    name: 'Active Directory & DNS',
    device: 'Domain controller',
    text: 'Directory and name services.',
    points: ['Domain setup', 'Users and groups', 'DNS records'],
  },
  {
    id: 'web',
    name: 'IIS Web Server',
    device: 'Workstation',
    text: 'Hosting sites with IIS.',
    points: ['Web server role', 'Site bindings', 'Testing from a client'],
  },
  {
    id: 'vm',
    name: 'VMware Virtualization',
    device: 'Virtual hosts',
    text: 'Labs built on virtual machines.',
    points: ['Creating VMs', 'Virtual networking', 'Snapshots'],
  },
  {
    id: 'cloud',
    name: 'AWS Windows Server',
    device: 'Cloud',
    text: 'Windows Server running on AWS.',
    points: ['Launching an instance', 'Remote Desktop access', 'Security group rules'],
  },
  {
    id: 'net',
    name: 'Cisco Networking Labs',
    device: 'Router and switch',
    text: 'Routing and switching practice in Packet Tracer.',
    points: ['VLAN and STP', 'EIGRP routing', 'DHCP and troubleshooting'],
  },
];

export const journey = [
  [
    'Information Technology Education',
    'The foundation: computer systems, networking, databases and programming through study and academic projects.',
  ],
  [
    'Technical Support Experience',
    'Installing POS systems and printers, troubleshooting, and guiding customers.',
  ],
  [
    'Networking & Infrastructure',
    'Practising with Cisco labs, Windows Server, Active Directory and virtualization.',
  ],
  ['Software Development', 'Building desktop, mobile and web projects with C#, Flutter and React.'],
  ['Cloud Computing', 'Learning AWS fundamentals and running Windows Server in the cloud.'],
  ['Future Career Goals', 'To keep learning and become a well-rounded IT professional.'],
];
