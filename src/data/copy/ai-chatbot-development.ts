import type { ServicePageCopy } from './types';

export const aiChatbotDevelopmentCopy: ServicePageCopy = {
  slug: 'ai-chatbot-development',
  name: 'AI Chatbot Development',
  title: 'AI Chatbot Development Services in USA | DigiWorks AI',
  description:
    'Build custom AI chatbots for customer support, lead generation and enterprise knowledge with DigiWorks AI’s business-focused chatbot development services.',
  h1: 'AI Chatbot Development Services',
  h1Lead: 'AI Chatbot',
  h1Gradient: 'AI Chatbot Development Services',
  hero: 'Better conversations. Built around your business.',
  offeringsTitle: 'Our end-to-end AI chatbot development services',
  offeringsTitleLead: 'Our end-to-end',
  offeringsTitleGradient: 'AI chatbot development services',
  offeringsSub: 'Start with a defined use case or combine these capabilities into a complete, production-ready conversational application.',
  offerings: [
    // Keep ~10 words so home featured slot check stays valid.
    { title: 'Custom AI chatbot development', desc: 'Build assistants around users, intents and brand voice.' },
    { title: 'Generative AI & LLM chatbots', desc: 'Use language models for flexible, contextual replies.' },
    { title: 'Knowledge-grounded chatbots', desc: 'Connect approved FAQs, policies and product documentation.' },
    { title: 'Website & in-app chatbots', desc: 'Embed accessible chat interfaces into websites and applications.' },
  ],
  edgeTitle: 'Why choose DigiWorks AI for chatbot development?',
  edgeTitleLead: 'Why choose',
  edgeTitleGradient: 'DigiWorks AI for chatbot development?',
  processTitle: 'Our AI chatbot development process',
  processTitleLead: 'Our AI chatbot',
  processTitleGradient: 'development process',
  faqTitle: 'AI chatbot development FAQs',
  edge: [
    { title: 'Business-specific engineering', desc: 'Define supported conversations and requirements for your business.' },
    { title: 'Conversation-first design', desc: 'Plan tone, user journeys, fallback responses and escalation.' },
    { title: 'Knowledge-grounded architecture', desc: 'Connect answers to maintained, authorized sources.' },
    { title: 'Security by design', desc: 'Define permissions, privacy and safeguards early.' },
    { title: 'Quality-driven development', desc: 'Agree on evaluation criteria and representative tests.' },
    { title: 'Long-term optimization', desc: 'Plan for evolving knowledge, feedback and model performance.' },
  ],
  process: [
    { title: 'Discovery & business assessment', desc: 'Identify users, goals, channel and success criteria.' },
    { title: 'Conversation design & planning', desc: 'Map journeys, brand voice, refusals and escalation.' },
    { title: 'Knowledge preparation & architecture', desc: 'Review sources, permissions, models and retention.' },
    { title: 'Chatbot development & integration', desc: 'Implement interface, backend and scoped integrations.' },
    { title: 'Testing & conversation evaluation', desc: 'Test variations, privacy boundaries and escalation.' },
    { title: 'Deployment & monitoring', desc: 'Validate launch checks and continuous optimization.' },
  ],
  faqs: [
    {
      q: 'What are AI chatbot development services?',
      a: 'AI chatbot development services cover the planning, design, engineering, integration, testing and deployment of conversational software. A custom engagement can include language model selection, knowledge retrieval, conversation design, human handoff and ongoing optimization.',
    },
    {
      q: 'How does a custom AI chatbot work?',
      a: 'A chatbot receives a message, interprets its context and applies configured policies. It may retrieve approved knowledge or make authorized system lookups, then generate a response. Validation, fallback rules and human escalation help manage uncertainty and unsupported requests.',
    },
    {
      q: 'What is the difference between an AI chatbot and a traditional chatbot?',
      a: 'A traditional rule-based chatbot follows predefined flows and responses. A generative AI chatbot can interpret more varied phrasing and compose contextual answers. A hybrid approach can retain deterministic flows for sensitive or predictable tasks while using generated responses for suitable questions.',
    },
    {
      q: 'What is the difference between an AI chatbot and an AI agent?',
      a: 'A chatbot primarily provides a conversational interface. An AI agent is designed to execute goal-directed tasks, potentially using multiple tools and steps. A chatbot may include limited agentic features, but broader action-taking requires additional permission, validation and approval controls.',
    },
    {
      q: 'Can an AI chatbot use my company’s own data?',
      a: 'Yes, when authorized sources can be connected and prepared. Retrieval-augmented generation can provide relevant passages from company documents, while scoped APIs can retrieve permitted records. Data access, freshness, citations and retention should be defined before deployment.',
    },
    {
      q: 'Can you integrate an AI chatbot into my existing website or application?',
      a: 'A custom chatbot can be embedded as a web widget or application component, or connected through supported APIs. The implementation depends on your software stack, identity requirements, channel restrictions and available integrations. Existing user experience and accessibility should guide the design.',
    },
    {
      q: 'How do you protect sensitive customer and business information?',
      a: 'Use data minimization, authentication, role-based permissions, encryption, controlled retention and carefully scoped tools. Apply these controls in application code rather than relying on model instructions alone. Test for unauthorized access and unsafe behavior before launch.',
    },
    {
      q: 'How much does custom AI chatbot development cost?',
      a: 'Pricing depends on conversation complexity, knowledge preparation, model usage, integrations, channels, security needs and the level of testing and support. An assessment can define a scoped estimate and distinguish one-time development costs from ongoing infrastructure and model costs.',
    },
    {
      q: 'How long does it take to develop an AI chatbot?',
      a: 'A narrow prototype may take less time than a production chatbot with multiple integrations and security requirements. The schedule depends on scope, source readiness, access approvals, evaluation and rollout. Confirm milestones and delivery estimates after discovery.',
    },
    {
      q: 'Do you provide chatbot maintenance and optimization after launch?',
      a: 'Ongoing support can be scoped to include knowledge updates, conversation review, model monitoring, cost tracking, regression testing and improvements. The exact support commitments, response times and ownership responsibilities should be agreed before launch.',
    },
  ],
  relatedServices: [
    { href: '/services/generative-ai-development', label: 'Generative AI Development' },
    { href: '/services/rag-development-services', label: 'RAG Development Services' },
    { href: '/services/generative-ai-integration', label: 'Generative AI Integration' },
    { href: '/services/ai-agent-development', label: 'AI Agent Development' },
    { href: '/services/natural-language-processing', label: 'NLP Development' },
  ],
  relatedSolutions: [
    { href: '/solutions/conversational-ai', label: 'Conversational AI Solutions' },
  ],
  relatedIndustries: [],
  bodyLinks: [],
};
