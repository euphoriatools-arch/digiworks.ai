import type { ServicePageCopy } from './types';

export const computerVisionDevelopmentCopy: ServicePageCopy = {
  slug: 'computer-vision-development',
  name: 'Computer Vision Development Services',
  title: 'Computer Vision Development Services | DigiWorks AI',
  description:
    'Explore DigiWorks AI’s computer vision development services, including object detection, image recognition, video analytics, and AI visual inspection.',
  h1: 'Computer Vision Development Services',
  h1Lead: 'Computer Vision',
  h1Gradient: 'Development',
  hero:
    'Catch a surface flaw, count moving packages, or read a label before a shipment leaves. DigiWorks AI builds computer vision software that connects your cameras to the people and systems that act on what they see.',
  offeringsTitle: 'End-to-end computer vision development services',
  offeringsTitleLead: 'End-to-end',
  offeringsTitleGradient: 'computer vision development services',
  offeringsSub:
    'We can assess your cameras, improve a prototype that struggles in the field, or build and deploy a new system.',
  offerings: [
    {
      title: 'Computer vision consulting & strategy',
      desc: 'We review sample footage, camera placement, and the cost of a missed event. You get a feasibility assessment, hardware options, and a pilot plan with clear acceptance criteria.',
    },
    {
      title: 'Image & video data engineering',
      desc: 'We collect examples across shifts, sites, and product variants. Labeling rules help reviewers agree on borderline cases. We reserve separate batches for testing so near-duplicate frames cannot inflate results.',
    },
    {
      title: 'Custom computer vision models',
      desc: 'We compare simple image processing with a trained model on your samples. You receive a working prototype, a comparison of errors, and a recommendation for the target device.',
    },
    {
      title: 'Object detection, recognition & tracking',
      desc: 'We locate objects, identify their type, and track them across frames. A counting rule can record a parcel once as it crosses a line, even if it pauses on the belt.',
    },
    {
      title: 'Image classification & segmentation',
      desc: 'Classification assigns a category to an image. Segmentation outlines individual regions, such as a stain on fabric. We deliver the labels or pixel masks your application needs.',
    },
    {
      title: 'Real-time video analytics',
      desc: 'We build video pipelines that recognize events such as a queue forming or a conveyor backing up. We test alert timing, dropped frames, and recovery after an interrupted stream.',
    },
    {
      title: 'OCR & intelligent document processing',
      desc: 'Optical character recognition (OCR) extracts fields from labels, forms, and scans. We check codes against your records and send uncertain readings to a reviewer with the original image.',
    },
    {
      title: 'AI visual inspection & defect detection',
      desc: 'We teach inspection software to distinguish meaningful defects from acceptable variation. Inspectors can see the suspected flaw, compare it with reference samples, and record their decision.',
    },
    {
      title: 'Edge AI & computer vision deployment',
      desc: 'We optimize models for industrial PCs, embedded devices, or cloud servers. A hardware benchmark shows processing time, memory use, and the number of streams a device can handle.',
    },
    {
      title: 'Software integration & optimization',
      desc: 'We connect results to quality systems, warehouse software, or your product through APIs. We add error logs, monitoring, and a rollback plan so your team can manage updates.',
    },
  ],
  edgeTitle: 'How accurate does your system need to be?',
  edgeTitleLead: 'How accurate does',
  edgeTitleGradient: 'your system need to be?',
  processTitle: 'From the first sample to a working system',
  processTitleLead: 'From the first sample',
  processTitleGradient: 'to a working system',
  faqTitle: 'Computer vision development questions',
  edge: [
    {
      title: 'Missed defects and false alarms',
      desc: 'Recall tells you how many true defects the system found. Precision tells you how many flags were correct. We also count faulty parts accepted and good parts rejected, by defect type.',
    },
    {
      title: 'Location and text accuracy',
      desc: 'Intersection over union (IoU) measures overlap with a reference box or mask. For detection, we report mean average precision (mAP) with the thresholds used. For OCR, we count exact field matches.',
    },
    {
      title: 'Speed and reliability',
      desc: 'We measure time from capture to action, throughput at peak load, and performance under glare, blur, and partial obstruction. We also test what operators see when the camera fails and how they resume manual checks.',
    },
    {
      title: 'Privacy and oversight',
      desc: 'Decide which images may leave the site, who can open them, and when to delete them. Limit storage to necessary evidence and assign a person to resolve disputed results.',
    },
  ],
  process: [
    {
      title: 'Define the decision',
      desc: 'Walk through one inspection with the operator. Specify what counts as a miss, what a false alert costs, and when to ask for help.',
    },
    {
      title: 'Collect and label samples',
      desc: 'Capture routine work and difficult cases. Agree on annotation rules and reserve unseen batches for the final test.',
    },
    {
      title: 'Build a baseline',
      desc: 'Compare a simple rule with a trained model. Review the mistakes together before investing in a more complex approach.',
    },
    {
      title: 'Validate in the field',
      desc: 'Run beside the current process. Test glare, motion, occlusion, and different shifts without changing live decisions.',
    },
    {
      title: 'Integrate and deploy',
      desc: 'Connect the chosen device to your application. Rehearse camera outages, manual fallback, and rollback before launch.',
    },
    {
      title: 'Monitor and improve',
      desc: 'Track changes in error rates and review volume. Retest when a supplier, camera, or product design changes.',
    },
  ],
  faqs: [
    {
      q: 'What are computer vision development services?',
      a: 'They cover the engineering work needed to turn images or video into usable results. A project may include checking camera quality, labeling images, training a model, and connecting its output to your software.',
    },
    {
      q: 'What does a computer vision development company deliver?',
      a: 'Depending on scope, deliverables can include a feasibility report, labeled dataset, trained model, API, review screen, and deployment guide. Agree on code ownership, licenses, and support responsibilities before the build.',
    },
    {
      q: 'How can computer vision benefit my business?',
      a: 'Look for repetitive checks where delays or mistakes have a clear cost. A label check before dispatch, for example, can catch an incorrect shipment while there is still time to fix it. Compare the pilot with your current error rate and handling time.',
    },
    {
      q: 'How is computer vision different from machine learning?',
      a: 'Computer vision focuses on interpreting images and video. Machine learning is a way to learn patterns from examples. A vision system might use fixed geometry to measure a part and machine learning to recognize irregular scratches.',
    },
    {
      q: 'How much does custom computer vision development cost?',
      a: 'Cost depends on the number of camera views, the amount of labeling, the hardware, and the systems involved. To request an estimate, describe one task, the expected volume, and how quickly the result must arrive. Ask for setup and ongoing costs separately.',
    },
    {
      q: 'How many images or videos will we need?',
      a: 'There is no universal minimum. Begin with examples covering common conditions, rare events, and difficult cases. We train a baseline, test it on unseen samples, and identify which additional examples would be most useful.',
    },
    {
      q: 'Can we use our existing cameras?',
      a: 'Often, yes. We check if the smallest relevant detail is visible at normal operating speed. If blur or glare hides it, a different angle, exposure, or light may solve the problem before you buy a new camera.',
    },
    {
      q: 'What accuracy can we expect?',
      a: 'A credible estimate needs representative test footage and a definition of success. For counting, compare totals against manual counts. For inspection, review the missed defects and false alarms separately across batches and shifts.',
    },
    {
      q: 'Should we process video on site or in the cloud?',
      a: 'On-site processing is a good starting point when time is tight or video must stay local. Cloud processing suits less urgent batches. A hybrid system can keep footage on site and share only approved events.',
    },
    {
      q: 'How long does implementation take?',
      a: 'A single-camera pilot with labeled samples can move faster than a multi-site rollout requiring new equipment. After reviewing footage, integration access, and testing windows, we can estimate dates for the prototype, field trial, and launch.',
    },
  ],
  relatedServices: [
    { href: '/services/machine-learning', label: 'Machine Learning Services' },
    { href: '/services/mlops-consulting', label: 'MLOps Consulting' },
    { href: '/services/ai-automation-services', label: 'AI Automation Services' },
    { href: '/services/predictive-analytics', label: 'Predictive Analytics Services' },
    { href: '/services/healthcare-ai-consulting', label: 'Healthcare AI Consulting' },
    { href: '/services/ai-ml-development', label: 'Artificial Intelligence & ML' },
  ],
  relatedSolutions: [],
  relatedIndustries: [],
  bodyLinks: [],
};
