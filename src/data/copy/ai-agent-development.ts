import type { ServicePageCopy } from './types';

export const agentCopy: ServicePageCopy = {
  slug: 'ai-agent-development',
  name: 'AI Agent Development',
  title: 'AI Agent Development Services in USA | DigiWorks AI',
  description:
    'Build custom AI agents with DigiWorks AI to automate multi-step workflows, connect enterprise tools and complete business tasks with controlled autonomy.',
  h1: 'AI Agent Development Services',
  h1Lead: 'AI Agent',
  h1Gradient: 'Development Services',
  hero:
    'Build AI agents that coordinate tasks, use approved business tools and verify outcomes. DigiWorks AI designs custom agents for the workflows your team manages every day, from document processing to service operations. We plan permissions, human checkpoints and performance evaluation from discovery through deployment.',
  offeringsTitle: 'Our AI agent development services',
  offeringsTitleLead: 'Our AI agent',
  offeringsTitleGradient: 'development services',
  offeringsSub: 'Agents that call tools and finish work in your systems.',
  offerings: [
    {
      title: 'Autonomous AI Agents',
      desc: 'Agents that call tools and finish a job; chat-only work is AI chatbot development.',
    },
    {
      title: 'Conversational Agents',
      desc: 'Talk and still write a field back. Multi-step fleets are Autonomous AI Agents instead.',
    },
    {
      title: 'Decision Support Agents',
      desc: 'Read data and return next step; see AI Application Security for tool guards.',
    },
    {
      title: 'Multi-Agent Systems',
      desc: 'Several agents that must coordinate belong on Autonomous AI Agents, not this page.',
    },
  ],
  edgeTitle: 'What sets us apart',
  edgeTitleLead: 'What sets',
  edgeTitleGradient: 'us apart',
  processTitle: 'A process engineered for outcomes',
  processTitleLead: 'A process engineered',
  processTitleGradient: 'for outcomes',
  faqTitle: 'Agent FAQs',
  edge: [
    { title: 'Production traces', desc: 'We log tool calls and failures.' },
    { title: 'Change after launch', desc: 'Prompts and tools update with live traffic.' },
    { title: 'Human hand-off', desc: 'People take exceptions; agents take the rest.' },
    { title: 'Your APIs', desc: 'We connect CRM, ERP, and services you run.' },
    { title: 'One delivery', desc: 'Scope, build, and ship in 8–20 weeks.' },
    { title: 'After go-live', desc: 'Watch traces and keep the path current.' },
  ],
  process: [
    { title: 'Discovery and Requirement Analysis', desc: 'Name the workflow, tools, and what done means.' },
    { title: 'Architecture Design and Planning', desc: 'Map tool calls, permissions, and stop rules.' },
    { title: 'Model Training and Simulation', desc: 'Ground on records and rehearse before production.' },
    { title: 'Integration and Testing', desc: 'Wire APIs and test failures, not only demos.' },
    { title: 'Deployment and Monitoring', desc: 'Ship with traces on in 8–20 weeks.' },
    { title: 'Ongoing Support and Optimization', desc: 'Keep tools and prompts current after launch.' },
  ],
  faqs: [
    {
      q: 'What are AI agent development services?',
      a: 'AI agent development services cover designing, building, integrating, testing and deploying agents that use models and authorized tools to complete defined tasks. The scope can include task planning, state management, approval rules, tool integrations and operational monitoring.',
    },
    {
      q: 'How do AI agents work in business applications?',
      a: 'An agent interprets a goal, selects a permitted action, calls the relevant tool and checks the result. It continues only within configured limits, stopping or escalating when it cannot safely finish. The surrounding application enforces business rules and permissions.',
    },
    {
      q: 'What is the difference between an AI agent and an AI chatbot?',
      a: 'A chatbot primarily supports conversations and answers. An agent primarily coordinates actions toward a task outcome. A conversational interface can also act as an agent when it has appropriately scoped tools and execution controls.',
    },
    {
      q: 'What is the difference between an AI agent and an AI copilot?',
      a: 'A copilot helps a person perform work inside a workflow; an agent can independently coordinate defined task steps within its permissions. Either may use tools, but a copilot is typically user-directed while an agent is outcome-directed.',
    },
    {
      q: 'What is the difference between single-agent and multi-agent systems?',
      a: 'A single agent manages a defined set of tools and tasks. A multi-agent system distributes responsibilities across coordinated agents. We recommend starting with the simpler architecture unless evaluation demonstrates a need for specialization.',
    },
    {
      q: 'Can AI agents integrate with my existing business software?',
      a: 'Yes, where suitable APIs or connectors and authorized access exist. We assess system capabilities, data boundaries, authentication, supported operations and error handling before committing to an integration.',
    },
    {
      q: 'How do you control AI agent actions and protect sensitive data?',
      a: 'Use scoped credentials, application-enforced authorization, validation, data minimization, execution budgets and human approval for restricted actions. Testing includes denied actions and adversarial inputs. Controls are tailored to the workflow and its risk.',
    },
    {
      q: 'How much does custom AI agent development cost?',
      a: 'Cost depends on task scope, number of connected tools, data preparation, approvals, testing, infrastructure and support. We assess these requirements before proposing an estimate; a focused pilot can validate assumptions before a larger build.',
    },
    {
      q: 'How long does it take to develop an AI agent?',
      a: 'The timeline depends on workflow complexity, system access, integration readiness, review requirements and acceptance criteria. We propose milestones after discovery and confirm the scope before agreeing to a production release.',
    },
    {
      q: 'Do you provide AI agent deployment, monitoring and ongoing support?',
      a: 'A production engagement can include staged deployment, execution traces, alerts, version testing and an agreed support plan. Ongoing responsibilities, service levels and optimization scope should be confirmed in the project agreement.',
    },
  ],
  relatedServices: [
    { href: '/services/autonomous-ai-agents', label: 'Autonomous AI Agents' },
    { href: '/services/ai-chatbot-development', label: 'AI Chatbot Development' },
    { href: '/services/llm-application-development', label: 'LLM Application Development' },
  ],
  relatedSolutions: [
    { href: '/solutions/conversational-ai', label: 'Conversational AI' },
    { href: '/solutions/ai-automation', label: 'AI Automation' },
    { href: '/solutions/generative-ai', label: 'Generative AI' },
  ],
  relatedIndustries: [
    { href: '/industries/ai-for-fintech', label: 'AI for Fintech' },
    { href: '/industries/ai-for-retail-and-ecommerce', label: 'AI for Retail & E-commerce' },
    { href: '/industries/ai-for-logistics-and-supply-chain', label: 'AI for Logistics & Supply Chain' },
  ],
  bodyLinks: [
    { phrase: 'Autonomous AI Agents', href: '/services/autonomous-ai-agents' },
    { phrase: 'AI Automation', href: '/solutions/ai-automation' },
  ],
};
