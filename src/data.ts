import {
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers3,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react';

export const github = 'https://github.com/shyft-mike';
export const linkedin = 'https://www.linkedin.com/in/michael-ferguson-share';

export const portfolioIcons = {
  layers: Layers3,
  git: GitBranch,
  cloud: Cloud,
  database: Database,
  code: Code2,
  layout: LayoutDashboard,
  shield: ShieldCheck,
};

type PortfolioIcon = keyof typeof portfolioIcons;

export const projectCategories = [
  'Architecture',
  'DevOps',
  'Performance',
] as const;

export interface Project {
  id: string;
  category: (typeof projectCategories)[number];
  company: string;
  title: string;
  metric: string;
  metricLabel: string;
  icon: PortfolioIcon;
  tags: readonly string[];
  description: string;
  details: readonly string[];
}

interface ExperienceEntry {
  company: string;
  role: string;
  years: string;
  summary: string;
  skills: readonly string[];
}

interface SkillGroup {
  name: string;
  icon: PortfolioIcon;
  description: string;
  items: readonly string[];
}

export const projects: readonly Project[] = [
  {
    id: 'modernization',
    category: 'Architecture',
    company: 'Bunge',
    title: 'Modernizing enterprise systems',
    metric: '~20',
    metricLabel: 'applications with shared migration standards',
    icon: 'layers',
    tags: ['.NET', 'Angular', 'NuGet', 'OIDC'],
    description:
      'Replacing aging architecture with reusable libraries, repeatable migrations, and independently deployable services.',
    details: [
      'Established migration guidelines across approximately 20 applications, with reusable authorization, data access, logging, exception handling, and messaging packages.',
      'Helped decompose a monolithic API into about twelve independently deployable projects.',
      'Led Angular 10 to 20 modernization across approximately twelve internal applications.',
    ],
  },
  {
    id: 'delivery',
    category: 'DevOps',
    company: 'Bunge',
    title: 'Engineering the delivery pipeline',
    metric: '~20',
    metricLabel: 'legacy source branches & database projects migrated',
    icon: 'git',
    tags: ['Azure DevOps', 'Git', 'CI/CD', 'SOX'],
    description:
      'Making builds and releases more predictable through centralized pipelines, shared practices, and quality gates.',
    details: [
      'Administered Azure DevOps, centralized CI/CD configuration, and enforced build and approval gates.',
      'Partnered with auditors to strengthen secure code-management controls.',
      'Migrated eight SQL database projects and approximately twelve PowerBuilder branches from TFVC to Git, preserving source history.',
    ],
  },
  {
    id: 'weather',
    category: 'Performance',
    company: 'Shyft Solutions',
    title: 'Making weather data interactive',
    metric: 'min → sec',
    metricLabel: 'selected weather calculations',
    icon: 'cloud',
    tags: ['React', 'OpenLayers', 'Python', 'NumPy'],
    description:
      'Modernizing mapping interfaces and accelerating weather algorithms for responsive data exploration.',
    details: [
      'Helped transition WeatherView from Flash to React, porting mapping functionality to OpenLayers.',
      'Improved timeline playback by loading tiles asynchronously and caching frames around the selected time.',
      'Ported legacy Perl algorithms to Python and NumPy, reducing some calculations from minutes to seconds and lowering memory use.',
    ],
  },
  {
    id: 'survey',
    category: 'Architecture',
    company: 'Gallup',
    title: 'Building a cloud survey platform',
    metric: 'AWS',
    metricLabel: 'scalable application architecture',
    icon: 'database',
    tags: ['EC2', 'Redis', 'DynamoDB', 'Accessibility'],
    description:
      'Building a survey experience that supports responsive sessions, translated content, and accessible client dashboards.',
    details: [
      'Led implementation of an enterprise survey platform using EC2, ElastiCache, and DynamoDB.',
      'Used Redis for temporary survey state and DynamoDB to store persistent survey documents.',
      'Extended the CMS for client-authored and translated questions, and delivered accessible, internationalized dashboards.',
    ],
  },
];
export const experience: readonly ExperienceEntry[] = [
  {
    company: 'Bunge',
    role: 'Lead Senior Software Engineer & Manager',
    years: '2024–2026',
    summary:
      'Modernized enterprise applications, designed a shared .NET service foundation, administered Azure DevOps, and established delivery and code-quality standards.',
    skills: ['.NET', 'Angular', 'Azure DevOps', 'Architecture'],
  },
  {
    company: 'NRC Kids',
    role: 'Software Developer (Contract)',
    years: '2023',
    summary:
      'Upgraded a web application from .NET Core 2 to .NET 6, modernized Kendo UI and EF queries, and helped automate SQL backups to S3.',
    skills: ['.NET 6', 'SQL Server', 'AWS'],
  },
  {
    company: 'Shyft Solutions',
    role: 'Solutions Architect',
    years: '2019–2023',
    summary:
      'Modernized geospatial weather systems, accelerated legacy calculations, containerized applications, and collaborated with end users and government technical teams.',
    skills: ['React', 'Python', 'Docker', 'Kubernetes'],
  },
  {
    company: 'Gallup',
    role: 'Systems Application Developer / Technical Team Lead',
    years: '2015–2019',
    summary:
      'Led development of a cloud-based enterprise survey platform and accessible reporting experiences. Received Gallup’s Rising Star award during the first year.',
    skills: ['AWS', 'Redis', 'DynamoDB', 'Accessibility'],
  },
  {
    company: 'Analytics Partners',
    role: 'ETL Developer / Web Developer',
    years: '2014',
    summary:
      'Developed Oracle ETL workflows and a healthcare web application supporting medical-code mappings.',
    skills: ['Oracle', 'ETL', 'Web Development'],
  },
  {
    company: 'Blue Cross Blue Shield of Florida',
    role: 'Developer I / Developer II',
    years: '2009–2014',
    summary:
      'Developed claims-audit interfaces and backend mappings, with field masking and permission-based database views.',
    skills: ['Data', 'Web Development', 'Security'],
  },
];
export const skills: readonly SkillGroup[] = [
  {
    name: 'Backend & architecture',
    icon: 'code',
    description: 'Reliable, maintainable service foundations.',
    items: [
      'C# / .NET',
      'ASP.NET Core',
      'EF Core',
      'REST / OData',
      'NuGet',
      'OAuth / OIDC',
      'OpenIddict',
    ],
  },
  {
    name: 'Cloud & delivery',
    icon: 'git',
    description: 'Repeatable builds, secure releases and infrastructure.',
    items: [
      'Azure DevOps',
      'AWS',
      'CI/CD',
      'Git',
      'Docker',
      'Kubernetes',
      'Helm',
    ],
  },
  {
    name: 'Frontend & data',
    icon: 'layout',
    description: 'Accessible interfaces and efficient data access.',
    items: [
      'TypeScript',
      'Angular',
      'React',
      'OpenLayers',
      'SQL Server',
      'Oracle',
      'Redis',
      'Python',
    ],
  },
  {
    name: 'Quality & developer tools',
    icon: 'shield',
    description: 'Better code, better feedback loops.',
    items: [
      'xUnit / NUnit',
      'Vitest / Jest',
      'Cypress',
      'SonarQube',
      'Dynatrace',
      'Agile',
      'AI-assisted engineering',
    ],
  },
];
