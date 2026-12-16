import type { ServicePageCopy } from './types';

export const predictiveAnalyticsCopy: ServicePageCopy = {
  slug: 'predictive-analytics',
  name: 'Predictive Analytics Services',
  title: 'Predictive Analytics Services & Consulting | DigiWorks AI',
  description:
    'Explore DigiWorks AI’s predictive analytics services. Forecast demand, predict customer behavior, assess risks, and improve business planning with data.',
  h1: 'Predictive Analytics Services',
  h1Lead: 'Predictive',
  h1Gradient: 'Analytics',
  hero:
    'DigiWorks AI helps US businesses build forecasts, predictive models and decision-support tools that turn available data into practical planning insights.',
  offeringsTitle: 'Our end-to-end predictive analytics services',
  offeringsTitleLead: 'Our end-to-end',
  offeringsTitleGradient: 'predictive analytics services',
  offeringsSub:
    'From the first feasibility discussion to an integrated forecasting system, choose the capabilities your organization needs. Each engagement is scoped around clear deliverables and agreed acceptance criteria.',
  offerings: [
    {
      title: 'Predictive Analytics Consulting',
      desc: 'Clarify the business decision, data availability, forecast horizon, cost of errors and feasibility. Prioritize opportunities based on operational value, risk and the investment required.',
    },
    {
      title: 'Predictive Data Engineering',
      desc: 'Combine authorized sources, reconcile definitions, address missing records and create reproducible features using information available at prediction time. Build dependable inputs before model training begins.',
    },
    {
      title: 'Custom Predictive Model Development',
      desc: 'Develop statistical and machine learning models for numeric outcomes, event probabilities or business scores. Compare candidates with simple baselines and select methods suited to your data.',
    },
    {
      title: 'Demand Forecasting & Time-Series Analytics',
      desc: 'Build forecasts for sales, demand, inventory and resource requirements. Account for recurring patterns, promotions and external variables when available, and quantify uncertainty where practical.',
    },
    {
      title: 'Risk & Propensity Modeling',
      desc: 'Estimate churn, conversion propensity, operational failure or suspicious activity. Set decision thresholds with business owners and review false positives, missed cases and appropriate oversight.',
    },
    {
      title: 'Predictive Analytics Dashboard Development',
      desc: 'Create clear interfaces that display historical trends, forecasts, uncertainty and relevant decision context. Make it easy for teams to understand assumptions and investigate unusual results.',
    },
    {
      title: 'Enterprise Predictive Analytics Integration',
      desc: 'Connect validated predictions to CRM, ERP, planning tools and business intelligence platforms through authorized APIs or batch pipelines. Define update cadence and failure handling.',
    },
    {
      title: 'Predictive Model Evaluation & Optimization',
      desc: 'Audit existing forecasting systems, compare errors by segment and horizon, investigate drift and assess whether tuning, revised inputs or new models can improve performance.',
    },
  ],
  edgeTitle: 'How we measure forecast accuracy and reliability',
  edgeTitleLead: 'How we measure forecast',
  edgeTitleGradient: 'accuracy and reliability',
  processTitle: 'Our predictive analytics development process',
  processTitleLead: 'Our predictive analytics',
  processTitleGradient: 'development process',
  faqTitle: 'Predictive analytics services FAQs',
  edge: [
    { title: 'Compare with a baseline', desc: 'Test against existing methods, naive forecasts or seasonal benchmarks.' },
    {
      title: 'Measure task-specific error',
      desc: 'Use MAE, RMSE, MASE or WAPE when appropriate; for classification, assess precision and recall.',
    },
    {
      title: 'Check bias and calibration',
      desc: 'Review systematic over- or underprediction, segment errors and probability calibration.',
    },
    {
      title: 'Evaluate uncertainty',
      desc: 'Use rolling-origin backtests for time series and assess interval coverage where suitable.',
    },
  ],
  process: [
    {
      title: 'Business discovery',
      desc: 'Define the decision, planning horizon, target outcome, users and costs of wrong predictions.',
    },
    {
      title: 'Data audit & preparation',
      desc: 'Review history, coverage, availability, seasonal patterns and leakage risk. Agree on a reproducible preparation plan.',
    },
    {
      title: 'Model development',
      desc: 'Compare simple benchmarks, statistical methods and ML candidates using suitable training data.',
    },
    {
      title: 'Backtesting & validation',
      desc: 'Test using unseen periods or records, check errors by segment and evaluate uncertainty against business criteria.',
    },
    {
      title: 'Dashboard & integration',
      desc: 'Connect validated outputs to reporting and planning tools. Test permissions, refresh schedules and failure handling.',
    },
    {
      title: 'Monitoring & improvement',
      desc: 'Compare predictions with observed outcomes, investigate changes and establish ownership for model updates.',
    },
  ],
  faqs: [
    {
      q: 'What are predictive analytics services?',
      a: 'Predictive analytics services help businesses estimate future outcomes using data, statistics and machine learning. Typical work includes identifying prediction objectives, preparing data, developing and evaluating models, and integrating results into decision tools.',
    },
    {
      q: 'What does a predictive analytics consulting company do?',
      a: 'A consulting company evaluates business use cases, data readiness, feasibility and technical requirements. It helps define success criteria, select suitable methods, prioritize projects and plan a practical implementation roadmap.',
    },
    {
      q: 'How can predictive analytics help my business?',
      a: 'It can help you anticipate demand, identify risks, understand customer behavior and plan resources. The value depends on whether predictions are reliable enough to improve a specific decision compared with your existing process.',
    },
    {
      q: 'What is the difference between predictive analytics and machine learning?',
      a: 'Predictive analytics focuses on estimating outcomes to support decisions. Machine learning is one group of methods used to build predictive systems; statistical forecasting and simpler rules can also be suitable.',
    },
    {
      q: 'How much do predictive analytics services cost?',
      a: 'Cost depends on data quality, number of prediction targets, forecast complexity, integrations, infrastructure and validation requirements. A focused assessment or pilot can establish a realistic project scope before a larger commitment.',
    },
    {
      q: 'How much historical data is needed for predictive analytics?',
      a: 'There is no universal minimum. Data requirements depend on the forecast horizon, seasonality, event frequency, available predictors and how stable the underlying process is. An audit determines whether the available history is sufficient for a useful evaluation.',
    },
    {
      q: 'How accurate are predictive analytics models?',
      a: 'Accuracy varies by use case, data and forecasting horizon. We define suitable metrics and compare candidates with meaningful baselines using unseen data. No specific accuracy can be guaranteed before testing.',
    },
    {
      q: 'Can predictive analytics integrate with existing ERP and CRM systems?',
      a: 'Yes, where authorized APIs, data access and platform capabilities allow it. Predictions can be delivered through dashboards, scheduled exports, batch jobs or application interfaces. Integration requirements are reviewed during discovery.',
    },
    {
      q: 'How long does predictive analytics implementation take?',
      a: 'The timeline depends on readiness, modeling scope, validation, integration and approval needs. Discovery and a pilot can establish an appropriate schedule; complex data or regulated workflows may require additional work.',
    },
    {
      q: 'How do you maintain predictive model accuracy over time?',
      a: 'Track actual outcomes against predictions, monitor errors and relevant data changes, and review performance across segments. Update or retrain models when evidence justifies it, with controlled validation and release procedures.',
    },
  ],
  relatedServices: [
    { href: '/services/machine-learning', label: 'Machine Learning Services' },
    { href: '/services/predictive-modeling', label: 'Predictive Modeling' },
    { href: '/services/mlops-consulting', label: 'MLOps Consulting' },
    { href: '/services/ai-automation-services', label: 'AI Automation Services' },
    { href: '/services/healthcare-ai-consulting', label: 'Healthcare AI Consulting' },
    { href: '/services/ai-ml-development', label: 'All AI & ML Services' },
  ],
  relatedSolutions: [],
  relatedIndustries: [],
  bodyLinks: [
    { phrase: 'MLOps Consulting Services', href: '/services/mlops-consulting' },
    { phrase: 'Lead Scout case study', href: '/case-studies/lead-scout' },
  ],
};
