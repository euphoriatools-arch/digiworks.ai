import type { ServicePageCopy } from './types';

export const machineLearningCopy: ServicePageCopy = {
  slug: 'machine-learning',
  name: 'Machine Learning Services',
  title: 'Machine Learning Development & Consulting | DigiWorks AI',
  description:
    'Explore DigiWorks AI’s machine learning development and consulting services. Build custom ML models, validate your data, and integrate AI solutions.',
  h1: 'Machine Learning Development Services',
  h1Lead: 'Machine Learning',
  h1Gradient: 'Development',
  hero:
    'DigiWorks AI combines machine learning consulting, custom model development, and model optimization to help you build and integrate reliable predictions into products and operations.',
  offeringsTitle: 'Custom Machine Learning Development Services',
  offeringsTitleLead: 'Custom Machine Learning',
  offeringsTitleGradient: 'Development Services',
  offeringsSub: 'Build machine learning into your products and operations with engineering that covers the entire development lifecycle.',
  offerings: [
    { title: 'Custom ML model development', desc: 'Build task-specific models for classification, regression, ranking or anomaly detection.' },
    { title: 'Data preparation & feature engineering', desc: 'Clean and transform inputs, define reproducible feature logic and handle missing values.' },
    { title: 'Model testing & validation', desc: 'Use representative held-out data to evaluate errors, leakage and performance across relevant groups.' },
    { title: 'ML application integration', desc: 'Package approved models for APIs, scheduled jobs or application embedding.' },
  ],
  edgeTitle: 'Model performance, security & reliability',
  edgeTitleLead: 'Model performance,',
  edgeTitleGradient: 'security & reliability',
  processTitle: 'Our end-to-end machine learning development process',
  processTitleLead: 'Our end-to-end machine learning',
  processTitleGradient: 'development process',
  faqTitle: 'Machine learning services FAQs',
  edge: [
    { title: 'Baseline comparison', desc: 'Measure the model against existing rules or simpler algorithms before claiming improvement.' },
    { title: 'Representative evaluation', desc: 'Choose precision, recall, error or ranking metrics that reflect the actual decision and the cost of mistakes.' },
    { title: 'Privacy & fairness', desc: 'Limit data access, test relevant segments and assess whether predictions create unacceptable disparities.' },
    { title: 'Production readiness', desc: 'Evaluate latency, failure handling and input contracts; document release, ownership and monitoring requirements.' },
  ],
  process: [
    { title: 'Discovery & feasibility', desc: 'Define the decision, baseline and cost of errors. Identify data owners and confirm that machine learning is appropriate.' },
    { title: 'Data assessment & preparation', desc: 'Inspect available data and labels, plan access and privacy, and establish representative splits.' },
    { title: 'Architecture & prototyping', desc: 'Compare a simple baseline with candidate models and test feasibility on a focused problem.' },
    { title: 'Training & optimization', desc: 'Train candidates, tune on validation data and choose the best trade-off for the workflow.' },
    { title: 'Testing & business validation', desc: 'Assess held-out performance, relevant segments and failure scenarios. Review release criteria with stakeholders.' },
    { title: 'Integration & handoff', desc: 'Connect approved models to applications or jobs. Document inputs, outputs, monitoring needs and ownership.' },
  ],
  faqs: [
    {
      q: 'What are machine learning services?',
      a: 'Machine learning services cover consulting, preparing data, developing and validating models, and integrating predictions into business applications. An engagement may focus on a single stage or span the entire development lifecycle.',
    },
    {
      q: 'How do ML consulting and development differ?',
      a: 'Consulting identifies the right use case, evaluates data and existing models, assesses feasibility and creates an implementation roadmap. Development builds, trains, validates and integrates the model. You can engage DigiWorks AI for consulting only, development only, or both.',
    },
    {
      q: 'How can machine learning help my business?',
      a: 'ML can support decisions such as routing requests, recommending products or flagging unusual activity. Its value depends on data quality, the cost of errors and improvement over your existing process.',
    },
    {
      q: 'How much does machine learning development cost?',
      a: 'Cost depends on data preparation, model complexity, integration, evaluation and operational requirements. We define the scope and deliverables before estimating a project; a focused pilot can reduce uncertainty.',
    },
    {
      q: 'How much does ML consulting cost?',
      a: 'Consulting cost depends on the number of use cases, datasets, existing models and systems to review. A scoped engagement may focus on readiness, strategy, model auditing or a proof of concept. We agree on deliverables before estimating effort.',
    },
    {
      q: 'How long does it take to build a custom ML model?',
      a: 'A focused prototype may take weeks, while production integration can take longer. Data access, labeling, validation and integration requirements determine the schedule; milestones should be agreed before development.',
    },
    {
      q: 'How much data is needed?',
      a: 'There is no universal minimum. Required data depends on task complexity, variability, label quality and target performance. We assess representative samples and learning behavior before estimating additional data needs.',
    },
    {
      q: 'Can ML integrate with existing software?',
      a: 'Yes, where systems provide suitable interfaces. Models can be exposed through APIs, batch jobs or embedded components. We validate input contracts, permissions, failure handling and response times during integration.',
    },
    {
      q: 'How do you evaluate model accuracy?',
      a: 'We use task-appropriate metrics on representative held-out data, compare with a baseline and review important error types. Accuracy alone may be misleading for imbalanced classes or costly errors.',
    },
    {
      q: 'Can you help after deployment?',
      a: 'Monitoring and maintenance can be scoped around the model and your team’s responsibilities. Our MLOps consulting services address deployment workflows, drift detection, versioning and controlled retraining.',
    },
  ],
  relatedServices: [
    { href: '/services/mlops-consulting', label: 'MLOps Consulting' },
    { href: '/services/ai-automation-services', label: 'AI Automation Services' },
    { href: '/services/ai-ml-development', label: 'AI & ML Development Services' },
  ],
  relatedSolutions: [
    { href: '/solutions/computer-vision-image-recognition', label: 'Computer Vision Development' },
    { href: '/solutions/predictive-analytics', label: 'Predictive Analytics Services' },
    { href: '/solutions/ai-automation', label: 'AI Automation' },
  ],
  relatedIndustries: [
    { href: '/industries/ai-for-fintech', label: 'AI for Fintech' },
    { href: '/industries/ai-for-healthcare', label: 'AI for Healthcare' },
    { href: '/industries/ai-for-manufacturing', label: 'AI for Manufacturing' },
  ],
  bodyLinks: [
    { phrase: 'MLOps consulting services', href: '/services/mlops-consulting' },
    { phrase: 'healthcare AI consulting', href: '/services/healthcare-ai-consulting' },
  ],
};
