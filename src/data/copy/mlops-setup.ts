import type { ServicePageCopy } from './types';

export const mlopsSetupCopy: ServicePageCopy = {
  slug: 'mlops-consulting',
  name: 'MLOps Consulting',
  title: 'MLOps Consulting Services | DigiWorks AI',
  description:
    'Build reliable ML operations with DigiWorks AI’s MLOps consulting services, from pipeline automation and model deployment to monitoring and retraining.',
  h1: 'MLOps Consulting Services',
  h1Lead: 'MLOps Consulting',
  h1Gradient: 'Services',
  hero:
    'DigiWorks AI helps US businesses turn machine learning into a dependable production capability, with repeatable pipelines, controlled releases, model monitoring and a clear plan for keeping models useful as data changes.',
  offeringsTitle: 'End-to-end MLOps consulting services',
  offeringsTitleLead: 'End-to-end MLOps',
  offeringsTitleGradient: 'consulting services',
  offeringsSub: 'Start with the work that will remove your most consequential operational bottlenecks.',
  offerings: [
    { title: 'MLOps assessment & strategy', desc: 'Review model inventory, data dependencies, release practices and operational risks.' },
    { title: 'ML pipeline automation', desc: 'Replace fragile scripts and manual handoffs with reproducible, tested pipelines.' },
    { title: 'Model deployment & serving', desc: 'Integrate registries and serving infrastructure with controlled promotion.' },
    { title: 'Model monitoring & observability', desc: 'Track data quality, feature drift, latency, errors and model quality.' },
  ],
  edgeTitle: 'Why choose DigiWorks AI for MLOps consulting?',
  edgeTitleLead: 'Why choose DigiWorks AI',
  edgeTitleGradient: 'for MLOps consulting?',
  processTitle: 'Our MLOps consulting process',
  processTitleLead: 'Our MLOps',
  processTitleGradient: 'consulting process',
  faqTitle: 'MLOps consulting FAQs',
  edge: [
    { title: 'Practical roadmaps', desc: 'Prioritize the model and workflow where the risk or delivery bottleneck is greatest.' },
    { title: 'Flexible tools', desc: 'Compare the existing stack with alternatives before proposing new infrastructure.' },
    { title: 'Measurable criteria', desc: 'Define release checks and monitoring signals that your team can actually measure.' },
    { title: 'Clear ownership', desc: 'Agree on who reviews alerts, maintains pipelines and authorizes updates after handoff.' },
  ],
  process: [
    { title: 'Discovery & readiness', desc: 'Inventory models, environments, data and failure modes.' },
    { title: 'Architecture & roadmap', desc: 'Map training, promotion and monitoring; agree access, responsibilities and milestones.' },
    { title: 'Implementation & integration', desc: 'Build the scoped pipeline, registry, tests and alert integrations.' },
    { title: 'Validation & deployment', desc: 'Rehearse releases in staging, verify alerts and test recovery.' },
    { title: 'Handoff & optimization', desc: 'Train owners, document runbooks and review support arrangements.' },
  ],
  faqs: [
    {
      q: 'What are MLOps consulting services?',
      a: 'They help businesses establish the infrastructure, processes and ownership for repeatable ML training, controlled deployment, monitoring and maintenance. The work is scoped around your existing models and operational requirements.',
    },
    {
      q: 'When does a business need MLOps consulting?',
      a: 'Consider it when models are entering production, releases require frequent manual effort, teams cannot reproduce past results, or model quality changes go undetected. Early-stage teams may only need a lightweight readiness assessment.',
    },
    {
      q: 'What is the difference between MLOps and DevOps?',
      a: 'DevOps focuses on delivering and operating software. MLOps extends those practices to manage data dependencies, model training and evaluation, registries, drift monitoring and model lifecycle decisions.',
    },
    {
      q: 'How much do MLOps consulting services cost?',
      a: 'Pricing depends on the number of models, environments, data integrations, monitoring requirements and governance complexity. An assessment helps define the scope, deliverables and estimated investment before implementation.',
    },
    {
      q: 'How long does MLOps implementation take?',
      a: 'Duration varies with model readiness, access, platform complexity, release requirements and team capacity. A scoped roadmap with milestones is more useful than a generic timeline.',
    },
    {
      q: 'Can you integrate with our existing machine learning models?',
      a: 'Yes, subject to access, compatibility and scope. We review how the models are trained, packaged, served and monitored, then prioritize improvements that fit the current environment.',
    },
    {
      q: 'How does MLOps help detect model drift?',
      a: 'Monitoring compares relevant production data distributions or observed model outcomes with established references. Drift alerts prompt investigation; retraining is considered only when supported by evidence and validated before release.',
    },
    {
      q: 'Do you provide ongoing MLOps monitoring and support?',
      a: 'Ongoing support can be scoped around monitoring reviews, pipeline updates, incident escalation and changes to the model estate. Responsibilities, coverage and service expectations are agreed before work begins.',
    },
  ],
  relatedServices: [
    { href: '/services/machine-learning', label: 'Machine Learning Consulting' },
    { href: '/services/machine-learning-development', label: 'Machine Learning Development' },
    { href: '/services/ai-ml-development', label: 'AI & ML Development Services' },
  ],
  relatedSolutions: [
    { href: '/solutions/predictive-analytics', label: 'Predictive Analytics' },
    { href: '/solutions/ai-automation', label: 'AI Automation' },
    { href: '/solutions/ai-for-cybersecurity', label: 'AI in Cybersecurity' },
  ],
  relatedIndustries: [
    { href: '/industries/ai-for-fintech', label: 'AI for Fintech' },
    { href: '/industries/ai-for-manufacturing', label: 'AI for Manufacturing' },
    { href: '/industries/ai-for-healthcare', label: 'AI for Healthcare' },
  ],
  bodyLinks: [
    { phrase: 'machine learning consulting', href: '/services/machine-learning' },
  ],
};
