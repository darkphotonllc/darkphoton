export const contactEmail = 'admin@darkphotonit.io'

export const services = [
  {
    slug: 'genai-ml',
    name: 'GenAI / ML',
    label: 'Intelligence, applied.',
    description: 'Move beyond the proof of concept. Build AI capabilities that solve real problems and work in the real world.',
    icon: 'intelligence',
    tags: ['Generative AI', 'MLOps', 'Integration'],
    capabilities: [
      ['AI strategy & discovery', 'Identify useful applications, evaluate feasibility, and build a practical roadmap before investing in a model.'],
      ['Generative AI integration', 'Connect language models to your workflows and knowledge with retrieval, evaluation, and clear guardrails.'],
      ['Production ML foundations', 'Design repeatable model delivery, monitoring, and infrastructure that supports your team after launch.'],
    ],
  },
  {
    slug: 'data',
    name: 'Data',
    label: 'Clarity from complexity.',
    description: 'Give your data a dependable foundation. Connect systems, improve quality, and make information useful.',
    icon: 'data',
    tags: ['Data platforms', 'Pipelines', 'Automation'],
    capabilities: [
      ['Data platform design', 'Choose architectures and storage patterns around your access needs, operational constraints, and budget.'],
      ['Pipelines & integration', 'Build maintainable data flows between systems with observable jobs and actionable failure signals.'],
      ['Quality & operations', 'Introduce validation, ownership, and repeatable recovery so teams can trust the data they work with.'],
    ],
  },
  {
    slug: 'cloud',
    name: 'Cloud',
    label: 'Built to keep running.',
    description: 'From the Linux foundation to the Kubernetes platform. Infrastructure designed for reliability, not just deployment.',
    icon: 'cloud',
    tags: ['AWS & Kubernetes', 'SRE', 'Infrastructure as code'],
    capabilities: [
      ['Cloud architecture & migration', 'Assess your current environment and plan a deliberate path to cloud infrastructure that fits your workload.'],
      ['Kubernetes & delivery', 'Build repeatable environments with infrastructure as code, container platforms, and automated delivery pipelines.'],
      ['Site reliability engineering', 'Develop observability, incident response, and service objectives that connect engineering decisions to user experience.'],
    ],
  },
  {
    slug: 'security',
    name: 'Security',
    label: 'Confidence, by design.',
    description: 'Make security part of how you build and operate. Practical protection across your infrastructure and delivery lifecycle.',
    icon: 'security',
    tags: ['Cloud security', 'Hardening', 'DevSecOps'],
    capabilities: [
      ['Infrastructure hardening', 'Review Linux, container, and cloud configurations to reduce exposure and establish a maintainable baseline.'],
      ['Identity & access', 'Design least-privilege access patterns and secrets handling that support day-to-day operations.'],
      ['Secure delivery practices', 'Bring dependency checks, configuration review, and security controls into the engineering workflow.'],
    ],
  },
] as const

export type Service = (typeof services)[number]
